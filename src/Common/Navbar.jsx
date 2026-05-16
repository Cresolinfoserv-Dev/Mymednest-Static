import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { HashLink } from "react-router-hash-link";
import { HiOutlineMenu, HiOutlineX } from "react-icons/hi";
import Logo from "../assets/logo.jpg";
import { handleScroll, isActive } from "./scrollUtils";

const Navbar = () => {
  const location = useLocation();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const data = {
    Home: "/#",
    Services: "/#services",
    "Why Aish": "/#why-aish",
    "About Us": "/#about-us",
    "Download App": "/#download-app",
    "Contact Us": "/#contact-us",
  };

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) setIsMenuOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header className="w-full sticky top-0 z-50 bg-white shadow-md px-6 py-4">
      <div className="flex items-center justify-between max-w-7xl mx-auto">
        <div className="flex items-center space-x-2">
          <HashLink
            to="/#"
            smooth
            className={`hover:text-red transition ${isActive(
              location.hash,
              "/#",
            )}`}
            onClick={() => handleScroll("/#", setIsMenuOpen)}
          >
            <img
              src={Logo}
              alt="Aish Health Logo"
              className="h-11 cursor-pointer"
            />
          </HashLink>
        </div>

        <nav className="hidden md:flex items-center space-x-8 text-base font-medium text-gray-800">
          {Object.entries(data).map(([name, hash]) => (
            <HashLink
              key={hash}
              to={hash}
              smooth
              className={`hover:text-red transition ${isActive(
                location.hash,
                hash,
              )}`}
              onClick={() => handleScroll(hash, setIsMenuOpen)}
            >
              {name}
            </HashLink>
          ))}
        </nav>

        <div className="md:hidden">
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="text-gray-800 text-2xl focus:outline-none"
          >
            {isMenuOpen ? <HiOutlineX /> : <HiOutlineMenu />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <div
          className={`fixed inset-0 bg-opacity-50 z-50 text-black transition-transform transform ${
            isMenuOpen ? "-translate-y-0" : "-translate-y-full duration-1000"
          } md:hidden`}
          onClick={() => setIsMenuOpen(false)}
        >
          <div
            className="absolute right-0 top-20 w-full bg-white   text-left p-5 transition-transform transform shadow-lg duration-700"
            onClick={(e) => e.stopPropagation()}
          >
            <nav className="space-y-5 text-[16px] flex flex-col items-start ">
              {Object.entries(data).map(([name, hash]) => (
                <HashLink
                  key={hash}
                  to={hash}
                  smooth
                  className={`hover:text-red transition ${isActive(
                    location.hash,
                    hash,
                  )}`}
                  onClick={() => handleScroll(hash, setIsMenuOpen)}
                >
                  {name}
                </HashLink>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
