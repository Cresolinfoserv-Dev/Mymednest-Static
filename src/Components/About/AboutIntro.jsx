import React from "react";
import imgDoctor from "../../assets/together.jpg";
import { MdKeyboardDoubleArrowRight } from "react-icons/md";

const AboutIntro = () => (
  <div>
     <div id="about-us" className="relative"> 

  <section className="w-full  sm:px-6 py-10 flex flex-col lg:flex-row items-center justify-center gap-10 lg:gap-20 mx-auto px-5 container bg-white font-sans">
    <div className="text-justify w-full lg:w-1/2 px-2 sm:px-0">
      <h1 className="font-bold text-3xl sm:text-4xl md:text-[42px] leading-snug mb-3">
        About <span className="text-teal-600">Aishwarya</span> Medcrop
      </h1>

      <p className="text-sm sm:text-base leading-relaxed text-gray-600 mb-6">
        Established in 2025, Aishwarya Medcorp is a pioneering Private Limited
        company dedicated to revolutionizing healthcare accessibility. We bridge
        the gap between traditional medical services and modern convenience.
        <br />
        <br />
        Our mission is to provide affordable, high-quality healthcare services
        with passion and dedication. We believe that everyone deserves access to
        professional medical care in the comfort of their own home.
        <br />
        <br />
        From nursing and physiotherapy to doctor consultations and lab services,
        we're committed to delivering comprehensive healthcare solutions that
        prioritize your well-being and convenience.
      </p>
    </div>

    <div className="w-full lg:w-1/2">
      <div className="w-full aspect-[4/3] sm:aspect-[3/2] md:aspect-[16/9] overflow-hidden rounded-md shadow-md">
        <img
          src={imgDoctor}
          alt="Hall"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  </section>
      </div> 

  </div>
);

export default AboutIntro;
