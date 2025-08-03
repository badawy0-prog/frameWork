import React from "react";
import { NavLink } from "react-router-dom";

// import { NavLink } from "react-router-dom";
// dont use NavLink for now  just use a simple anchor tag ====> متنساش تعمل ايديت

export default function Navbar() {
  return (
    <>
      <nav className="bg-slate-700 fixed  top-0 left-0 right-0 z-50 text-white p-9 ">
        <nav className="container mx-auto flex flex-col md:flex-row items-center md:justify-between px-14">
          <NavLink
            to="home"
            className="text-3xl uppercase font-bold md:mr-10 mb-4 md:mb-0 w-full md:w-auto text-left"
          >
            start framework
          </NavLink>

          <ul className="flex flex-col md:flex-row gap-4 md:gap-8 font-bold uppercase text-base w-full md:w-auto md:justify-start ">
            <li>
              <NavLink
                to="about"
                className={({ isActive }) =>
                  `hover:text-slate-300 transition px-4 py-2 rounded-full border-2 ${
                    isActive
                      ? "border-white  bg-[#1ABC9C]"
                      : "border-transparent"
                  }`
                }
              >
                About
              </NavLink>
            </li>
            <li>
              <NavLink
                to="portifolio"
                className={({ isActive }) =>
                  `hover:text-slate-300 transition px-4 py-2 rounded-full border-2 ${
                    isActive
                      ? "border-white bg-[#1ABC9C]"
                      : "border-transparent"
                  }`
                }
              >
                Portfolio
              </NavLink>
            </li>
            <li>
              <NavLink
                to="contacts"
                className={({ isActive }) =>
                  `hover:text-slate-300 transition px-4 py-2 rounded-full border-2 ${
                    isActive
                      ? "border-white  bg-[#1ABC9C]"
                      : "border-transparent"
                  }`
                }
              >
                Contact
              </NavLink>
            </li>
          </ul>
        </nav>
      </nav>
    </>
  );
}
