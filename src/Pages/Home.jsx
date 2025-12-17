import React, { useEffect, useState } from "react";

import img1 from "../assets/slides1/1.jpg";
import img2 from "../assets/slides1/2.jpg";
import img3 from "../assets/slides1/3.jpg";
import img4 from "../assets/slides1/4.jpg";
import img5 from "../assets/slides1/5.jpg";

const images = [img1, img2, img3, img4, img5];

const Home = () => {
  const [current, setCurrent] = useState(0);

  // Auto slide
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 3000); // 3 sec

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-screen overflow-hidden relative z-0">
      {images.map((img, index) => (
        <img
          key={index}
          src={img}
          alt={`slide-${index}`}
          className={`absolute w-full h-full object-cover transition-opacity duration-700 
            ${index === current ? "opacity-100" : "opacity-0"}`}
        />
      ))}

      {/* Dots */}
      <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
        {images.map((_, index) => (
          <div
            key={index}
            onClick={() => setCurrent(index)}
            className={`w-3 h-3 rounded-full cursor-pointer 
              ${index === current ? "bg-white" : "bg-white/50"}`}
          />
        ))}
      </div>
    </div>
  );
};

export default Home;
