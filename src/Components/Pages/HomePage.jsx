import React, { useEffect } from "react";
import HeroSection from "../Home/Herosection";
import ServicesHero from "../Services/ServicesHero";
import AishHero from "../WhyAish/AishHero";
import AboutIntro from "../About/AboutIntro";
import Download from "../DownloadApp/Download";
import ContactForm from "../Contactus/ContactForm";

const HomePage = () => {
  useEffect(() => {
    const scrollToId = sessionStorage.getItem("scrollToId");
    if (scrollToId) {
      const tryScroll = () => {
        const section = document.getElementById(scrollToId);
        if (section) {
          section.scrollIntoView({ behavior: "smooth", block: "start" });
          sessionStorage.removeItem("scrollToId");
          return true;
        }
        return false;
      };

      const maxAttempts = 30;
      let attempts = 0;

      const interval = setInterval(() => {
        if (tryScroll() || attempts >= maxAttempts) {
          clearInterval(interval);
        }
        attempts++;
      }, 100);
    }
  }, []);

  return (
    <div>
      <HeroSection />
      <ServicesHero />
      <AishHero />
      <AboutIntro />
      <Download />
      <ContactForm />
    </div>
  );
};

export default HomePage;
