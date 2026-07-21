import "./profile_navbar.css";
import { FaReact } from "react-icons/fa";
import { motion } from "framer-motion";

function ProfileNavbar() {
  return (
    <motion.nav
      className="navbar"
      initial={{ y: -80 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <div className="container navContainer">
        <div className="logo">
          <FaReact className="logoIcon" />
          <span>DevPortfolio</span>
        </div>

        <ul className="navLinks">
          <li>
            <a href="#">Home</a>
          </li>

          <li>
            <a href="#">About</a>
          </li>

          <li>
            <a href="#">Skills</a>
          </li>

          <li>
            <a href="#">Projects</a>
          </li>
<li>
            <a href="#">Services</a>
          </li>
          <li>
            <a href="#">Journey</a>
          </li>

          <li>
            <a href="#">Contact</a>
          </li>
        </ul>

        <button className="hireBtn">Hire Me</button>
      </div>
    </motion.nav>
  );
}

export default ProfileNavbar;