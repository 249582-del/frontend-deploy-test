import { useParams, useNavigate } from "react-router-dom";
import foods from "../data/foods";

function RestaurantDetails({ addToCart }) {
  const { id } = useParams();
  const navigate = useNavigate();

  // Convert URL id back to restaurant name
  const restaurantName = id.replace(/-/g, " ");

  // Find all foods belonging to this restaurant
  const restaurantFoods = foods.filter(
    (food) =>
      food.restaurant.toLowerCase() ===
      restaurantName.toLowerCase()
  );

  // Restaurant not found
  if (restaurantFoods.length === 0) {
    return (
      <div className="container page">
        <h2>Restaurant not found</h2>

        <button
          className="back-btn"
          onClick={() => navigate("/restaurants")}
        >
          ← Back to Restaurants
        </button>
      </div>
    );
  }

  const restaurant = restaurantFoods[0];

  return (
    <div className="container page">

      {/* BACK BUTTON */}
      <button
        className="back-btn"
        onClick={() => navigate("/restaurants")}
      >
        ← Back to Restaurants
      </button>

      {/* RESTAURANT HEADER */}
      <section className="restaurant-detail-header">

        <img
          src={restaurant.image}
          alt={restaurant.restaurant}
        />

        <div>
          <h1>
            {restaurant.restaurant}
          </h1>

          <p>
            {restaurant.category}
          </p>

          <div className="detail-info">

            <span>
              ⭐ {restaurant.rating}
            </span>

            <span>
              🕒 20–35 min
            </span>

            <span>
              🟢 Open
            </span>

          </div>
        </div>

      </section>

      {/* MENU */}
      <section className="menu-section">

        <div className="menu-heading">

          <h2>
            Menu
          </h2>

          <p>
            {restaurantFoods.length} items available
          </p>

        </div>

        <div className="menu-grid">

          {restaurantFoods.map((food) => (

            <div
              className="food-menu-card"
              key={food.id}
            >

              {/* FOOD IMAGE */}
              <img
                src={food.image}
                alt={food.name}
              />

              {/* FOOD CONTENT */}
              <div className="food-menu-content">

                <div className="food-menu-title">

                  <h3>
                    {food.name}
                  </h3>

                  <span>
                    ⭐ {food.rating}
                  </span>

                </div>

                <p>
                  {food.description}
                </p>

                <div className="food-menu-bottom">

                  <strong>
                    Rs. {food.price}
                  </strong>

                  <button
                    onClick={() => addToCart(food)}
                  >
                    Add +
                  </button>

                </div>

              </div>

            </div>

          ))}

        </div>

      </section>

    </div>
  );
}

export default RestaurantDetails;