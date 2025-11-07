import React from "react";
import "./Contact.css";
import ContactInfo from "../components/ContactInfo";

 function Contact() {
  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you! Your message has been sent.");
    e.target.reset();
  };

  return (
    <div className="contact-page">
      <h1>Contact Us</h1>
      <p> Contact us anytime through the given phone number and email address</p>

      <div className="contact-content">
        {/* Contact Information */}
        <ContactInfo />

        {/* Contact Form */}
        <form className="contact-form" onSubmit={handleSubmit}>
          <input type="text" name="name" placeholder="Your Name" required />
          <input type="email" name="email" placeholder="Email Address" required />
          <textarea name="message" placeholder="Your Message..." required></textarea>
          <button type="submit">Send Message</button>
        </form>
      </div>
    </div>
  );
}

export default Contact;
