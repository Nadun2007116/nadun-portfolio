import { Link } from "react-router-dom";
import "./Project1.css";

const Project4 = () => {
  return (
    <section className="project-page">
      <div className="project-container">
        <Link to="/" className="back-btn">
          ← Back to Portfolio
        </Link>
        <link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
/>

        <div className="project-hero-card">
          <div className="project-icon-large">
            <i className="fa-solid fa-bus"></i>
          </div>

          <h1>Transport Booking System</h1>

          <p className="project-description">
            The Transport Booking System is a modern web application developed
            using React JS, Spring Boot, and MySQL. It is designed to manage bus
            routes, transport schedules, customer details, seat reservations,
            and bookings. The system includes CRUD functions for managing
            routes, schedules, and booking information. Its purpose is to make
            the booking process easier for customers and help transport
            providers manage their services efficiently.
          </p>

          <h2 className="tech-title">Technologies Used</h2>

          <div className="tech-tags">
            <span>React JS</span>
            <span>Spring Boot</span>
            <span>Java</span>
            <span>MySQL</span>
            <span>REST API</span>
          </div>

          <div className="project-info-grid">
            <div className="info-card">
              <i className="fa-solid fa-globe"></i>
              <h3>Category</h3>
              <p>Full-Stack Web Application</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-server"></i>
              <h3>Backend</h3>
              <p>Spring Boot REST API</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-ticket"></i>
              <h3>Main Feature</h3>
              <p>Seat reservations and bus bookings</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project4;