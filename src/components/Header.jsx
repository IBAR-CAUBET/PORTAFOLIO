import React from 'react'
import Link from 'next/link'
import { useRouter } from 'next/router'


const Header = ({ className=" " }) => {
  const { pathname } = useRouter();

  let links = [];

  switch (pathname) {
    case "/":
      links = [
        { href: "/contact", label: "CONTACT" },
        { href: "/about", label: "ABOUT ME" },
        { href: "/projects", label: "PROJECTS" }
      ]
      break;
    case "/contact":
      links = [
        { href: "/about", label: "ABOUT ME" },
        { href: "/", label: "WELCOME TO MY PORTFOLIO" },
        { href: "/projects", label: "PROJECTS" }
      ]
      break;
    case "/about":
      links = [
        { href: "/contact", label: "CONTACT" },
        { href: "/", label: "WELCOME TO MY PORTFOLIO" },
        { href: "/projects", label: "PROJECTS" }
      ]
      break;
    case "/projects":
      links = [
        { href: "/about", label: "ABOUT ME" },
        { href: "/", label: "WELCOME TO MY PORTFOLIO" },
        { href: "/contact", label: "CONTACT" }
      ]
      break;

    default:
      links = [
        { href: "/", label: "WELCOME TO MY PORTFOLIO" },
        { href: "/contact", label: "CONTACT" }
      ]
      break;
  }
  return (
    <>
      <div className='w-full h-auto flex flex-col justify-center items-center text-white p-2'>
        <h1 className='text-5xl p-2 text-transparent bg-clip-text bg-gradient-to-l from-black via-gray-700 to-white font-bold'> IBAR CAUBET </h1>
        <h2 className='text-3xl font-semibold p-2 text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-700 to-white'> FULL STACK DEVELOPER </h2>
      </div>

      <nav className={`flex ${className} gap-6 font-semibold text-2xl p-4`}>
        {links.map(
          (links) => (<Link key={links.href} href={links.href} className='transition duration-500 rounded-[5px] p-4 gap-6 hover:bg-gray-800 hover:text-[rgb(60,255,0)] hover:outline border-[rgb(60,255,0)] hover:shadow-[4px_5px_5px_rgb(20,58,20)] hover:translate-x-[5px] '>
            {links.label}
          </Link>))}
      </nav>
    </>
  )
}

export default Header