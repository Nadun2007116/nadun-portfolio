import './style.css'
import Myprofile from "./image.png";
import { FaGithub } from "react-icons/fa";
import { FiDownload, FiArrowUpRight } from "react-icons/fi";
import { Link } from 'react-router-dom';

const Nadun = () =>{
   return( <>

 
  

<link
  rel="stylesheet"
  href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.2/css/all.min.css"
/>
 


  <section class="hero" id="home">
    
    <div class="hero-left">
      <p class="intro">Hi, I’m 👋</p>
      <h1>Nadun Kavishka</h1>
      <h2>Software Engineer</h2>
      <h3>Full-Stack Developer | AI & IoT Enthusiast</h3>
      <p class="hero-text">
        I build practical software solutions using React, Spring Boot,
        Laravel, Firebase, MySQL, and modern development tools.
      </p>

      <div class="hero-buttons">
        <a href="#projects" class="btn btn-primary">
          <i class="fa-solid fa-rocket"></i> View Projects
        </a>
        <a href="/Nadun-Kavishka-CV.pdf" class="btn btn-outline" download>
          <i class="fa-solid fa-download"></i> Download CV
        </a>
        <a href="https://github.com/Nadun2007116" target="_blank" class="btn btn-outline">
          <i class="fa-brands fa-github"></i> GitHub
        </a>
      </div>
    </div>

    <div class="hero-right">
      <div class="profile-frame">
        <img
        src={Myprofile}
        alt="Nadun Kavishka"
        className="profile-image"
      />
      </div>
    </div>
  </section>


  <section class="section-card about" id="about">
    <div class="about-left">
      <div class="section-title">
        <i class="fa-regular fa-user"></i>
        <h2>About Me</h2>
      </div>
      <p>
        Motivated Software Engineering student with strong interest in full-stack
        development, AI-powered systems, and modern web technologies.
        Currently pursuing a Higher National Diploma in Software Engineering
        at NIBM, Kandy.
      </p>
    </div>

    <div class="about-stats">
      <div class="stat-box">
        <i class="fa-solid fa-code"></i>
        <h3>10+</h3>
        <p>Projects</p>
      </div>
      <div class="stat-box">
        <i class="fa-solid fa-graduation-cap"></i>
        <h3>HND</h3>
        <p>Software Engineering</p>
      </div>
      <div class="stat-box">
        <i class="fa-solid fa-bullseye"></i>
        <h3>Passionate</h3>
        <p>Problem Solver</p>
      </div>
    </div>
  </section>

 
  <section class="skills-section" id="skills">
    <div class="section-header">
      <i class="fa-solid fa-laptop-code"></i>
      
      <h2>Skills</h2>
    </div>

    <div class="skills-grid">
      <div class="skill-card">
         <i class="fa-solid fa-code"></i>
        <h3>Frontend</h3>
        <div class="tags">
          <span>React JS</span>
          <span>JavaScript</span>
          <span>HTML/CSS</span>
          <span>Tailwind CSS</span>
        </div>
      </div>

      <div class="skill-card">
        <i class="fa-solid fa-server"></i>
        <h3>Backend</h3>
        <div class="tags">
          <span>Spring Boot</span>
          <span>Node.js</span>
          <span>Laravel</span>
          <span>PHP</span>
        </div>
      </div>

      <div class="skill-card">
        <i class="fa-solid fa-microchip"></i>
        <h3>Mobile </h3>
        <div class="tags">
          <span>Kotlin</span>
          
          <span>Flutter</span>
         
        </div>
      </div>

      <div class="skill-card">
        <i class="fa-solid fa-database"></i>
        <h3>Database & Tools</h3>
        <div class="tags">
          <span>MySQL</span>
          <span>Git</span>
          <span>GitHub</span>
          <span>VS Code</span>
          <span>Firebase</span>
        </div>
      </div>
    </div>
  </section>

  
<section class="projects-section" id="projects">
  <div class="section-header">
    <i class="fa-regular fa-star"></i>
    <h2>Featured Projects</h2>
  </div>

  <div class="projects-grid">

   <Link to="/Project1" className="project-link">
    <div class="project-card">
      <i class="fa-solid fa-cart-shopping project-icon"></i>
      <h3>Billing and Store Management System</h3>
      <p>C# and MySQL solution for billing, inventory, and sales management.</p>
    </div>
    </Link>
    
 
<Link to="/Project2" className="project-link">
  <div className="project-card">
    <i className="fa-solid fa-robot project-icon"></i>
    <h3>AI Chess Robot Arm</h3>
    <p>ESP32-based robotic arm powered by an AI chess engine.</p>
  </div>
</Link>

    
   <Link to="/Project3" className="project-link">
  <div className="project-card">
    <i className="fa-solid fa-user-check project-icon"></i>

    <h3>Face Recognition School Attendance System</h3>

    <p>
      ESP32 and Firebase system for automated attendance and school bell control.
    </p>
  </div>
</Link>

<Link to ="/Project4" className="project-link">   
    <div class="project-card">
      <i class="fa-solid fa-bus project-icon"></i>
      <h3>Transport Booking System</h3>
      <p>React, Spring Boot, and MySQL platform for routes, bookings, and schedules.</p>
    </div>
    </Link>
<Link to ="/Project5" className="project-link">
    <div class="project-card">
      <i class="fa-solid fa-shirt project-icon"></i>
      <h3>VORTEX Clothing Store Website</h3>
      <p>Responsive Laravel and PHP website for a local clothing business.</p>
    </div>
    </Link>

  </div>
</section>
 
  <section class="contact-section" id="contact">
    <div class="section-header">
      <i class="fa-solid fa-envelope"></i>
      <h2>Let’s Connect</h2>
    </div>

    <div class="contact-grid">
      <div class="contact-card">
        <i class="fa-solid fa-envelope"></i>
        <h3>Email</h3>
        <p>kavishkanadun50@gmail.com</p>
      </div>

      <div class="contact-card">
        <i class="fa-brands fa-github"></i>
        <h3>GitHub</h3>
        <p>github.com/Nadun2007116</p>
      </div>

      <div class="contact-card">
        <i class="fa-solid fa-location-dot"></i>
        <h3>Location</h3>
        <p>Ampara, Sri Lanka</p>
      </div>
    </div>
  </section>



    </>
    );
};

export default Nadun;