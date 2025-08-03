import React from "react";

export default function Footer() {
  return (
    <>
    <div className="bg-slate-700 text-white  grid grid-cols-1 lg:grid-cols-3  gap-4 p-14">
      <div className="flex flex-col justify-center items-center  ">
        <h3 className="text-3xl uppercase font-semibold mb-5">LOCATION</h3>
        <p className="mb-5">2215 John Daniel Drive</p>
        <p className="">Clark, MO 65243</p>
      </div>

      <div className="flex flex-col justify-center items-center ">
        <h3 className="text-3xl uppercase font-semibold mb-7 ">
          AROUND THE WEB
        </h3>
        <div className="flex gap-4">
          <div className="inner outline w-10 p-4 h-10 flex justify-center items-center rounded-full">
            <i className="fab fa-facebook-f text-l  "></i>
          </div>
          <div className="inner outline w-10 p-4 h-10 flex justify-center items-center rounded-full ">
            <i className="fab fa-twitter text-l"></i>
          </div>
          <div className="inner outline w-10 p-4 h-10 flex justify-center items-center rounded-full ">
            <i className="fab fa-linkedin-in text-l"></i>
          </div>
          <div className="inner outline w-10 p-4 h-10 flex justify-center items-center rounded-full">
            <i class="fa-solid fa-globe text-l"></i>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center items-center*">
        <h3 className="text-3xl uppercase font-semibold mb-5 text-center">
          ABOUT FREELANCER
        </h3>
        <p className="text-center ">
          Freelance is a free to use, licensed Bootstrap theme created by Route
        </p>
      </div>
    </div>
    <div className="bg-slate-800 text-white p-6">
        <p className="text-center">Copyright © Your Website 2021</p>
    </div>
    </>
    
  );
}
