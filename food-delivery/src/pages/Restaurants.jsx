
import { useState, useEffect } from "react";
import FoodCard from "../components/FoodCard";
import foods from "../data/foods";

function Restaurants({ addToCart }) {
  const [restaurant, setRestaurant] = useState("All");
  const [adminFoods, setAdminFoods] = useState([]);

  // Get foods from MongoDB
  useEffect(() => {
    async function fetchAdminFoods() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/foods"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch foods");
        }

        const data = await response.json();

        setAdminFoods(data);
      } catch (error) {
        console.error("Error fetching admin foods:", error);
      }
    }

    fetchAdminFoods();
  }, []);

  // Find only NEW admin foods
  // Old 30 foods already exist in foods.js,
  // so don't show their MongoDB copies again.
  const newAdminFoods = adminFoods.filter((adminFood) => {
    return !foods.some(
      (oldFood) =>
        oldFood.name.toLowerCase() ===
        adminFood.name.toLowerCase()
    );
  });

  // 30 old foods + only new admin foods
  const allFoods = [
    ...foods,
    ...newAdminFoods
  ];

  // Get unique restaurant names
  const restaurants = [
    "All",
    ...new Set(
      allFoods.map((food) => food.restaurant)
    )
  ];

  // Filter foods by restaurant
  const filteredFoods = allFoods.filter((food) => {
    return (
      restaurant === "All" ||
      food.restaurant === restaurant
    );
  });

  return (
    <div className="home-page">

      {/* Hero Section */}
      <section className="hero">
        <div>

          <p
            style={{
              color: "#f97316",
              fontWeight: "700",
              marginBottom: "8px"
            }}
          >
            🍽️ FOODIE RESTAURANTS
          </p>

          <h1>
            Discover Delicious Food 🍔
          </h1>

          <p>
            Explore food from the best restaurants
            and order your favorite meals.
          </p>

        </div>
      </section>


      {/* Restaurants Filter */}
      <section className="container">

        <h2>Restaurants</h2>

        <div className="categories">

          {restaurants.map((item) => (
            <button
              key={item}
              className={
                restaurant === item ? "active" : ""
              }
              onClick={() => setRestaurant(item)}
            >
              {item}
            </button>
          ))}

        </div>


        {/* Food Heading */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: "30px",
            marginBottom: "15px"
          }}
        >

          <h2 style={{ margin: 0 }}>
            Available Food
          </h2>

          <span
            style={{
              color: "#777",
              fontSize: "13px"
            }}
          >
            {filteredFoods.length} items
          </span>

        </div>


        {/* Food Cards */}
        <div className="food-grid">

          {filteredFoods.length > 0 ? (

            filteredFoods.map((food, index) => (
              <FoodCard
                key={food._id || food.id || index}
                food={food}
                addToCart={addToCart}
              />
            ))

          ) : (

            <div
              style={{
                gridColumn: "1 / -1",
                textAlign: "center",
                padding: "50px 20px"
              }}
            >

              <div style={{ fontSize: "40px" }}>
                😕
              </div>

              <h3>
                No food found
              </h3>

              <p>
                Try another restaurant.
              </p>

            </div>

          )}

        </div>

      </section>

    </div>
  );
}

export default Restaurants;

