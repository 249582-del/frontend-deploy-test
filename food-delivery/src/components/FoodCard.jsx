import { Link } from "react-router-dom";

function FoodCard({ food, addToCart }) {

  const foodId = food._id || food.id;

  return (
    <div className="food-card">
      <img src={food.image} alt={food.name} />

      <div className="food-info">
        <h3>{food.name}</h3>

        <p className="restaurant-name">
          {food.restaurant}
        </p>

        <p className="rating">
          ⭐ {food.rating}
        </p>

        <p className="food-description">
          {food.description}
        </p>

        <div className="food-bottom">
          <strong>Rs. {food.price}</strong>

          <button onClick={() => addToCart(food)}>
            Add to Cart
          </button>
        </div>

        <Link
          to={`/food/${foodId}`}
          className="details-link"
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default FoodCard;