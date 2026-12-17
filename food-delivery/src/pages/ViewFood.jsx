
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import "./ViewFood.css";

function ViewFood() {

  const { id } = useParams();

  const [food, setFood] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {

    async function loadFood() {

      try {

        const response = await fetch(
          `http://localhost:5000/api/foods/${id}`
        );

        const data = await response.json();

        if (!response.ok) {
          alert(data.message || "Food not found");
          return;
        }

        setFood(data);

      } catch (error) {

        console.error("View food error:", error);

        alert("Unable to connect to server.");

      } finally {

        setLoading(false);

      }
    }

    loadFood();

  }, [id]);


  if (loading) {

    return (
      <div className="view-food-page">
        <div className="view-food-container">
          <h1>Loading...</h1>
        </div>
      </div>
    );

  }


  if (!food) {

    return (
      <div className="view-food-page">

        <div className="view-food-container">

          <h1>Food Not Found</h1>

          <Link to="/admin/foods">
            Back to Manage Foods
          </Link>

        </div>

      </div>
    );

  }


  return (
    <div className="view-food-page">

      <div className="view-food-container">

        <div className="view-food-header">

          <h1>Food Details</h1>

          <Link
            to="/admin/foods"
            className="back-button"
          >
            ← Back
          </Link>

        </div>


        <div className="view-food-card">

          <div className="view-food-image">

            {food.image ? (

              <img
                src={food.image}
                alt={food.name}
              />

            ) : (

              <div className="view-no-image">
                🍔
              </div>

            )}

          </div>


          <div className="view-food-details">

            <h2>{food.name}</h2>


            <div className="food-detail-row">

              <span>Category</span>

              <strong>
                {food.category}
              </strong>

            </div>


            <div className="food-detail-row">

              <span>Price</span>

              <strong>
                Rs. {food.price}
              </strong>

            </div>


            <div className="food-detail-row">

              <span>Restaurant</span>

              <strong>
                {food.restaurant}
              </strong>

            </div>


            <div className="food-description">

              <h3>Description</h3>

              <p>
                {food.description ||
                  "No description available."}
              </p>

            </div>


            

          </div>

        </div>

      </div>

    </div>
  );
}

export default ViewFood;

