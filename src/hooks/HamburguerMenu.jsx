import { useState, useRef, useEffect } from "react";

const HamburguerMenu = ({ title, children, className = "" }) => {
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
      <button
        className={`flex flex-col outline-1 outline-[rgb(60,255,0)] rounded-[5px] cursor-pointer transition-all duration-600 ${className} hover:bg-gray-800 hover:text-[rgb(60,255,0)] align-center justify-center `}
        onClick={toggleMenu}
      >
        {title}
      </button>

      <div
        ref={contentRef}
        className={`transition-all duration-700 ease-in-out overflow-hidden ${
          isOpen ? "h-auto opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        {children}
      </div>
    </div>
  );
};

export default HamburguerMenu;
