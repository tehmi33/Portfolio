import { motion, AnimatePresence } from "framer-motion";
import { FiGithub } from "react-icons/fi";
import DeviceMockup from "./DeviceMockup";
import "./ProjectDetails.css";

const ProjectDetails = ({ project }) => {
  if (!project) return null;

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={project.id}
        className="projectDetails"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -40 }}
        transition={{
          duration: 0.45,
          ease: [0.22, 1, 0.36, 1],
        }}
      >
        <div className="detailsTop">

          {/* LEFT SIDE */}

          <div className="detailsInfo">

            <span className="projectCategory">
              {project.category}
            </span>

            <h2>
              {project.title}
            </h2>

            <p className="projectDescription">
              {project.description}
            </p>

          </div>

          {/* RIGHT SIDE */}

          <div className="detailsImage">

            <DeviceMockup
              type={project.type}
              image={project.image}
              title={project.title}
            />

          </div>

        </div>

        {/* Technologies */}

        <div className="techSection">

          <h3>Technologies</h3>

          <div className="techList">

            {project.tech.map((item) => (
              <span key={item}>{item}</span>
            ))}

          </div>

        </div>

        {/* Features */}

        <div className="featureSection">

          <h3>Features</h3>

          <div className="featureGrid">

            {project.features.map((item) => (
              <div
                className="featureItem"
                key={item}
              >
                ✓ {item}
              </div>
            ))}

          </div>

        </div>

        {/* Info */}

        <div className="infoGrid">

          <div>
            <span>Role</span>
            <h4>{project.role}</h4>
          </div>

          <div>
            <span>Duration</span>
            <h4>{project.duration}</h4>
          </div>

          <div>
            <span>Platform</span>
            <h4>{project.platform}</h4>
          </div>

          <div>
            <span>Status</span>
            <h4>{project.status}</h4>
          </div>

        </div>

        <a
          href={project.github}
          className="githubButton"
          target="_blank"
          rel="noreferrer"
        >
          <FiGithub />

          {project.privateRepo
            ? "Private Repository"
            : "View Repository"}
        </a>

      </motion.div>
    </AnimatePresence>
  );
};

export default ProjectDetails;