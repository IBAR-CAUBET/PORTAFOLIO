import React from "react";
import Footer from "@/components/Footer";
import HeaderIndex from "@/components/HeaderIndex";

export default function HomePage() {
  return (
    <>
      <div
        className="bg-[url(https://cdn.prod.website-files.com/6344c9cef89d6f2270a38908/66187d5e654ddd138933b6b3_Best%20Java%20Development%20Environment%20Options%20for%202024.webp)] 
        bg-cover min-h-screen bg-center"
      >
        <div className="flex flex-col justify-center w-full h-full items-center gap-10 p-0">
          <h1
            className="w-full max-h-16 flex justify-center font-bold text-5xl p-2 text-transparent
             bg-clip-text bg-gradient-to-t from-white to-gray-500"
          >
            WELCOME TO MY PORTFOLIO
          </h1>
          <HeaderIndex />
          <div className="my-4" />
          <Footer />
        </div>
      </div>
    </>
  );
}
