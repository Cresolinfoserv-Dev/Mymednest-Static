import React from "react";
import download from "../../assets/iphone16.png";
import Playstore from "../../assets/playstore.jpg";
import Googleplay from "../../assets/googleplay.jpg";

import { FiSmartphone, FiShield, FiStar } from "react-icons/fi";

const features = [
  {
    label: "Easy to use interface",
    icon: <FiSmartphone size={24} className="text-green-600" />,
  },
  {
    label: "Secure & private",
    icon: <FiShield size={24} className="text-green-600" />,
  },
  {
    label: "Highly rated",
    icon: <FiStar size={24} className="text-green-600" />,
  },
];

const Download = () => (
  <div>
<div id="download-app" className="relative">
  <section className="w-full sm:px-6 md:py-24 py-12 bg-white font-sans flex flex-col lg:flex-row items-center justify-between gap-12 mx-auto px-5 container">

    <div className="w-full lg:w-1/2 flex justify-center">
      <img
        src={download}
        alt="Download App"
        className="w-[80%] max-w-md md:max-w-lg lg:max-w-[500px] h-auto object-contain"
      />
    </div>

    <div className="w-full lg:w-1/2 px-2 sm:px-0">
      <h1 className="font-bold text-3xl sm:text-4xl md:text-[42px] leading-snug mb-4 text-center lg:text-left">
        Download <span className="text-orange-500">Aish</span> Health App
      </h1>

      <p className="text-sm sm:text-base leading-relaxed text-gray-700 mb-6 text-center lg:text-left">
        Get instant access to all our healthcare services with the Aish Health
        mobile application. Available on both Android and iOS platforms for your
        convenience.
      </p>

      <div className="flex flex-col gap-4 mb-6">
        {features.map((feature, index) => (
          <div key={index} className="flex items-center gap-4">
            <div className="w-10 h-10 flex items-center justify-center bg-green-100 rounded-full">
              {feature.icon}
            </div>
            <span className="text-base font-medium text-gray-800">
              {feature.label}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mt-6 justify-center lg:justify-start">
        <img
          src={Playstore}
          alt="App Store"
          className="h-14 w-40 object-contain"
        />
        <img
          src={Googleplay}
          alt="Google Play"
          className="h-14 w-40 object-contain"
        />
      </div>
      </div>
    
  </section>
    </div>

    </div>

);

export default Download;
