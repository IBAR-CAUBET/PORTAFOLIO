

import React from 'react'
import { FaInstagram, FaFacebook, FaGoogle, FaGithub, FaLinkedin } from 'react-icons/fa';


const Footer = () => {
    return (
        <>
            <footer className='flex w-full h-auto justify-center'>
                <div className='flex w-1/2 justify-between text-[50px] text-gray-700'>
                    <a href="https://github.com/IBAR-CAUBET" target="_blank"> <FaGithub className='transition duration-500 hover:text-[rgb(60,255,0)] hover:translate-y-[-8px]' /> </a>
                    <a href="https://www.instagram.com/ibar_caubet/" target="_blank"> <FaInstagram className='transition duration-500 hover:text-[rgb(60,255,0)] hover:translate-y-[-8px]' /> </a>
                    <a href="https://www.facebook.com/profile.php?id=100005391917751" target="_blank"> <FaFacebook className='transition duration-500 hover:text-[rgb(60,255,0)] hover:translate-y-[-8px]' /> </a>
                    <a href="https://www.linkedin.com/in/ibar-caubet-0571873a1/" target="_blank"> <FaLinkedin className='transition duration-500 hover:text-[rgb(60,255,0)] hover:translate-y-[-8px]' /> </a>
                    <a href="https://mail.google.com/mail/?view=cm&to=exequielcaubet@gmail.com" target="_blank">
                        <FaGoogle className='text-[45px] transition duration-500 hover:text-[rgb(60,255,0)] hover:translate-y-[-8px]' />
                    </a>
                </div>
            </footer>
        </>
    )
}

export default Footer