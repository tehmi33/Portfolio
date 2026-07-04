import "./Projects.css";
import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import projects from "./projectsData";

function Projects() {
  const scrollRef = useRef(null);
  const cardRefs = useRef([]);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const container = scrollRef.current;

    if (!container) return;

    let isDown = false;
    let startX = 0;
    let scrollLeft = 0;

    const mouseDown = (e) => {
      isDown = true;
      container.classList.add("dragging");

      startX = e.pageX - container.offsetLeft;
      scrollLeft = container.scrollLeft;
    };

    const mouseLeave = () => {
      isDown = false;
      container.classList.remove("dragging");
    };

    const mouseUp = () => {
      isDown = false;
      container.classList.remove("dragging");
    };

    const mouseMove = (e) => {
      if (!isDown) return;

      e.preventDefault();

      const x = e.pageX - container.offsetLeft;
      const walk = (x - startX) * 2;

      container.scrollLeft = scrollLeft - walk;
    };

    container.addEventListener("mousedown", mouseDown);
    container.addEventListener("mouseleave", mouseLeave);
    container.addEventListener("mouseup", mouseUp);
    container.addEventListener("mousemove", mouseMove);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.intersectionRatio > 0.65) {
            setActive(Number(entry.target.dataset.index));
          }
        });
      },
      {
        root: container,
        threshold: [0.65],
      }
    );

    cardRefs.current.forEach((card) => {
      if (card) observer.observe(card);
    });

    return () => {
      observer.disconnect();

      container.removeEventListener("mousedown", mouseDown);
      container.removeEventListener("mouseleave", mouseLeave);
      container.removeEventListener("mouseup", mouseUp);
      container.removeEventListener("mousemove", mouseMove);
    };
  }, []);

  return (
    <section className="projects" id="projects">

      <div className="container">

        {/* ================= Heading ================= */}

        <div className="projectsHeading">

          <span>FEATURED WORK</span>

          <h2>
            My <span>Projects</span>
          </h2>

          <p>
            Carefully crafted React Native applications designed with
            performance, modern UI and scalable architecture.
          </p>

        </div>

        {/* ================ Glass Panel ================ */}

        <div className="projectsWrapper">

          <div
            className="projectsScroll"
            ref={scrollRef}
          >

            {projects.map((project, index) => (

              <motion.div
                key={project.id}
                ref={(el) => (cardRefs.current[index] = el)}
                data-index={index}
                className={`project ${
                  active === index ? "active" : ""
                }`}
                initial={{ opacity: 0, y: 70 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: .5,
                  delay: index * .08,
                }}
                viewport={{ once: true }}
              >

                {/* Floating Image */}

                <div className="projectImage">
                  <img
                    src={project.image}
                    alt={project.title}
                  />
                </div>

                {/* White Card */}

                <div className="projectCard">

                  {/* Always Visible */}

                  <h3>{project.title}</h3>

                  {/* Only Active */}

                 <div className="projectDetails">

  <p className="projectDescription">
    {project.description}
  </p>

  <div className="projectButtons">

    <a
      href={project.live}
      target="_blank"
      rel="noreferrer"
    >
      Live Demo
    </a>

    <a
      href={project.github}
      target="_blank"
      rel="noreferrer"
    >
      Github
    </a>

  </div>

</div>

                </div>

              </motion.div>

            ))}

          </div>

        </div>

      </div>

    </section>
  );
}

export default Projects;