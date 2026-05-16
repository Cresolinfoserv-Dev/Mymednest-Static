import React from "react";
import { HashLink } from "react-router-hash-link";
import { TbMailOpened } from "react-icons/tb";
import {
  FaPhoneAlt,
  FaFacebookF,
  FaTwitter,
  FaLinkedinIn,
} from "react-icons/fa";
import { MdLocationOn } from "react-icons/md";
import Logo from "../../src/assets/logo.jpg";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const navLinks = [
    { label: "Home", to: "/#" },
    { label: "Services", to: "/#services" },
    { label: "Why Aish", to: "/#why-aish" },
    { label: "About Us", to: "/#about-us" },
    { label: "Download App", to: "/#download-app" },
    { label: "Contact Us", to: "/#contact-us" },
  ];

  return (
    <footer className="bg-[#151D2E] text-white font-sans mt-24">
      <div className="max-w-7xl mx-auto px-6 md:px-10 py-12 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
        {/* Company Info */}
        <div>
          <div className="flex items-center gap-3 mb-4">
            <img
              className="w-25 h-12 object-cover rounded-md"
              src={Logo}
              alt="Logo"
            />
            <div>
              <h1 className="text-xl font-bold text-white">Aish Health</h1>
              <p className="text-sm text-gray-400">
                Affordable Health Services With Passion
              </p>
            </div>
          </div>

          <p className="text-sm text-gray-400 mb-6 leading-relaxed">
            Leading pharmaceutical company committed to providing quality
            healthcare solutions worldwide.
          </p>

          <div className="flex gap-4 text-gray-400 text-lg">
            <a href="#">
              <FaFacebookF className="hover:text-white transition" />
            </a>
            <a href="#">
              <FaTwitter className="hover:text-white transition" />
            </a>
            <a href="#">
              <FaLinkedinIn className="hover:text-white transition" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-blue-300">
            Quick Links
          </h3>
          {navLinks.map((item) => (
            <HashLink
              key={item.label}
              smooth
              to={item.to}
              className="block text-sm text-gray-400 hover:text-white py-1 transition-colors"
            >
              {item.label}
            </HashLink>
          ))}
        </div>

        {/* Legal Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-blue-300">Legal</h3>
          <a
            href="/privacy-policy"
            className="block text-sm text-gray-400 hover:text-white py-1"
          >
            Privacy Policy
          </a>
          <a
            href="/terms-conditions"
            className="block text-sm text-gray-400 hover:text-white py-1"
          >
            Terms & Conditions
          </a>
        </div>

        {/* Contact Info */}
        <div>
          <h3 className="text-lg font-semibold mb-4 text-blue-300">
            Contact Info
          </h3>

          <div className="flex items-start gap-3 mb-3 text-sm text-gray-400 hover:text-white">
            <FaPhoneAlt className="mt-1" />
            <a href="tel:+918790663348">+91 8790663348</a>
          </div>

          <div className="flex items-start gap-3 mb-3 text-sm text-gray-400 hover:text-white">
            <TbMailOpened className="mt-1" />
            <a href="mailto:aishwaryamedcorp@gmail.com">
              aishwaryamedcorp@gmail.com
            </a>
          </div>

          <div className="flex items-start gap-3 text-sm text-gray-400 hover:text-white leading-6">
            <MdLocationOn className="mt-1" />
            <span>
              Building No./Flat No.: 8-2-120/120/A/11/B2, AS Enclave,
              <br />
              Nandi Nagar, Road No 14, Banjara Hills,
              <br />
              Hyderabad, 500034
            </span>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-700 text-center py-6 px-4 text-sm text-gray-500">
        &copy; {currentYear} Aish Health Medcrop Pharmaceuticals Pvt Ltd. All
        rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
