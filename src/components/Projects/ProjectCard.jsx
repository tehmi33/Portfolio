import { motion } from "framer-motion";
import DeviceMockup from "./DeviceMockup";
import "./ProjectCard.css";

const ProjectCard = ({ project, active, onClick }) => {
  return (
   <motion.div
    className={`projectCard ${active ? "active" : ""}`}
    onClick={onClick}
>

    <div className="projectPreview">
        <DeviceMockup
            type={project.type}
            image={project.image}
            title={project.title}
        />
    </div>

    <div className="projectBottom">
        <h3>{project.title}</h3>
    </div>

</motion.div>
  );
};

export default ProjectCard;