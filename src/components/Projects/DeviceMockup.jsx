import { motion } from "framer-motion";
import "./DeviceMockup.css";

const DeviceMockup = ({ type, image, title }) => {
  const isWebsite = type === "website";

  return (
    <div className="deviceMockup">

      <div className="deviceGlow" />

      {isWebsite ? (

        <motion.div
          className="websiteMockup"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: .5 }}
        >

          {/* Laptop */}

        

          {/* Tablet */}

          <motion.div
            className="tablet websiteTablet"
            whileHover={{
              y: -10,
              rotate: 6,
              transition: { duration: .3 }
            }}
          >

            <div className="tabletScreen">

              <img
                src={image}
                alt={title}
              />

            </div>

          </motion.div>
            <motion.div
            className="laptop"
            whileHover={{
              y: -8,
              rotate: -2,
              transition: { duration: .3 }
            }}
          >

            <div className="laptopTop">

              <img
                src={image}
                alt={title}
              />

            </div>

            <div className="laptopBottom"></div>

          </motion.div>

        </motion.div>

      ) : (

        <motion.div
          className="appMockup"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
        >

          {/* Tablet */}

          <motion.div
            className="tablet appTablet"
            whileHover={{
              y: -10,
              rotate: -4
            }}
          >

            <div className="tabletScreen">

              <img
                src={image}
                alt={title}
              />

            </div>

          </motion.div>

          {/* Phone */}

          <motion.div
            className="phone"
            whileHover={{
              y: -12,
              rotate: 7
            }}
          >

            <div className="phoneScreen">

              <img
                src={image}
                alt={title}
              />

            </div>

          </motion.div>

        </motion.div>

      )}

    </div>
  );
};

export default DeviceMockup;