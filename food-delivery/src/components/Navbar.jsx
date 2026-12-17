
import { useNavigate } from "react-router-dom";

function Navbar({ cartCount }) {

  const navigate = useNavigate();

  // Check login status
  const isLoggedIn =
    localStorage.getItem("isLoggedIn") === "true";


  // =====================================================
  // LOGOUT
  // =====================================================

  function handleLogout() {

    // Remove login status
    localStorage.removeItem("isLoggedIn");

    // Go to login page
    navigate("/login");

  }


  return (

    <nav className="navbar">


      {/* =================================================
          LOGO
      ================================================= */}

      {isLoggedIn ? (

        <button
          onClick={() => navigate("/")}
          className="logo"
          style={{
            background: "none",
            border: "none",
            cursor: "pointer",
            font: "inherit"
          }}
        >
          Foodie 🍔
        </button>

      ) : (

        <div className="logo">
          Foodie 🍔
        </div>

      )}


      {/* =================================================
          NAVIGATION
      ================================================= */}

      <div className="nav-links">


        {isLoggedIn ? (

          <>
            {/* HOME */}

            <button
              onClick={() => navigate("/")}
              className="nav-link-button"
            >
              Home
            </button>


            {/* RESTAURANTS */}

            <button
              onClick={() => navigate("/restaurants")}
              className="nav-link-button"
            >
              Restaurants
            </button>


            {/* CONTACT */}

            <button
              onClick={() => navigate("/contact")}
              className="nav-link-button"
            >
              Contact
            </button>


            {/* CART */}

            <button
              onClick={() => navigate("/cart")}
              className="nav-link-button"
            >
              🛒 Cart ({cartCount})
            </button>


            {/* LOGOUT */}

            <button
              onClick={handleLogout}
              className="login-btn"
            >
              Logout
            </button>

          </>

        ) : (

          <>

            {/* LOGIN */}

            <button
              onClick={() => navigate("/login")}
              className="login-btn"
            >
              Login
            </button>


            {/* REGISTER */}

            <button
              onClick={() => navigate("/register")}
              className="register-btn"
            >
              Register
            </button>

          </>

        )}


      </div>

    </nav>

  );
}

export default Navbar;
