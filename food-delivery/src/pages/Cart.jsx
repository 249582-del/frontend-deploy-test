import { Link } from "react-router-dom";

function Cart({
  cart,
  increaseQuantity,
  decreaseQuantity,
  removeFromCart
}) {

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="container page">

      <h1>Your Cart 🛒</h1>

      {/* Empty Cart */}
      {cart.length === 0 ? (

        <div>
          <p>Your cart is empty.</p>

          <Link to="/">
            Browse Food
          </Link>
        </div>

      ) : (

        <>

          {/* Cart Items */}
          {cart.map((item) => (

            <div
              className="cart-item"
              key={item.id}
            >

              <img
                src={item.image}
                alt={item.name}
              />

              <div>

                <h3>{item.name}</h3>

                <p>
                  Rs. {item.price}
                </p>

                {/* Quantity Controls */}
                <div className="quantity-controls">

                  <button
                    onClick={() =>
                      decreaseQuantity(item.id)
                    }
                  >
                    -
                  </button>

                  <span>
                    {item.quantity}
                  </span>

                  <button
                    onClick={() =>
                      increaseQuantity(item.id)
                    }
                  >
                    +
                  </button>

                </div>

                <p>
                  Subtotal: Rs.{" "}
                  {item.price * item.quantity}
                </p>

                <button
                  onClick={() =>
                    removeFromCart(item.id)
                  }
                >
                  Remove
                </button>

              </div>

            </div>

          ))}

          {/* Cart Summary */}
          <div className="cart-summary">

            <h2>
              Total: Rs. {total}
            </h2>

            <Link
              to="/checkout"
              className="checkout-button"
            >
              Proceed to Checkout
            </Link>

          </div>

        </>

      )}

    </div>
  );
}

export default Cart;