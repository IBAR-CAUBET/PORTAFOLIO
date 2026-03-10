
import HamburguerMenuRotate from "@/hooks/HamburguerMenuRotate";
import React, { useState } from "react";
import { LuSquareArrowRight, LuSquareArrowLeft } from "react-icons/lu";

const images = [
  "/images/img_FinTrack/finTrackInicio.png",
  "/images/img_FinTrack/finTrackLogin.png",
  "/images/img_FinTrack/finTrackRegister.png",
  "/images/img_FinTrack/finTrackAgresivo.png",
  "/images/img_FinTrack/finTrackAgresivo2.png",
  "/images/img_FinTrack/finTrackModerado.png",
  "/images/img_FinTrack/finTrackModerado2.png",
  "/images/img_FinTrack/finTrackConservador.png",
  "/images/img_FinTrack/finTrackConservador2.png",
  "/images/img_FinTrack/finTrackEvaluate.png",
  "/images/img_FinTrack/finTrackEvaluateResult.png",
  "/images/img_FinTrack/finTrackEdit.png",
  "/images/img_FinTrack/finTrackAssets.png",
];

const CarruselFinTrack = () => {
  const [current, setCurrent] = useState(0);

  const prevImage = () =>
    setCurrent((current - 1 + images.length) % images.length);
  const nextImage = () => setCurrent((current + 1) % images.length);



  return (

    <section className="carrusel">
      <HamburguerMenuRotate
        title={"MY FIRST PROJECT COMBINING FRONTEND AND BACKEND"}
        imageURL={"https://wallpaperbat.com/img/1170964-mindump.png"}
      >
        <article
          className="carrusel-inner"
          style={{ transform: `translateX(-${current * 100}%)` }}
        >
          {images.map((src, i) => (
            <img
              key={i}
              src={src}
              alt={`Imagen sacada de la siguiente URL: ${src}`}
              className="carrusel-item"
            />
          ))}
        </article>
        <LuSquareArrowRight className="btn next size-4x1" onClick={nextImage} />
        <LuSquareArrowLeft className="btn prev size-4x1" onClick={prevImage} />
      </HamburguerMenuRotate>
    </section>
  );
};

export default CarruselFinTrack;
