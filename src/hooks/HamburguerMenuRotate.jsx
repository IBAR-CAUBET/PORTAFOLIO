import { useState, useRef, useEffect } from "react";

const HamburguerMenuRotate = ({ imageURL, title, children, className = "" }) => {
    const [isOpen, setIsOpen] = useState(false);
    const contentRef = useRef(null);

    const toggleMenu = () => {
        setIsOpen(!isOpen);
    };

    useEffect(() => {
        if (isOpen && contentRef.current) {
            setTimeout(() => {
                contentRef.current.scrollIntoView({
                    behavior: "smooth",
                    block: "center",
                });
            }, 300);
        }
    }, [isOpen]);


    return (
        <div className="container_btn">
            <div className={`relative w-80 h-96 [perspective:1000px] m-auto`}>
                <div className="relative w-full h-full transition-transform duration-700 [transform-style:preserve-3d] hover:[transform:rotateX(180deg)]">

                    {/* Frente */}
                    <div className="absolute w-full h-full flex items-center justify-center bg-cover bg-center bg-no-repeat [backface-visibility:hidden]">
                        <img src={imageURL} alt={`Imagen obtenida desde ${imageURL}`} className="w-full h-full bg-cover cursor-pointer rounded-2xl" />
                    </div>

                    {/* Reverso */}
                    <div className="absolute w-full h-full flex items-center justify-center bg-gray-900 text-white rounded-2xl shadow-lg p-4 
              [backface-visibility:hidden] [transform:rotateX(180deg)]">
                        <button
                            className={`flex flex-col outline-1 outline-[rgb(60,255,0)] rounded-[5px] cursor-pointer transition-all duration-600 w-full h-full bg-cover ${className} hover:bg-gray-800 hover:text-[rgb(60,255,0)] align-center justify-center `}
                            onClick={toggleMenu}
                        >
                            {title}
                        </button>
                    </div>
                </div>
            </div>
            <div
                ref={contentRef}
                className={`transition-all duration-700 ease-in-out overflow-hidden ${isOpen ? "h-auto opacity-100 mt-1.5" : "max-h-0 opacity-0"
                    }`}
            >
                {children}
            </div>
        </div>
    );
};


export default HamburguerMenuRotate;