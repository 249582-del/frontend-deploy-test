import { useEffect, useState } from "react";
import "./App.css";

import {
  BrowserRouter,
  Routes,
  Route,
  Navigate
} from "react-router-dom";

// Components
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// Pages
import Home from "./pages/Home";
import Restaurants from "./pages/Restaurants";
import RestaurantDetails from "./pages/RestaurantDetails";
import FoodDetails from "./pages/FoodDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import Register from "./pages/Register";
import ForgotPassword from "./pages/ForgotPassword";

// Admin Pages
import AdminDashboard from "./pages/AdminDashboard";
import AddFood from "./pages/AddFood";
import ManageFoods from "./pages/ManageFoods";
import ViewFood from "./pages/ViewFood";
import EditFood from "./pages/EditFood";


// =====================================================
// PROTECTED ROUTE
// =====================================================

function ProtectedRoute({ children }) {

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  return children;
}


// =====================================================
// ADMIN ROUTE
// =====================================================

function AdminRoute({ children }) {

  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";

  const user =
    JSON.parse(localStorage.getItem("user")) || null;

  if (!isLoggedIn) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }

  return children;
}


// =====================================================
// APP
// =====================================================

function App() {

  // =====================================================
  // CART STATE
  // =====================================================

  const [cart, setCart] = useState([]);


  // =====================================================
  // GET LOGGED-IN USER
  // =====================================================

  function getUserId() {

    const user =
      JSON.parse(localStorage.getItem("user"));

    return user?.id;
  }


  // =====================================================
  // LOAD CART FROM MONGODB
  // =====================================================

  async function loadCart() {

    const userId = getUserId();

    // Admin has no cart in MongoDB
    if (!userId || userId === "admin") {
      setCart([]);
      return;
    }

    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${userId}`
      );

      const data = await response.json();

      if (!response.ok) {

        console.error(data.message);

        return;
      }

      const formattedCart =
        data.items.map((item) => ({

          id: item.foodId,

          name: item.name,

          category: item.category,

          price: item.price,

          restaurant: item.restaurant,

          rating: item.rating,

          image: item.image,

          description: item.description,

          quantity: item.quantity

        }));

      setCart(formattedCart);

    } catch (error) {

      console.error(
        "Failed to load cart:",
        error
      );

    }
  }


  // =====================================================
  // LOAD CART WHEN APP STARTS
  // =====================================================

  useEffect(() => {

    loadCart();

  }, []);


  // =====================================================
  // ADD TO CART
  // =====================================================

  async function addToCart(food) {

    const userId = getUserId();

    if (!userId) {

      alert("Please login first.");

      return;
    }


    // Local foods use "id"
    // Admin foods from MongoDB use "_id"
    const foodId =
      food?._id ||
      food?.id;


    if (!foodId) {

      alert("Food ID is missing.");

      console.error(
        "Food object:",
        food
      );

      return;
    }


    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${userId}`,
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            foodId: foodId,

            name: food.name,

            category: food.category,

            price: food.price,

            restaurant: food.restaurant,

            rating: food.rating,

            image: food.image,

            description: food.description,

            quantity: 1

          })
        }
      );


      const data =
        await response.json();


      if (!response.ok) {

        alert(data.message);

        return;
      }


      const formattedCart =
        data.cart.items.map((item) => ({

          id: item.foodId,

          name: item.name,

          category: item.category,

          price: item.price,

          restaurant: item.restaurant,

          rating: item.rating,

          image: item.image,

          description: item.description,

          quantity: item.quantity

        }));


      setCart(formattedCart);


      alert("Item added to cart!");

    } catch (error) {

      console.error(
        "Add to cart error:",
        error
      );

      alert(
        "Unable to connect to server."
      );

    }
  }


  // =====================================================
  // INCREASE QUANTITY
  // =====================================================

  async function increaseQuantity(id) {

    const userId = getUserId();

    if (!userId) {
      return;
    }

    const item =
      cart.find(
        (item) => item.id === id
      );

    if (!item) {
      return;
    }

    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${userId}/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            quantity:
              item.quantity + 1

          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {

        alert(data.message);

        return;
      }

      await loadCart();

    } catch (error) {

      console.error(
        "Increase quantity error:",
        error
      );

    }
  }


  // =====================================================
  // DECREASE QUANTITY
  // =====================================================

  async function decreaseQuantity(id) {

    const userId = getUserId();

    if (!userId) {
      return;
    }

    const item =
      cart.find(
        (item) => item.id === id
      );

    if (!item) {
      return;
    }

    if (item.quantity === 1) {

      await removeFromCart(id);

      return;
    }

    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${userId}/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({

            quantity:
              item.quantity - 1

          })
        }
      );

      const data =
        await response.json();

      if (!response.ok) {

        alert(data.message);

        return;
      }

      await loadCart();

    } catch (error) {

      console.error(
        "Decrease quantity error:",
        error
      );

    }
  }


  // =====================================================
  // REMOVE FROM CART
  // =====================================================

  async function removeFromCart(id) {

    const userId = getUserId();

    if (!userId) {
      return;
    }

    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${userId}/${id}`,
        {
          method: "DELETE"
        }
      );

      const data =
        await response.json();

      if (!response.ok) {

        alert(data.message);

        return;
      }

      await loadCart();

    } catch (error) {

      console.error(
        "Remove cart item error:",
        error
      );

    }
  }


  // =====================================================
  // CLEAR CART
  // =====================================================

  async function clearCart() {

    const userId = getUserId();

    if (!userId) {

      setCart([]);

      return;
    }

    try {

      const response = await fetch(
        `http://localhost:5000/api/cart/${userId}`,
        {
          method: "DELETE"
        }
      );

      const data =
        await response.json();

      if (!response.ok) {

        alert(data.message);

        return;
      }

      setCart([]);

    } catch (error) {

      console.error(
        "Clear cart error:",
        error
      );

    }
  }


  // =====================================================
  // CART COUNT
  // =====================================================

  const cartCount =
    cart.reduce(
      (total, item) =>
        total + item.quantity,
      0
    );


  // =====================================================
  // RETURN
  // =====================================================

  return (

    <BrowserRouter>

      <Navbar
        cartCount={cartCount}
      />

      <Routes>

        {/* PUBLIC PAGES */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/forgot-password"
          element={<ForgotPassword />}
        />


        {/* PROTECTED USER PAGES */}

        <Route
          path="/"
          element={
            <ProtectedRoute>

              <Home
                addToCart={addToCart}
              />

            </ProtectedRoute>
          }
        />

        <Route
          path="/restaurants"
          element={
            <ProtectedRoute>

              <Restaurants
                addToCart={addToCart}
              />

            </ProtectedRoute>
          }
        />

        <Route
          path="/restaurant/:id"
          element={
            <ProtectedRoute>

              <RestaurantDetails
                addToCart={addToCart}
              />

            </ProtectedRoute>
          }
        />

        <Route
          path="/food/:id"
          element={
            <ProtectedRoute>

              <FoodDetails
                addToCart={addToCart}
              />

            </ProtectedRoute>
          }
        />


        {/* CART */}

        <Route
          path="/cart"
          element={
            <ProtectedRoute>

              <Cart
                cart={cart}
                increaseQuantity={
                  increaseQuantity
                }
                decreaseQuantity={
                  decreaseQuantity
                }
                removeFromCart={
                  removeFromCart
                }
              />

            </ProtectedRoute>
          }
        />


        {/* CHECKOUT */}

        <Route
          path="/checkout"
          element={
            <ProtectedRoute>

              <Checkout
                cart={cart}
                clearCart={clearCart}
              />

            </ProtectedRoute>
          }
        />


        {/* CONTACT */}

        <Route
          path="/contact"
          element={
            <ProtectedRoute>

              <Contact />

            </ProtectedRoute>
          }
        />


        {/* ADMIN */}

        <Route
          path="/admin"
          element={
            <AdminRoute>

              <AdminDashboard />

            </AdminRoute>
          }
        />

        <Route
          path="/admin/add-food"
          element={
            <AdminRoute>

              <AddFood />

            </AdminRoute>
          }
        />

        <Route
          path="/admin/foods"
          element={
            <AdminRoute>

              <ManageFoods />

            </AdminRoute>
          }
        />

        <Route
          path="/admin/view-food/:id"
          element={
            <AdminRoute>

              <ViewFood />

            </AdminRoute>
          }
        />

        <Route
          path="/admin/edit-food/:id"
          element={
            <AdminRoute>

              <EditFood />

            </AdminRoute>
          }
        />


        {/* 404 PAGE */}

        <Route
          path="*"
          element={

            <div className="container page">

              <h1>
                404 - Page Not Found
              </h1>

              <p>
                Sorry, the page you are looking
                for does not exist.
              </p>

            </div>

          }
        />

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}


export default App;