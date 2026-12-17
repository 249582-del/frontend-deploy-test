import { useState } from "react";

function Checkout({ cart, clearCart }) {

  const [form, setForm] = useState({
    name: "",
    phone: "",
    address: ""
  });

  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  function handleChange(e) {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty.");
      return;
    }

    setOrderPlaced(true);

    clearCart();
  }

  if (orderPlaced) {
    return (
      <div className="container page">

        <h1>
          🎉 Order Placed Successfully!
        </h1>

        <p>
          Thank you, {form.name}.
          Your order has been received.
        </p>

        <p>
          This is a frontend demo.
          No real order was submitted.
        </p>

      </div>
    );
  }

  return (
    <div className="container page">

      <h1>Checkout</h1>

      <form
        className="checkout-form"
        onSubmit={handleSubmit}
      >

        <label>Full Name</label>

        <input
          type="text"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter your name"
          required
        />

        <label>Phone Number</label>

        <input
          type="tel"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
          required
        />

        <label>Delivery Address</label>

        <textarea
          name="address"
          value={form.address}
          onChange={handleChange}
          placeholder="Enter delivery address"
          required
        />

        <h2>
          Total: Rs. {total}
        </h2>

        <button type="submit">
          Place Order
        </button>

      </form>

    </div>
  );
}

export default Checkout;