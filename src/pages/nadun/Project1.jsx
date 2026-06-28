import { Link } from "react-router-dom";
import "./Project1.css";
import { FaGithub } from "react-icons/fa";
import { FiDownload, FiArrowUpRight } from "react-icons/fi";

const Project1 = () => {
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
            <i className="fa-solid fa-cart-shopping"></i>
          </div>

          <h1>Billing and Store Management System</h1>

          <p className="project-description">
            The Billing and Store Management System was developed as my Diploma
            Final Project using C# and MySQL. It helps a retail shop manage
            daily billing, inventory, product stock, sales records, and reports
            in one system. The main goal of this project was to reduce manual
            work, minimize billing errors, improve stock tracking, and make
            store operations more efficient and reliable.
          </p>

          <h2 className="tech-title">Technologies Used</h2>

          <div className="tech-tags">
            <span>C#</span>
            <span>MySQL</span>
            <span>Windows Forms</span>
            <span>CRUD Operations</span>
            <span>Inventory Management</span>
          </div>

          <div className="project-info-grid">
            <div className="info-card">
              <i className="fa-solid fa-store"></i>
              <h3>Category</h3>
              <p>Desktop Store Management System</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-database"></i>
              <h3>Database</h3>
              <p>MySQL Database</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-chart-line"></i>
              <h3>Main Features</h3>
              <p>Billing, Inventory, Sales and Reports</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project1;