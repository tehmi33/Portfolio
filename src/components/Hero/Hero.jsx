import "./Hero.css";

import { motion } from "framer-motion";

import profile from "../../assets/1.png";

import {
  FaReact,
  FaGithub,
  FaApple,
  FaAndroid,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
} from "react-icons/si";
import { useEffect, useRef } from "react";

import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
gsap.registerPlugin(ScrollTrigger);

function Hero() {
  const heroRef = useRef(null);
  const revealRef = useRef(null);

useEffect(() => {
  const ctx = gsap.context(() => {
    gsap.fromTo(
      revealRef.current,
      {
        yPercent: 100,
        opacity: 0,
      },
      {
        yPercent: 0,
        opacity: 1,
        ease: "none",
        scrollTrigger: {
          trigger: heroRef.current,
          start: "bottom bottom",
          end: "bottom top",
          scrub: true,
        },
      }
    );
  }, heroRef);

  return () => ctx.revert();
}, []);
  return (
 <div className="heroWrapper">
    <section ref={heroRef} className="hero">

      {/* Animated Background */}

      <div className="gradient"></div>

      <div className="blur blur1"></div>
      <div className="blur blur2"></div>
      <div className="blur blur3"></div>

      <div className="container heroContainer">

        {/* LEFT */}

        <motion.div
          className="heroLeft"
          initial={{ x: -120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >

          <div className="imageWrapper">

            <div className="blob"></div>

            <img src={profile} alt="profile" className="profileImage" />
<FaReact className="icon react" />

<SiJavascript className="icon js" />

<SiTypescript className="icon ts" />

<FaApple className="icon apple" />

<FaAndroid className="icon android" />

<FaGithub className="icon github" />

          </div>

        </motion.div>

        {/* RIGHT */}

        <motion.div
          className="heroRight"
          initial={{ x: 120, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ duration: 1 }}
        >



          <h1>
            React Native
            <br />
            <span>App Developer</span>
          </h1>

          <p>
            I build beautiful, scalable and high-performance
            Android & iOS applications using React Native,
            Expo, Firebase and modern technologies.
          </p>

          <div className="heroButtons">

            <button className="primaryBtn">
              Hire Me
            </button>

            <button className="secondaryBtn">
              View Projects
            </button>

          </div>

          <div className="stats">

            <div className="statCard">
              <h2>20+</h2>
              <span>Projects</span>
            </div>

            <div className="statCard">
              <h2>2+</h2>
              <span>Years</span>
            </div>

            <div className="statCard">
              <h2>100%</h2>
              <span>Passion</span>
            </div>

          </div>

        </motion.div>

      </div>
  {/* <div ref={revealRef} className="heroRevealOverlay">
    <HeroReveal />
  </div> */}
      {/* <div className="scrollDown">
        Scroll ↓
      </div> */}
   </section>


</div>
   
  );
}

export default Hero;