
import HamburguerMenuRotate from '@/hooks/HamburguerMenuRotate';
import React from 'react'
import { useEffect, useState } from "react";
import { FaArrowCircleRight, FaArrowCircleLeft } from "react-icons/fa";

const slides = [
    "../images/img_OriginDev/loginOriginDev.png",
    "../images/img_OriginDev/inicioOriginDev.png",
    "../images/img_OriginDev/testimoniosOriginDev.png",
    "../images/img_OriginDev/themeWhiteMenuOD.png",
    "../images/img_OriginDev/footerOriginDev.png",
    "../images/img_OriginDev/footer2.0OriginDev.png",
];

const slidesClaros = [
    "../images/img_OriginDev/themeWhiteLoginOD.png",
    "../images/img_OriginDev/themeWhiteInicioOD.png",
    "../images/img_OriginDev/themeWhiteMenuOD.png",
    "../images/img_OriginDev/themeWhiteTestimoniosOD.png",
    "../images/img_OriginDev/themeWhiteFooterOD.png",
    "../images/img_OriginDev/themeWhiteFooterOD2.0.png",
];


function SlidesOriginDev() {

    const [currenImage, setCurrenImage] = useState(0);
    const [currenImageBlack, setCurrenImageBlack] = useState(0);

    const prevSilde = () => {
        setCurrenImage(
            currenImage === 0 ? slidesClaros.length - 1 : currenImage - 1
        );
    };

    const nextSlide = () => {
        setCurrenImage(
            currenImage === slidesClaros.length - 1 ? 0 : currenImage + 1
        );
    };

    const prevSildeBlack = () => {
        setCurrenImageBlack(
            currenImageBlack === 0 ? slides.length - 1 : currenImageBlack - 1
        );
    };

    const nextSlideBlack = () => {
        setCurrenImageBlack(
            currenImageBlack === slides.length - 1 ? 0 : currenImageBlack + 1
        );
    };

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlide();
        }, 3000);
        return () => clearInterval(interval);
    }, [currenImage]);

    useEffect(() => {
        const interval = setInterval(() => {
            nextSlideBlack();
        }, 3000);
        return () => clearInterval(interval);
    }, [currenImageBlack]);

    return (
        <section className="group_project">
            <HamburguerMenuRotate title={"MY FIRST PROJECT IN GROUP"} 
            imageURL={"https://tse3.mm.bing.net/th/id/OIP.2LnIvFOBc1hnfY9sVNS76QHaHa?pid=ImgDet&w=184&h=184&c=7&dpr=1,3&o=7&rm=3"}
            >
                <article className="project_OriginDevReact">
                    <div className="flex flex-col max-w-full gap-4 px-6">
                        <div className="relative w-full min-h-[500px] overflow-hidden">
                            <div
                                className="flex transition-transform duration-700 ease-in-out min-h-[500px]"
                                style={{ transform: `translateX(-${currenImage * 100}%)` }}
                            >
                                {slidesClaros.map((slide, index) => (
                                    <img
                                        key={index}
                                        src={slide}
                                        alt={`Slide ${index}`}
                                        className="w-full h-full object-cover flex-shrink-0 min-h-[500px]"
                                    />
                                ))}
                            </div>

                            <div className="absolute z-10 inset-0 flex items-center justify-between px-2">
                                <FaArrowCircleLeft onClick={prevSilde} className="text-4xl text-[rgb(60,255,0)] hover:text-[rgb(14,54,1)] cursor-pointer" />

                                <FaArrowCircleRight onClick={nextSlide} className="text-4xl text-[rgb(60,255,0)] hover:text-[rgb(14,54,1)] cursor-pointer" />
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col max-w-full gap-4 px-6 my-6">

                        <div className="relative w-full max-h-[800px] min-h-[500px] overflow-hidden">
                            <img
                                key={currenImageBlack}
                                src={slides[currenImageBlack]}
                                alt="Slide oscuro"
                                className="absolute inset-0 w-full h-full object-cover opacity-0 transition-opacity duration-700 ease-in-out"
                                style={{ opacity: 1 }}
                            />

                            <div className="absolute insert-0 flex justify-between items-center px-2 z-10 w-full h-full">
                                <FaArrowCircleLeft onClick={prevSildeBlack} className="text-4xl text-[rgb(60,255,0)] hover:text-[rgb(14,54,1)] cursor-pointer" />
                                <FaArrowCircleRight onClick={nextSlideBlack} className="text-4xl text-[rgb(60,255,0)] hover:text-[rgb(14,54,1)] cursor-pointer" />
                            </div>
                        </div>
                    </div>
                </article>
            </HamburguerMenuRotate>
        </section>
    )
}

export default SlidesOriginDev