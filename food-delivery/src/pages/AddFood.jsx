
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./AddFood.css";

function AddFood() {

  const navigate = useNavigate();

  const [food, setFood] = useState({
    name: "",
    category: "",
    price: "",
    restaurant: "",
    image: "",
    description: ""
  });

  function handleChange(e) {

    const { name, value } = e.target;

    setFood({
      ...food,
      [name]: value
    });
  }

  async function handleSubmit(e) {

    e.preventDefault();

    try {

      const response = await fetch(
        "http://localhost:5000/api/foods",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            name: food.name,
            category: food.category,
            price: Number(food.price),
            restaurant: food.restaurant,
            image: food.image,
            description: food.description
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {

        alert(
          data.message || "Failed to add food"
        );

        return;
      }

      alert("Food added successfully!");

      // Go to Manage Foods
      navigate("/admin/foods");

    } catch (error) {

      console.error(
        "Add food error:",
        error
      );

      alert(
        "Unable to connect to server."
      );
    }
  }

  return (
    <div className="add-food-page">

      <div className="add-food-container">

        <div className="add-food-header">

          <h1>Add Food</h1>

          <p>
            Add a new food item to your menu.
          </p>

        </div>

        <form
          className="add-food-form"
          onSubmit={handleSubmit}
        >

          {/* FOOD NAME */}

          <div className="add-food-group">

            <label>
              Food Name
            </label>

            <input
              type="text"
              name="name"
              value={food.name}
              onChange={handleChange}
              placeholder="Enter food name"
              required
            />

          </div>


          {/* CATEGORY + PRICE */}

          <div className="add-food-row">

            <div className="add-food-group">

              <label>
                Category
              </label>

              <input
                type="text"
                name="category"
                value={food.category}
                onChange={handleChange}
                placeholder="e.g. Burgers"
                required
              />

            </div>


            <div className="add-food-group">

              <label>
                Price
              </label>

              <input
                type="number"
                name="price"
                value={food.price}
                onChange={handleChange}
                placeholder="Enter price"
                required
              />

            </div>

          </div>


          {/* RESTAURANT */}

          <div className="add-food-group">

            <label>
              Restaurant
            </label>

            <input
              type="text"
              name="restaurant"
              value={food.restaurant}
              onChange={handleChange}
              placeholder="Enter restaurant"
              required
            />

          </div>


          {/* IMAGE */}

          <div className="add-food-group">

            <label>
              Image URL
            </label>

            <input
              type="text"
              name="image"
              value={food.image}
              onChange={handleChange}
              placeholder="Enter image URL"
            />

          </div>


          {/* DESCRIPTION */}

          <div className="add-food-group">

            <label>
              Description
            </label>

            <textarea
              name="description"
              value={food.description}
              onChange={handleChange}
              placeholder="Enter food description"
              required
            />

          </div>


          {/* BUTTON */}

          <button
            type="submit"
            className="add-food-button"
          >
            Add Food
          </button>

        </form>

      </div>

    </div>
  );
}

export default AddFood;

