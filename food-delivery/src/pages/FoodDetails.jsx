import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import foods from "../data/foods";

function FoodDetails({ addToCart }) {

  const { id } = useParams();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadFood() {

      // First check old 30 foods
      const localFood = foods.find(
        (item) => String(item.id) === String(id)
      );

      if (localFood) {
        setFood(localFood);
        setLoading(false);
        return;
      }

      // If not found, check MongoDB admin-added food
      try {
        const response = await fetch(
          `http://localhost:5000/api/foods/${id}`
        );

        if (!response.ok) {
          setFood(null);
          setLoading(false);
          return;
        }

        const data = await response.json();

        setFood(data);
      } catch (error) {
        console.error("Error loading food:", error);
        setFood(null);
      }

      setLoading(false);
    }

    loadFood();

  }, [id]);

  if (loading) {
    return (
      <div className="container page">
        <h2>Loading...</h2>
      </div>
    );
  }

  if (!food) {
    return (
      <div className="container page">
        <h2>Food not found</h2>

        <Link to="/">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="container page">

      <div className="food-details">

        {/* Food Image */}
        <img
          src={food.image}
          alt={food.name}
        />

        {/* Food Information */}
        <div>

          <h1>{food.name}</h1>

          <p>{food.description}</p>

          <p>
            Restaurant:{" "}
            <strong>{food.restaurant}</strong>
          </p>

          <p>
            ⭐ {food.rating}
          </p>

          <h2>
            Rs. {food.price}
          </h2>

          <button
            onClick={() => addToCart(food)}
          >
            Add to Cart
          </button>

          <br />
          <br />

          <Link to="/cart">
            Go to Cart 🛒
          </Link>

        </div>

      </div>

    </div>
  );
}

export default FoodDetails;