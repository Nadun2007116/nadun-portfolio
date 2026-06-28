import { Link } from "react-router-dom";
import "./Project1.css";

const Project3 = () => {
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
            <i className="fa-solid fa-user-check"></i>
          </div>

          <h1>Face Recognition School Attendance System</h1>

          <p className="project-description">
            The AI-Powered Face Recognition School Attendance and Bell System is
            an IoT project designed to automate student attendance and school
            bell control. An ESP32-based camera captures student faces and uses
            face recognition to mark attendance automatically. A React JS
            dashboard displays attendance information, while Firebase stores
            student and attendance data. The system helps reduce manual
            attendance work and improves accuracy in school administration.
          </p>

          <h2 className="tech-title">Technologies Used</h2>

          <div className="tech-tags">
            <span>ESP32-CAM</span>
            <span>React JS</span>
            <span>Firebase</span>
            <span>Face Recognition</span>
            <span>IoT</span>
          </div>

          <div className="project-info-grid">
            <div className="info-card">
              <i className="fa-solid fa-camera"></i>
              <h3>Category</h3>
              <p>AI, IoT and School Automation</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-database"></i>
              <h3>Database</h3>
              <p>Firebase Firestore</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-bell"></i>
              <h3>Main Feature</h3>
              <p>Automatic attendance and bell control</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project3;