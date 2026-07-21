import "./Journey.css";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FaArrowRight } from "react-icons/fa";
import journeyData from "./journeyData";
// import ImageMask from "./ImageMask";

function Journey() {
 const [selected, setSelected] = useState({
  image: journeyData[0].collage[0].image,
  title: journeyData[0].collage[0].title,
});

  return (
    <section className="journey">

      <div className="journeyGradient"></div>

      <div className="journeyBlur blurOne"></div>
      <div className="journeyBlur blurTwo"></div>

      <div className="container">

        {/* ================= HEADING ================= */}

        <div className="journeyHeading">

          <span>MEMORIES</span>

          <h2>Company Journey</h2>

          <p>
            Celebrations, office lunches,
            trips and unforgettable moments.
          </p>

        </div>

        {/* ================= CONTENT ================= */}

        <div className="journeyWrapper">

          {/* ================= LEFT ================= */}


  <div className="journeyGallery">

    {journeyData.map((item) => (

      <div
        key={item.id}
        className="galleryCard"
       onClick={() => {}}
      >

        <div className="galleryCollage">

        <div
  className="photo photo1"
  onClick={() =>
    setSelected({
      image: item.collage[0].image,
      title: item.collage[0].title,
    })
  }
>
  <img src={item.collage[0].image} alt="" />

  <button className="photoArrow">
    <FaArrowRight />
  </button>
</div>

<div
  className="photo photo2"
  onClick={() =>
    setSelected({
      image: item.collage[1].image,
      title: item.collage[1].title,
    })
  }
>
  <img src={item.collage[1].image} alt="" />

  <button className="photoArrow">
    <FaArrowRight />
  </button>
</div>

<div
  className="photo photo3"
  onClick={() =>
    setSelected({
      image: item.collage[2].image,
      title: item.collage[2].title,
    })
  }
>   
  <img src={item.collage[2].image} alt="" />

  <button className="photoArrow">
    <FaArrowRight />
  </button>
</div>
<div
  className="photo photo4"
  onClick={() =>
    setSelected({
      image: item.collage[3].image,
      title: item.collage[3].title,
    })
  }
>
  <img src={item.collage[3].image} alt="" />

  <button className="photoArrow">
    <FaArrowRight />
  </button>
</div>

        </div>

      </div>

    ))}

  </div>
  
{/* ================= RIGHT ================= */}

<div className="journeyPreview">

  <AnimatePresence mode="wait">

    <motion.div
      key={selected.image}
      className="previewContent"
      initial={{
        opacity: 0,
        y: 30,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      exit={{
        opacity: 0,
        y: -30,
      }}
      transition={{
        duration: .45,
      }}
    >

      <div className="previewImage">

        <img
          src={selected.image}
          alt={selected.title}
        />

      </div>

      <div className="previewTitle">

        <h2>{selected.title}</h2>

      </div>

    </motion.div>

  </AnimatePresence>

</div>
        </div>

      </div>

    </section>
  );
}

export default Journey;