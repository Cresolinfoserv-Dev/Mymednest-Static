import React from "react";
import {
  FiClock,
  FiMessageSquare,
  FiCalendar,
  FiMapPin,
  FiPhone,
} from "react-icons/fi";
import { LuTestTube } from "react-icons/lu";

const serviceCards = [
  {
    icon: <FiClock className="text-teal-700 group-hover:text-white text-3xl" />,
    bg: "bg-teal-100",
    title: "Flexible Booking Sessions",
    desc: "Book sessions and specify the exact number of hours you need for Nursing, Physiotherapy, and Elderly Care services.",
  },
  {
    icon: (
      <FiMessageSquare className="text-orange-500 group-hover:text-white text-3xl" />
    ),
    bg: "bg-orange-100",
    title: "In-App Chat & Call",
    desc: "Direct communication with your service providers through secure chat and voice calls within our application.",
  },
  {
    icon: (
      <FiCalendar className="text-green-700 group-hover:text-white text-3xl" />
    ),
    bg: "bg-green-100",
    title: "In-Person Doctor Consultation",
    desc: "Book face-to-face consultations with qualified doctors who will visit your home for comprehensive medical care.",
  },
  {
    icon: (
      <FiMapPin className="text-teal-700 group-hover:text-white text-3xl" />
    ),
    bg: "bg-teal-100",
    title: "Lab Selection & Booking",
    desc: "Choose from nearby laboratories and book appointments for various tests with convenient scheduling options.",
  },
  {
    icon: (
      <LuTestTube className="text-orange-500 group-hover:text-white text-3xl" />
    ),
    bg: "bg-orange-100",
    title: "Radiology Test Booking",
    desc: "Access specialized radiology services and diagnostic imaging with professional consultation and quick results.",
  },
  {
    icon: (
      <FiPhone className="text-green-700 group-hover:text-white text-3xl" />
    ),
    bg: "bg-green-100",
    title: "24/7 Support",
    desc: "Round-the-clock customer support to assist you with any healthcare needs or service-related queries.",
  },
];

const AishHero = () => {
  return (
    <div>
      <div id="why-aish" className="relative">
      <section className="  px-1 font-sans  md:my-24 my-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800">
            What Makes Us Unique
          </h2>
          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            We provide flexible and accessible healthcare solutions tailored to
            your needs.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 xl:gap-6 mx-auto px-5 container">
          {serviceCards.map((item, index) => (
            <div
              key={index}
              className="group bg-white border border-gray-200 rounded-xl p-6 text-center shadow-sm hover:shadow-md transition flex flex-col h-full"
            >
              <div
                className={`w-16 h-16 mx-auto flex items-center justify-center rounded-full ${item.bg} mb-4 group-hover:bg-green-900 transition`}
              >
                <div className="group-hover:text-white transition">
                  {item.icon}
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-800 group-hover:text-green-900 transition">
                {item.title}
              </h3>
              <p className="text-gray-500 mt-2 text-sm leading-relaxed group-hover:text-gray-700 transition">
                {item.desc}
              </p>
            </div>
          ))}
        </div>
      </section>
      </div>
    </div>
  );
};

export default AishHero;
