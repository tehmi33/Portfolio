import "./About.css";
import { motion } from "framer-motion";
import { useMemo } from "react";

import profile from "../../assets/1.png";

import {
  FaReact,
  FaAndroid,
  FaApple,
  FaGithub,
  FaDownload,
  FaCss3Alt
} from "react-icons/fa";

import {
  SiFirebase,
  SiJavascript,
  SiTypescript,
  SiHtml5,
  SiPhp
} from "react-icons/si";

function About() {

  const skills = [
    { name: "React Native", value: 80, color: "#34dcef", icon: <FaReact /> },
    { name: "JavaScript", value: 70, color: "#dcd43e", icon: <SiJavascript /> },
    { name: "TypeScript", value: 60, color: "#911bae", icon: <SiTypescript /> },
    { name: "Firebase", value: 70, color: "#ff9800", icon: <SiFirebase /> },
    { name: "HTML", value: 90, color: "#ff5252", icon: <SiHtml5 /> },
    { name: "CSS", value: 80, color: "#75f35b", icon: <FaCss3Alt /> },
    { name: "PHP", value: 40, color: "#e46590", icon: <SiPhp /> }
  ];

  const chartData = useMemo(() => {

    const total = skills.reduce((a, b) => a + b.value, 0);
    let start = 0;

    const processed = skills.map((s) => {
      const angle = (s.value / total) * 360;
      const mid = start + angle / 2;

      const r = 110;
      const center = 150;

      const rad = (mid - 90) * Math.PI / 180;

      const x = center + r * Math.cos(rad);
      const y = center + r * Math.sin(rad);

      const item = {
        ...s,
        start,
        end: start + angle,
        x,
        y
      };

      start += angle;
      return item;
    });

    const gradient = processed
      .map(s => `${s.color} ${s.start}deg ${s.end}deg`)
      .join(",");

    const avg = Math.round(
      skills.reduce((a, b) => a + b.value, 0) / skills.length
    );

    return { processed, gradient, avg };

  }, []);

  return (
    <section className="about">

      <div className="bgCircle bg1"></div>
      <div className="bgCircle bg2"></div>

      <div className="aboutWrapper">

        <motion.div className="aboutCard">

          {/* PROFILE */}
          <div className="profileWrapper">
            <div className="profileCircle"></div>
            <img src={profile} alt="profile" />

            <FaReact className="floating react" />
            <FaAndroid className="floating android" />
            <FaApple className="floating apple" />
            <FaGithub className="floating github" />
          </div>

          {/* CONTENT */}
          <div className="aboutContent">

            <span className="aboutTag">ABOUT ME</span>

            <h2>React Native <span>Developer</span></h2>

            <p>
              I'm passionate about crafting premium Android and iOS applications with React Native. I focus on creating elegant interfaces, smooth animations, scalable architecture and user experiences that people
            </p>

            {/* SKILLS + DONUT */}
            <div className="aboutSkillsSection">

              {/* DONUT */}
              <div className="progressSide">

                <div
                  className="donutChart"
                  style={{ background: `conic-gradient(${chartData.gradient})` }}
                >

                  <div className="donutCenter">
                    <h2>{chartData.avg}%</h2>
                    <span>Overall</span>
                  </div>

                  {chartData.processed.map((item, i) => (
                    <div
                      key={i}
                      className="donutLabel"
                      style={{ left: item.x, top: item.y }}
                    >
                      <span>{item.name}</span>
                      <small>{item.value}%</small>
                    </div>
                  ))}

                </div>

              </div>

              {/* SKILLS GRID */}
              <div className="skillsSide">

                <div className="skillsGrid">

                  {skills.map((skill, i) => (
                    <div className="skill" key={i}>
                      {skill.icon}
                      <div>
                        <h4>{skill.name}</h4>
                        <small>{skill.value}%</small>
                      </div>
                    </div>
                  ))}

                </div>

              </div>

            </div>

            {/* BUTTON */}
            <button className="aboutBtn">
              <FaDownload />
              Download CV
            </button>

          </div>

        </motion.div>

      </div>
    </section>
  );
}

export default About;