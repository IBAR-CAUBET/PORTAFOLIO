import HamburguerMenuRotate from "@/hooks/HamburguerMenuRotate";

function CarruselCalculator() {
    return (
        <section>
            <HamburguerMenuRotate title={"MY FIRST PROYECT IN JS PURE"}
                imageURL={"https://cdn.pixabay.com/photo/2015/04/23/17/41/javascript-736400_1280.png"}>
                <article>
                    <div className="flex m-auto max-w-full h-screen p-6 [&>img]:rounded-2xl ">
                        <img
                            className="w-0 grow object-cover opacity-80 transition-all duration-700 contrast-75 hover:cursor-grab hover:w-[300px] hover:opacity-100 hover:contrast-125 "
                            src="../images/img_CalculadoraJS/calculadoraPresentation.png"
                            alt="Una hermosa calculadora con un coqueto fondo y un titulo poco ortodoxo en primera vista"
                        />
                        <img
                            className="w-0 grow object-cover opacity-80 transition-all duration-700 contrast-75 hover:cursor-grab hover:w-[300px] hover:opacity-100 hover:contrast-125"
                            src="../images/img_CalculadoraJS/calculadoraOperation.png"
                            alt="La calculadora muestra su forma de responder ante el problema planteado"
                        />
                        <img
                            className="w-0 grow object-cover opacity-80 transition-all duration-700 contrast-75 hover:cursor-grab hover:w-[300px] hover:opacity-100 hover:contrast-125"
                            src="../images/img_CalculadoraJS/calculadoraError.png"
                            alt="La calculadora muestra su respuesta ante un error en la operación"
                        />
                    </div>
                </article>
            </HamburguerMenuRotate>
        </section>
    )
}

export default CarruselCalculator