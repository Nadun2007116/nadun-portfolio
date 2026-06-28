import { Link } from "react-router-dom";
import "./Project1.css";

const Project2 = () => {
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
            <i className="fa-solid fa-robot"></i>
          </div>

          <h1>AI Chess Robot Arm</h1>

          <p className="project-description">
            The AI Chess Robot Arm is an IoT and robotics project created for
            Cybots 2025 at NIBM. An AI chess engine calculates the best chess
            move, while an ESP32-based robotic arm physically picks up and moves
            chess pieces on the board. This project combines artificial
            intelligence, robotics, automation, and microcontroller technology
            to allow a human player to play against a physical AI opponent.
          </p>

          <h2 className="tech-title">Technologies Used</h2>

          <div className="tech-tags">
            <span>ESP32</span>
            <span>Arduino IDE</span>
            <span>Servo Motors</span>
            <span>Robotics</span>
            <span>AI Chess Engine</span>
          </div>

          <div className="project-info-grid">
            <div className="info-card">
              <i className="fa-solid fa-robot"></i>
              <h3>Category</h3>
              <p>AI, IoT and Robotics</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-microchip"></i>
              <h3>Hardware</h3>
              <p>ESP32, Servo Motors and Robotic Arm</p>
            </div>

            <div className="info-card">
              <i className="fa-solid fa-chess"></i>
              <h3>Main Feature</h3>
              <p>Moves physical chess pieces automatically</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Project2;