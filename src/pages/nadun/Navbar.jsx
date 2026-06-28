import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const goToSection = (sectionId) => {
    if (location.pathname !== "/") {
      navigate("/");

      setTimeout(() => {
        document.getElementById(sectionId)?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
    } else {
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  };

  return (
    <header className="navbar">
      <Link to="/" className="logo">
        <span className="logo-icon">
          <i className="fa-solid fa-code"></i>
        </span>

        <span>Nadun Kavishka</span>
      </Link>

      <nav>
        <ul className="nav-links">
          <li>
            <NavLink to="/" end>
              Home
            </NavLink>
          </li>

          <li>
            <button onClick={() => goToSection("about")}>About</button>
          </li>

          <li>
            <button onClick={() => goToSection("skills")}>Skills</button>
          </li>

          <li>
            <button onClick={() => goToSection("projects")}>Projects</button>
          </li>

          <li>
            <button onClick={() => goToSection("contact")}>Contact</button>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;