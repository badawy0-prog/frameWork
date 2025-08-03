import React from "react";
import img from "./../../assets/avataaars.svg";

export default function Home() {
  return (
    <>
      <div className="home w-full h-screen flex justify-center items-center bg-[#1ABC9C] ">
        <div className="flex flex-col justify-center items-center text-white">
          <img src={img} className="mb-5 w-64" />

          <h2 className="font-bold text-5xl uppercase mb-6  ">Start Framework</h2>
          <div class="flex flex-row justify-between align-middle mb-3 ">
            <div class="me-5 h-1 mt-1 w-40 bg-white" ></div>
            <i class="fa-solid fa-star"></i>
            <div class="ms-5 mt-1  h-1 w-40 bg-white" ></div>
          </div>
          <p>Graphic Artist - Web Designer - Illustrator</p>
        </div>
      </div>
    </>
  );    
}
