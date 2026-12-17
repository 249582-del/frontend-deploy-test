import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./ManageFoods.css";

function ManageFoods() {
  const [foods, setFoods] = useState([]);
  const [loading, setLoading] = useState(true);

  async function loadFoods() {
    try {
      const response = await fetch(
        "http://localhost:5000/api/foods"
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to load foods");
        return;
      }

      setFoods(data);
    } catch (error) {
      console.error("Load foods error:", error);
      alert("Unable to connect to server.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadFoods();
  }, []);

  async function deleteFood(id) {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this food?"
    );

    if (!confirmDelete) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:5000/api/foods/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Failed to delete food");
        return;
      }

      alert("Food deleted successfully!");

      setFoods((previousFoods) =>
        previousFoods.filter(
          (food) => food._id !== id
        )
      );
    } catch (error) {
      console.error("Delete food error:", error);
      alert("Unable to connect to server.");
    }
  }

  if (loading) {
    return (
      <div className="manage-foods-page">
        <div className="manage-foods-container">
          <h1>Manage Foods</h1>
          <p>Loading foods...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="manage-foods-page">
      <div className="manage-foods-container">

        <div className="manage-foods-header">
          <div>
            <h1>Manage Foods</h1>
            <p>
              View, edit and delete food items.
            </p>
          </div>

          
        </div>

        {foods.length === 0 ? (
          <div className="no-foods">
            <h2>No Foods Found</h2>

            <p>
              You have not added any food items yet.
            </p>

            <Link to="/admin/add-food">
              Add Your First Food
            </Link>
          </div>
        ) : (
          <div className="foods-table-wrapper">

            <table className="foods-table">

              <thead>
                <tr>
                  <th>Image</th>
                  <th>Name</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Restaurant</th>
                  <th>Actions</th>
                </tr>
              </thead>

              <tbody>

                {foods.map((food) => (
                  <tr key={food._id}>

                    <td>
                      {food.image ? (
                        <img
                          src={food.image}
                          alt={food.name}
                          className="food-table-image"
                        />
                      ) : (
                        <div className="no-image">
                          🍔
                        </div>
                      )}
                    </td>

                    <td className="food-name">
                      {food.name}
                    </td>

                    <td>
                      {food.category}
                    </td>

                    <td>
                      Rs. {food.price}
                    </td>

                    <td>
                      {food.restaurant}
                    </td>

                    <td>
                      <div className="food-actions">

                        {/* VIEW */}
                        <Link
                          to={`/admin/view-food/${food._id}`}
                          className="view-button"
                        >
                          View
                        </Link>

                        {/* EDIT */}
                        <Link
                          to={`/admin/edit-food/${food._id}`}
                          className="edit-button"
                        >
                          Edit
                        </Link>

                        {/* DELETE */}
                        <button
                          className="delete-button"
                          onClick={() =>
                            deleteFood(food._id)
                          }
                        >
                          Delete
                        </button>

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>
        )}

      </div>
    </div>
  );
}

export default ManageFoods;