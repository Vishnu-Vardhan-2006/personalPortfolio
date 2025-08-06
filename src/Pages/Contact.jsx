import React, { useState } from "react";
import Footer from "../Componets/Footer";
import "../styles/Contact.css";

function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  }

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Form submitted:", formData);
    alert("Thank you for reaching out!");
    setFormData({ name: "", email: "", message: "" });
  }

  return (
    <div className="wrap">
      <div className="contact-wrapper">
        <h2 className="contact-title">Contact Me</h2>
        <div className="contact-section">
          <div className="contact-map">
            <iframe
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3780.674157531807!2d79.49827507512467!3d18.749653065863984!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a334553a487d18b%3A0x14a7c7e709bc58cc!2sSome%20Location!5e0!3m2!1sen!2sin!4v1692352154832!5m2!1sen!2sin"
  width="100%"
  height="450"
  style={{ border: 0 }}
  allowFullScreen=""
  loading="lazy"
  referrerPolicy="no-referrer-when-downgrade"
  title="Google Map"
/>

          </div>
          <div className="contact-form">
            <form onSubmit={handleSubmit}>
              <label>Your Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                required
                onChange={handleChange}
                placeholder="Enter your name"
              />

              <label>Your Email</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                required
                onChange={handleChange}
                placeholder="Enter your email"
              />

              <label>Your Message</label>
              <textarea
                name="message"
                value={formData.message}
                required
                onChange={handleChange}
                rows="5"
                placeholder="Write your message here..."
              ></textarea>

              <button type="submit">Send Message</button>
            </form>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}

export default Contact;
