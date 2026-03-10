import React from 'react'

const Main_Contact = () => {
    return (
        <>
            <main>
                <section className="contact">
                    <h2 className='flex justify-center text-center font-bold text-2xl'>CONTACTAME DESDE AQUÍ</h2>
                    <form action="mailto:exequielcaubet@gmail.com" method="post" enctype="text/plain" className='flex flex-col gap-2 [&>input,textarea]:bg-[rgba(60,255,2,0.5)] [&>input,textarea]:rounded-[5px] [&>input]:p-1 '>
                        <label for="name" className='text-white'>NOMBRE:</label>
                        <input type="text" id="name" name="name" required />

                        <label for="email" className='text-white'>CORREO:</label>
                        <input type="email" id="email" name="email" required />

                        <label for="message" className='text-white shadow-[4px_5px_5px_rgb(20,58,20)]'>MENSAJE:</label>
                        <textarea id="message" name="message" rows="5" required></textarea>

                        <button type="submit" className="p-[0.8rem] bg-[rgba(56,56,56,0.5)] text-black rounded-[5px] cursor-pointer my-2 transition duration-500 
                        hover:outline-2 hover:outline-[rgb(60,255,0)] hover:shadow-[4px_5px_5px_rgb(20,58,20)] hover:text-[rgb(60,255,2)] font-semibold">ENVIAR</button>
                    </form>
                </section>
            </main>
        </>
    )
}

export default Main_Contact