import { useState } from "react";

function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");

  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();

    setLoading(true);

    try {
      const response = await fetch(
        "http://localhost:5000/api/contact",
        {
          method: "POST",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify({
            name,
            email,
            subject,
            message
          })
        }
      );

      const data = await response.json();

      if (response.ok) {
        alert("Thank you! Your message has been sent.");

        // Clear form
        setName("");
        setEmail("");
        setSubject("");
        setMessage("");
      } else {
        alert(data.message || "Failed to send message");
      }

    } catch (error) {
      console.error("Contact Error:", error);

      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="contact-page">

      <div className="contact-header">
        <span>📩 GET IN TOUCH</span>

        <h1>Contact Foodie</h1>

        <p>
          Have a question or need help?
          We would love to hear from you.
        </p>
      </div>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Let's Talk 👋</h2>

          <p>
            If you have any questions about Foodie,
            restaurants or your order, feel free to
            contact us.
          </p>

          <div className="contact-item">
            <div>📧</div>

            <div>
              <strong>Email</strong>
              <p>rayyan30@gmail.com</p>
            </div>
          </div>

          <div className="contact-item">
            <div>📞</div>

            <div>
              <strong>Phone</strong>
              <p>+92 3365954116</p>
            </div>
          </div>

          <div className="contact-item">
            <div>📍</div>

            <div>
              <strong>Location</strong>
              <p>Islamabad, Pakistan</p>
            </div>
          </div>

        </div>

        <form
          className="contact-form"
          onSubmit={handleSubmit}
        >

          <h2>Send us a message</h2>

          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Subject"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <textarea
            placeholder="Your Message"
            rows="6"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button
            type="submit"
            disabled={loading}
          >
            {loading ? "Sending..." : "Send Message →"}
          </button>

        </form>

      </div>

    </div>
  );
}

export default Contact;