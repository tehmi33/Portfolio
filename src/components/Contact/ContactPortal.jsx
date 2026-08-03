import "./ContactPortal.css";

import {
  FaEnvelope,
  FaWhatsapp,
  FaMapMarkerAlt,
  FaPaperPlane,
  FaRegUser,
} from "react-icons/fa";

import { MdAlternateEmail } from "react-icons/md";

export default function ContactPortal() {
  return (
    <section className="contactSection">

      {/* BACKGROUND LIGHTS */}
{/* 
      <div className="bgGlow glow1"></div>
      <div className="bgGlow glow2"></div>
      <div className="bgGlow glow3"></div> */}

      {/* FLOATING PARTICLES */}

      {/* <span className="particle p1"></span>
      <span className="particle p2"></span>
      <span className="particle p3"></span>
      <span className="particle p4"></span>
      <span className="particle p5"></span>
      <span className="particle p6"></span>
      <span className="particle p7"></span> */}

      <div className="contactWrapper">

        {/* =======================================================
            LEFT SIDE
        ======================================================= */}

        <aside className="leftSide">

          {/* <span className="miniTitle">

            LET'S CONNECT

          </span> */}

          <h1>

            Let's Build

            <br />

            <span>Something Amazing.</span>

          </h1>

          {/* <p className="leftDescription">

            Whether you have an exciting project,
            an innovative startup or simply want to
            discuss new opportunities, I'm always
            happy to connect and create something
            extraordinary together.

          </p> */}

          <div className="leftLine"></div>

          {/* EMAIL */}

          <div className="infoCard">

            <div className="iconCircle">

              <FaEnvelope />

            </div>

            <div className="infoContent">

              <h3>Email</h3>

              <p>rubabtehreem1100@gmail.com</p>

            </div>

          </div>

          {/* WHATSAPP */}

          <div className="infoCard">

            <div className="iconCircle">

              <FaWhatsapp />

            </div>

            <div className="infoContent">

              <h3>Whatsapp</h3>

              <p>+92 329 5696488</p>

            </div>

          </div>

          {/* LOCATION */}

          <div className="infoCard">

            <div className="iconCircle">

              <FaMapMarkerAlt />

            </div>

            <div className="infoContent">

              <h3>Location</h3>

              <p>Pakistan</p>

            </div>

          </div>

        </aside>

        {/* =======================================================
            RIGHT SIDE
        ======================================================= */}

        <div className="portalArea">

          {/* SVG PORTAL */}
{/* 
          <svg
            className="portalSVG"
            viewBox="0 0 900 980"
            preserveAspectRatio="none"
          >

            <path
              className="portalBorder"
              d="
                M120 930
                L120 285
                A330 330 0 0 1 780 285
                L780 930
                Z
              "
            />

            <path
              className="portalFill"
              d="
                M142 930
                L142 304
                A308 308 0 0 1 758 304
                L758 930
                Z
              "
            />

          </svg> */}

          {/* GLASS */}

          <div className="portalGlass">

            {/* <div className="portalReflection"></div>

            <div className="portalReflection reflection2"></div>

            <div className="portalTopGlow"></div>

            <div className="headingDot"></div> */}

            <h3 className="portalHeading">

              CONTACT US

            </h3>

            <div className="headingLine"></div>

            {/* <p className="portalSubtitle">

              Have a project in mind?

              <br />

              Let's create something beautiful together.

            </p> */}

            {/* FORM */}

            <form className="contactForm">

              <div className="inputRow">

                <div className="inputBox">

                  <FaRegUser />

                  <input
                    type="text"
                    placeholder="Your Name"
                  />

                </div>

                <div className="inputBox">

                  <MdAlternateEmail />

                  <input
                    type="email"
                    placeholder="Your Email"
                  />

                </div>

              </div>

              <div className="inputBox fullWidth">

                <FaEnvelope />

                <input
                  type="text"
                  placeholder="Subject"
                />

              </div>

              <div className="messageBox">

                <FaEnvelope className="messageIcon" />

                <textarea
                  rows="5"
                  placeholder="Tell me about your project..."
                ></textarea>

              </div>

              <button
                type="submit"
                className="sendButton"
              >

                <span>

                  Send Message

                </span>

                <FaPaperPlane />

              </button>

            </form>

          </div>

        </div>

      </div>

    </section>
  );
}