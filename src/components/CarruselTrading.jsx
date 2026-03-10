
import HamburguerMenuRotate from '@/hooks/HamburguerMenuRotate';
import React from 'react'
import ImageGallery from "react-image-gallery";
import "react-image-gallery/styles/css/image-gallery.css";

const images = [
    {
        original: "../images/img_Trading/Trading_Form.png",
        thumbnail: "../images/img_Trading/Trading_Form.png",
    },
    {
        original: "../images/img_Trading/Trading_Inicio.png",
        thumbnail: "../images/img_Trading/Trading_Inicio.png",
    },
    {
        original: "../images/img_Trading/Trading_Fundamentos.png",
        thumbnail: "../images/img_Trading/Trading_Fundamentos.png",
    },
    {
        original: "../images/img_Trading/Trading_Tipos.png",
        thumbnail: "../images/img_Trading/Trading_Tipos.png",
    },
    {
        original: "../images/img_Trading/Trading_Herramientas.png",
        thumbnail: "../images/img_Trading/Trading_Herramientas.png",
    },
];

function CarruselTrading() {
    return (
        <section className="flex flex-col align-center justify-center m-2.5">
            <HamburguerMenuRotate title={"MY FIRST SITIE WEB IN USE THE HTML AND CSS"}
            imageURL={"https://th.bing.com/th/id/OIP.EL9YxwuemtlKxIU4FaPy5wHaHl?w=197&h=201&c=7&r=0&o=7&dpr=1.3&pid=1.7&rm=3"}
            >
                <article className="flex align-center flex-col w-full h-auto">
                    <div className="w-full max-w-full h-screen m-auto px-4">
                        <ImageGallery
                            items={images}
                            showThumbnails={true}
                            showPlayButton={false}
                            autoPlay={true}
                            slideDuration={2000}
                            showFullscreenButton={false}
                            renderItem={(item) => (
                                <img
                                    src={item.original}
                                    alt={item.original}
                                    className="w-full h-[90vh] object-cover mx-auto rounded-2xl"
                                />
                            )}
                        />
                    </div>
                </article>
            </HamburguerMenuRotate>
        </section>
    )
}

export default CarruselTrading