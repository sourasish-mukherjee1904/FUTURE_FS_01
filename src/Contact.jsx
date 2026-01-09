import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./Contact.css";

export default function Contact() {
  const form = useRef();
  const [status, setStatus] = useState("");

  const sendEmail = (e) => {
    e.preventDefault();

    emailjs.sendForm(
      "service_ejsreey",
      "template_dp7h876",
      form.current,
      "1kuGiSb_2TTy07wnD"
    )
      .then(
        () => {
          setStatus("Message sent successfully!");
          e.target.reset();
        },
        (error) => {
          setStatus("Failed to send message. Try again later.");
        }
      );
  };

  return (
    <section id="contact" className="contact">
      <div className="container">
        <div className="contact-content">
          <h2 className="section-title" style={{ color: 'white' }}>Get In Touch</h2>
          <p>I'm always excited to connect with fellow students, mentors, and professionals.
            Feel free to reach out for collaborations, discussions, or just to say hello!</p>

          

          {/* Corrected Contact Form */}
          <form ref={form} onSubmit={sendEmail} className="contact-form fade-in">
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <input type="text" name="title" placeholder="Subject" required />

            <textarea name="message" placeholder="Your Message" rows="5" required />
            <button type="submit" className="contact-btn">Send Message</button>
          </form>

          {status && <p className="status">{status}</p>}

<div className="contact-info">
            <div className="contact-item fade-in">
              <h3>Contact</h3>
              <a href="mailto:sunandmoon200519@gmail.com">sunandmoon200519@gmail.com</a>
              {/* <div>+91 8159876691</div> */}
            </div>

            <div className="contact-item fade-in">
              <h3>LinkedIn</h3>
              <a href="https://www.linkedin.com/in/sourasish-mukherjee-103626322/" target="_blank" rel="noopener noreferrer">
                Connect with me
              </a>
            </div>

            <div className="contact-item fade-in">
              <h3>GitHub</h3>
              <a href="https://github.com/sourasish-mukherjee1904" target="_blank" rel="noopener noreferrer">
                View my projects
              </a>
            </div>

            <div className="contact-item fade-in">
              <h3>Location</h3>
              <span>Kharagpur, West Bengal, India</span>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
