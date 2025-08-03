import React from "react";

export default function About() {
  return (
    <>
      <div className="home w-full h-screen flex justify-center items-center bg-[#1ABC9C] ">
        <div className="flex flex-col justify-center items-center text-white">
          <h2 className="font-bold text-5xl uppercase mb-6  ">
            About component{" "}
          </h2>
          <div class="flex flex-row justify-between align-middle mb-3 ">
            <div class="me-5 h-1 mt-1 w-40 bg-white"></div>
            <i class="fa-solid fa-star"></i>
            <div class="ms-5 mt-1  h-1 w-40 bg-white"></div>
          </div>
          <div className="flex flex-row justify-center items-center w-6xl">
            <div className="p-5">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
             <div className="p-5">
              <p>
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
