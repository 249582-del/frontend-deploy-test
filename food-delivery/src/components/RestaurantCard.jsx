import { useNavigate } from "react-router-dom";

function RestaurantCard({ restaurant }) {

  const navigate = useNavigate();

  const handleViewMenu = () => {
    navigate(`/restaurant/${restaurant.id}`);
  };

  return (

    <div className="restaurant-card">

      {/* IMAGE */}
      <div className="restaurant-image-wrapper">

        <img
          src={restaurant.image}
          alt={restaurant.name}
          className="restaurant-image"
        />

        {restaurant.popular && (
          <span className="popular-badge">
            🔥 Popular
          </span>
        )}

        <span className="delivery-badge">
          🕒 {restaurant.deliveryTime}
        </span>

      </div>

      {/* CONTENT */}
      <div className="restaurant-content">

        <div className="restaurant-title-row">

          <h3>
            {restaurant.name}
          </h3>

          <span className="rating">
            ⭐ {restaurant.rating.toFixed(1)}
          </span>

        </div>

        <p className="restaurant-category">
          {restaurant.category}
        </p>

        <div className="restaurant-details">

          <span>
            🍴 {restaurant.cuisine}
          </span>

          <span>
            💰 {restaurant.priceRange}
          </span>

        </div>

        <div className="restaurant-status">

          {restaurant.isOpen ? (

            <span className="open">
              ● Open
            </span>

          ) : (

            <span className="closed">
              ● Closed
            </span>

          )}

        </div>

        <button
          className="view-menu-btn"
          onClick={handleViewMenu}
        >
          View Menu →
        </button>

      </div>

    </div>

  );
}

export default RestaurantCard;