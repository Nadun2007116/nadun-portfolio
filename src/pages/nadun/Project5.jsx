import { Link } from "react-router-dom";
import "./Project1.css";

const Project5 = () => {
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
            <i className="fa-solid fa-shirt"></i>
          </div>

          <h1>VORTEX Clothing Store Website</h1>

          <p className="project-description">
            The VORTEX Clothing Store Website is a responsive web development
            project created for a local clothing business in Nawalapitiya. It
            was developed using Laravel, PHP, MySQL, HTML, CSS, and JavaScript.
            The website is designed to showcase clothing products, improve
            customer interaction, and give the business a modern online
            presence. The project focuses on creating a clean, user-friendly,
            and responsive shopping experience.
          </p>

          <h2 className="tech-title">Technologies Used</h2>

          <div className="tech-tags">
            <span>Laravel</span>
            <span>PHP</span>
            <span>MySQL</span>
            <span>HTML</span>
            <span>CSS</span>
            <span>JavaScript</span>
          </div>

          <div className="project-info-grid">
            <div className="info-card">
              <i className="fa-solid fa-cart-shopping"></i>
              <h3>Category</h3>
              <p>E-Commerce Web Development</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-mobile-screen"></i>
              <h3>Design</h3>
              <p>Responsive and user-friendly interface</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-shirt"></i>
              <h3>Main Feature</h3>
              <p>Online clothing product showcase</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project5;