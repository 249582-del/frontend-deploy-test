import { useNavigate } from "react-router-dom";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-page">

      {/* Hero */}
      <section className="about-hero">

        <div className="about-hero-content">
          <span className="about-badge">
            🍔 ABOUT FOODIE
          </span>

          <h1>
            Good Food.
            <br />
            <span>Good Mood.</span>
          </h1>

          <p>
            Foodie is a simple and convenient food delivery
            platform that connects you with delicious food
            from your favorite restaurants.
          </p>

          
        </div>

        <div className="about-hero-image">
          <div className="food-circle">
            🍔
          </div>
          <div className="floating-food pizza">
            🍕
          </div>
          <div className="floating-food fries">
            🍟
          </div>
          <div className="floating-food drink">
            🥤
          </div>
        </div>

      </section>


      {/* About Foodie */}
      <section className="about-section">

        <div className="about-text">
          <span>WHO WE ARE</span>

          <h2>
            Making Food Ordering
            <br />
            <strong>Simple & Delicious</strong>
          </h2>

          <p>
            Foodie makes it easy to discover your favorite
            meals and order them from different restaurants.
          </p>

          <p>
            Whether you are craving a juicy burger, tasty
            pizza, biryani, wraps or something sweet,
            Foodie helps you find what you want in one place.
          </p>
        </div>

        <div className="about-card">

          <div className="about-card-icon">
            🍽️
          </div>

          <h3>
            Everything You Love
          </h3>

          <p>
            Delicious food from different restaurants,
            all in one place.
          </p>

        </div>

      </section>


      {/* Why Foodie */}
      <section className="why-section">

        <div className="section-title">
          <span>WHY FOODIE</span>

          <h2>
            Why Choose Foodie?
          </h2>

          <p>
            We make your food ordering experience
            easy and enjoyable.
          </p>
        </div>


        <div className="why-grid">

          <div className="why-card">
            <div className="why-icon">🚀</div>
            <h3>Fast & Easy</h3>
            <p>
              Find your favorite food and order it
              with just a few clicks.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">🍴</div>
            <h3>Many Choices</h3>
            <p>
              Explore different restaurants and
              food categories.
            </p>
          </div>

          <div className="why-card">
            <div className="why-icon">⭐</div>
            <h3>Quality Food</h3>
            <p>
              Discover delicious meals from
              trusted restaurants.
            </p>
          </div>

        </div>

      </section>


      {/* Bottom CTA */}
      <section className="home-cta">

        <div>
          <span>🍔 READY TO EAT?</span>

          <h2>
            Your Next Favorite Meal
            <br />
            Is Waiting For You!
          </h2>

          <p>
            Explore our restaurants and discover
            something delicious today.
          </p>
        </div>

        <button
          onClick={() => navigate("/restaurants")}
        >
          Order Now →
        </button>

      </section>

    </div>
  );
}

export default Home;