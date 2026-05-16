import React from "react";
import Slider from "react-slick";
import { FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import image1 from "../../assets/home/banner1.jpg";
import image2 from "../../assets/home/banner2.jpg";
import image3 from "../../assets/home/banner3.jpg";

const PrevArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10"
  >
    <FaChevronLeft size={20} />
  </button>
);

const NextArrow = ({ onClick }) => (
  <button
    onClick={onClick}
    className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full z-10"
  >
    <FaChevronRight size={20} />
  </button>
);

const HeroSection = () => {
  const settings = {
    dots: false,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    arrows: true,
    prevArrow: <PrevArrow />,
    nextArrow: <NextArrow />,
  };

  const data = [
    {
      id: 1,
      image: image1,
      text: "Expert care from trusted professionals",
    },

    {
      id: 2,
      image: image2,
      text: "Skilled in safe and gentle blood collection",
    },

    {
      id: 3,
      image: image3,
      text: "Compassionate care around the clock",
    },
  ];

  return (
    <div id="#home" className="relative">
    <div className="w-full relative ">

      <Slider {...settings}>
        {data.map((item, index) => (
          <div key={item.id} className="relative w-full">
            <img
              src={item.image}
              alt={`Slide ${index + 1}`}
              className="w-full md:h-[75vh] h-[45vh] object-cover"
            />
            <div className="absolute inset-0 bg-black/30 flex items-center justify-center">
              <h2 className="text-white text-xl md:text-5xl font-bold text-center drop-shadow-lg">
                {item.text}
              </h2>
            </div>
          </div>
        ))}
      </Slider>
      </div>
     </div>
  );
};

export default HeroSection;
