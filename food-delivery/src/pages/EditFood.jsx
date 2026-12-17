import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import "./EditFood.css";

function EditFood() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [food, setFood] = useState({
    name: "",
    category: "",
    price: "",
    restaurant: "",
    description: "",
    image: ""
  });

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  // ==========================================
  // LOAD FOOD
  // ==========================================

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

        setFood({
          name: data.name || "",
          category: data.category || "",
          price: data.price || "",
          restaurant: data.restaurant || "",
          description: data.description || "",
          image: data.image || ""
        });

      } catch (error) {
        console.error("Load food error:", error);
        alert("Unable to connect to server.");
      } finally {
        setLoading(false);
      }
    }

    loadFood();
  }, [id]);

  // ==========================================
  // HANDLE INPUT
  // ==========================================

  function handleChange(e) {
    const { name, value } = e.target;

    setFood((prev) => ({
      ...prev,
      [name]: value
    }));
  }

  // ==========================================
  // UPDATE FOOD
  // ==========================================

  async function handleSubmit(e) {
    e.preventDefault();

    setSaving(true);

    try {
      const response = await fetch(
        `http://localhost:5000/api/foods/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            name: food.name,
            category: food.category,
            price: Number(food.price),
            restaurant: food.restaurant,
            description: food.description,
            image: food.image
          })
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to update food.");
        return;
      }

      alert("Food updated successfully!");

      navigate("/admin/foods");

    } catch (error) {
      console.error("Update food error:", error);
      alert("Unable to connect to server.");
    } finally {
      setSaving(false);
    }
  }

  // ==========================================
  // LOADING
  // ==========================================

  if (loading) {
    return (
      <div className="edit-food-page">
        <div className="edit-food-container">
          <h1>Loading...</h1>
        </div>
      </div>
    );
  }

  // ==========================================
  // FORM
  // ==========================================

  return (
    <div className="edit-food-page">

      <div className="edit-food-container">

        <div className="edit-food-header">

          <h1>Edit Food</h1>

         

        </div>

        <form
          className="edit-food-form"
          onSubmit={handleSubmit}
        >

          {/* Name */}

          <div className="form-group">

            <label>Food Name</label>

            <input
              type="text"
              name="name"
              value={food.name}
              onChange={handleChange}
              required
            />

          </div>

          {/* Category */}

          <div className="form-group">

            <label>Category</label>

            <input
              type="text"
              name="category"
              value={food.category}
              onChange={handleChange}
              required
            />

          </div>

          {/* Price */}

          <div className="form-group">

            <label>Price</label>

            <input
              type="number"
              name="price"
              value={food.price}
              onChange={handleChange}
              required
              min="0"
            />

          </div>

          {/* Restaurant */}

          <div className="form-group">

            <label>Restaurant</label>

            <input
              type="text"
              name="restaurant"
              value={food.restaurant}
              onChange={handleChange}
              required
            />

          </div>

          {/* Image */}

          <div className="form-group">

            <label>Image URL</label>

            <input
              type="text"
              name="image"
              value={food.image}
              onChange={handleChange}
            />

          </div>

          {/* Description */}

          <div className="form-group">

            <label>Description</label>

            <textarea
              name="description"
              value={food.description}
              onChange={handleChange}
              rows="5"
            />

          </div>

          {/* Buttons */}

          <div className="edit-food-actions">

            <Link
              to="/admin/foods"
              className="cancel-button"
            >
              Cancel
            </Link>

            <button
              type="submit"
              className="save-button"
              disabled={saving}
            >
              {saving ? "Saving..." : "Save Changes"}
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditFood;