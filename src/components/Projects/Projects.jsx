import "./Projects.css";
import { useState } from "react";

import projects from "./projectsData";
import ProjectCard from "./ProjectCard";
import ProjectDetails from "./ProjectDetails";

const Projects = () => {
  const [activeProject, setActiveProject] = useState(projects[0]);

  return (
    <section className="projects" id="projects">
      <div className="projects__left">

        <div className="sectionHeader">

          <span className="sectionTag">
            PORTFOLIO
          </span>

          <h2>
            Selected <span>Work</span>
          </h2>

          <p>
            Here are some of the projects I've worked on.
            Each project represents a unique challenge and
            learning experience.
          </p>

        </div>

        <div className="projectsGrid">

          {projects.map((project) => (

            <ProjectCard
              key={project.id}
              project={project}
              active={activeProject.id === project.id}
              onClick={() => setActiveProject(project)}
            />

          ))}

        </div>

      </div>

      <div className="projects__right">

        <ProjectDetails
          project={activeProject}
        />

      </div>

    </section>
  );
};

export default Projects;