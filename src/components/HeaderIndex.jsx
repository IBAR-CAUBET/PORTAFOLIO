import React from "react";
import Link from "next/link";
import { useRouter } from "next/router";

const HeaderIndex = () => {
  const { pathname } = useRouter();

  return (
    <>
      <div className="w-full h-auto flex flex-col justify-center items-center text-white p-2">
        <h1 className="text-5xl p-2 text-transparent bg-clip-text bg-gradient-to-l from-black via-gray-700 to-white font-bold">
          IBAR CAUBET
        </h1>
        <h2 className="text-3xl font-semibold p-2 text-transparent bg-clip-text bg-gradient-to-r from-black via-gray-700 to-white">
          FULL STACK DEVELOPER
        </h2>
      </div>

      <nav className={`flex gap-16 font-semibold text-2xl p-4`}>
        <Link
          href={"/about"}
          className="transition duration-500 rounded-[5px] p-20 text-transparent
         hover:text-[rgb(60,255,0)] hover:outline border-[rgb(60,255,0)] hover:shadow-[4px_5px_5px_rgb(20,58,20)] hover:translate-x-[5px] 
        bg-[url(https://media.tenor.com/zn8iyusePtgAAAAM/joy.gif)] bg-cover hover:bg-none hover:bg-gray-800"
        >
          ABOUT ME
        </Link>
        <Link
          href={"/contact"}
          className="transition duration-500 rounded-[5px] p-20 text-transparent hover:text-[rgb(60,255,0)] hover:outline border-[rgb(60,255,0)] 
          hover:shadow-[4px_5px_5px_rgb(20,58,20)] hover:translate-x-[5px] bg-[url(https://media4.giphy.com/media/qgQUggAC3Pfv687qPC/giphy.gif)] 
          bg-cover hover:bg-none hover:bg-gray-800"
        >
          CONTACT ME
        </Link>
        <Link
          href={"/projects"}
          className="transition duration-500 rounded-[5px] p-20 text-transparent hover:text-[rgb(60,255,0)] hover:outline border-[rgb(60,255,0)] 
          hover:shadow-[4px_5px_5px_rgb(20,58,20)] hover:translate-x-[5px] bg-[url(https://media.tenor.com/UrnPTaqPEzkAAAAd/developer.gif)] 
          bg-cover hover:bg-none hover:bg-gray-800"
        >
          MY PROJECTS
        </Link>
      </nav>
    </>
  );
};

export default HeaderIndex;
