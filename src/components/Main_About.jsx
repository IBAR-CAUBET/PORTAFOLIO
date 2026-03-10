import HamburguerMenu from "@/hooks/HamburguerMenu";
import {useState, useEffect} from "react"


const subTitulos = [
  "Transformando ideas en experiencias digitales memorables.",
  "Diseñando soluciones digitales con impacto real.",
  "Innovación y creatividad en cada proyecto.",
];


const Main_About = () => {
  const [text, setText] = useState("");
  const [index, setIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    const current = subTitulos[index];
    const typingSpeed = isDeleting ? 50 : 100;

    const timeout = setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setText(current.slice(0, charIndex + 1));
        setCharIndex(charIndex + 1);
      } else if (!isDeleting && charIndex === current.length) {
        setTimeout(() => setIsDeleting(true), 800);
      } else if (isDeleting && charIndex > 0) {
        setText(current.slice(0, charIndex - 1));
        setCharIndex(charIndex - 1);
      } else if (isDeleting && charIndex === 0) {
        setIsDeleting(false);
        setIndex((prev) => (prev + 1) % subTitulos.length);
      }

      return () => clearTimeout(timeout);
    }, typingSpeed);
  }, [charIndex, index, isDeleting]);

  return (
    <>
      <main>
        <section className="p-[2rem] max-w-[900px] m-auto flex flex-col items-center min-h-[61.7vh]">
          <div className="flex flex-col items-center justify-center gap-2.5 mb-12 font-bold">
            <h2 className="text-transparent bg-clip-text bg-gradient-to-b from-[rgb(60,255,1)] to-white text-[20px]">
              {text}
              <span className="blinking-cursor">|</span>
            </h2>
          </div>
          <div className="flex items-center gap-[2rem]">
            <img
              src="../images/img_of_my/My-Perfil.jpeg"
              alt="Foto de Exequiel"
              className="rounded-[9px] w-96"
            />
            <div className="flex justify-around items-center flex-col gap-6">
              <HamburguerMenu title={"ABOUT ME"} className="w-[488px] bg-no-repeat bg-cover bg-center 
              bg-[url(https://t3.ftcdn.net/jpg/03/12/00/38/360_F_312003832_T2hmgMlJOnDYcDjKybmtyRL0k5taIetb.jpg)] h-30 text-transparent hover:bg-none
              font-bold text-3xl ">
                <div className="bg-[rgb(68,67,67,0.7)] rounded-[5px] p-10 mb-2.5">
                  <p>
                    ¡Hola! Soy desarrollador web Full Stack con formación en el
                    stack MERN (MongoDB, Express, React, Node.js), con formación
                    académica completa y en proceso de titulación. Cada proyecto
                    que desarrollo es una oportunidad para aportar soluciones de
                    código eficientes, cuidar cada detalle visual y crear
                    experiencias interactivas que realmente conecten con el
                    usuario.
                  </p>

                  <p>
                    Me apasiona tanto el diseño como la funcionalidad: disfruto
                    transformar ideas en interfaces atractivas, dinámicas y
                    divertidas. Creo que una buena web no solo debe verse bien,
                    sino también sentirse bien al usarla. Por ello, mi enfoque
                    combina precisión técnica, sensibilidad estética y
                    compromiso profesional para construir soluciones digitales
                    robustas, escalables y centradas en el usuario.
                  </p>
                </div>
              </HamburguerMenu>

              <HamburguerMenu
                title={"ACADEMIC BACKGROUND"}
                className="w-[488px] bg-no-repeat bg-cover bg-center 
                bg-[url(https://www.shutterstock.com/image-vector/education-innovative-online-elearning-internet-260nw-2351112027.jpg)] h-30 text-transparent hover:bg-none
                font-bold text-3xl "
              >
                <div className="bg-[rgb(68,67,67,0.7)] rounded-[5px] p-10 mb-2.5">
                  <p>
                    Durante mi formación, he participado activamente en
                    proyectos colaborativos, aportando desde la arquitectura
                    lógica hasta la optimización visual de interfaces. Me
                    destaco por identificar oportunidades de mejora en el
                    código, aplicar buenas prácticas de desarrollo y transformar
                    errores comunes en aprendizajes valiosos. Considero que
                    comprender tanto lo correcto como lo incorrecto es esencial
                    para evolucionar como profesional.
                  </p>

                  <p>
                    Mi estilo de trabajo se caracteriza por la responsabilidad,
                    la transparencia y la proactividad. Me comprometo con cada
                    tarea asignada, y si surgen obstáculos, los abordo con
                    análisis, comunicación clara y propuestas de solución. Creo
                    firmemente que todo problema tiene una salida, y que el
                    trabajo en equipo potencia esa búsqueda.
                  </p>

                  <p>
                    Este portafolio representa el inicio de mi trayectoria
                    profesional en el mundo del desarrollo web. Estoy listo para
                    seguir aprendiendo, creando y aportando valor, ¡Gracias por
                    estar acá y acompañarme en esta aventura digital!
                  </p>
                </div>
              </HamburguerMenu>
            </div>
          </div>
        </section>
      </main>
    </>
  );
};

export default Main_About;
