import React from "react";
import img_1 from "./../../assets/portfolio/imgi_1_poert1.png";
import img_2 from "./../../assets/portfolio/imgi_2_port2.png";
import img_3 from "./../../assets/portfolio/imgi_3_port3.png";
import "./Portfolio.css";

export default function Portifolio() {
  return (
    
    <>
      <div className="home w-full text-black pt-32 bg-white min-h-screen">
        <div className="flex flex-col items-center mb-10">
          <h2 className="font-bold text-5xl uppercase mb-6">Portfolio</h2>
          <div className="flex flex-row justify-between items-center mb-3">
            <div className="me-5 h-1 mt-1 w-40 bg-black"></div>
            <i className="fa-solid fa-star"></i>
            <div className="ms-5 mt-1 h-1 w-40 bg-black"></div>
          </div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 w-full max-w-6xl mx-auto px-4 pb-16">
          {[img_1, img_2, img_3, img_1, img_2, img_3].map((img, idx) => (
            <div key={idx} className="relative group bg-slate-100 rounded-lg shadow-md w-full overflow-hidden">
              <img src={img} className="w-full h-64 object-cover" alt={`Portfolio ${idx + 1}`} />
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[#1ABC9C] bg-opacity-90 flex justify-center items-center opacity-0 group-hover:opacity-100 transition-opacity duration-400 z-10">
                <i className="fa-solid fa-plus text-white text-6xl"></i>
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
 
    
  );
}

{
  /* <>
      <div className="w-full min-h-screen flex flex-col items-center text-black bg-white pt-24">
        <div className="flex flex-col justify-center items-center mb-10">
          <h2 className="font-bold text-5xl uppercase mb-6">Portfolio</h2>
          <div className="flex flex-row justify-between items-center mb-3">
            <div className="me-5 h-1 mt-1 w-40 bg-black"></div>
            <i className="fa-solid fa-star"></i>
            <div className="ms-5 mt-1 h-1 w-40 bg-black"></div>
          </div>
        </div>
      
      </div>
    </>
  );
} */
}
