
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./AdminDashboard.css";

function AdminDashboard() {
  const [totalFoods, setTotalFoods] = useState(0);


  useEffect(() => {
    async function loadFoodCount() {
      try {
        const response = await fetch(
          "http://localhost:5000/api/foods"
        );

        const data = await response.json();

        if (response.ok) {
          setTotalFoods(data.length);
        }
      } catch (error) {
        console.error("Food count error:", error);
      }
    }

    loadFoodCount();
  }, []);


  return (
    <div className="admin-dashboard">

     

      {/* Main Content */}
      <main className="admin-main">

        <div className="admin-header">
          <h1>Admin Dashboard</h1>
          <p>Welcome back, Admin!</p>
        </div>

        {/* Statistics */}
        <div className="admin-stats">

          <div className="admin-card">
            <h3>Total Foods</h3>
            <p>{totalFoods}</p>
          </div>

         

          
        </div>

        {/* Quick Actions */}
        <section className="admin-section">

          <h2>Quick Actions</h2>

          <div className="admin-actions">

            <Link to="/admin/add-food">
              <button>Add New Food</button>
            </Link>

            <Link to="/admin/foods">
              <button>Manage Foods</button>
            </Link>

            

          </div>

        </section>

       

      </main>

    </div>
  );
}

export default AdminDashboard;

