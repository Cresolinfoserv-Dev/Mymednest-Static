import React from "react";
import nursingImg from "../../assets/care-man.jpg";
import physioImg from "../../assets/globe.jpg";
import elderlyImg from "../../assets/young.jpg";
import doctorImg from "../../assets/medical.jpg";
import labImg from "../../assets/laborator.jpg";
import pharmacyImg from "../../assets/pharmacy.jpg";

const ServicesHero = () => {
  return (
      <div ClassName="relative">

    <div id="services"  className="text-center    md:my-24 my-12 ">

      <h1 className="text-4xl md:text-5xl font-extrabold ">
        Our <span className="text-teal-600">Healthcare</span> Services
      </h1>
      <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
        Comprehensive medical services delivered with professionalism and care.
        Each service is designed to meet your specific health needs with
        convenience and quality.
      </p>

      <section className="text-gray-600 body-font">
        <div className="container px-5 py-18 mx-auto">
          <div className="flex flex-wrap -m-2">
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src={nursingImg}
                  alt="blog"
                />
                <div className="p-6">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Nursing
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Professional nursing specialists provide comprehensive care
                    at your home. Choose from various categories, select
                    sessions and hours, upload prescriptions, and get
                    personalized care from qualified nurses.
                  </p>
                  <div className="flex items-center flex-wrap "></div>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src={physioImg}
                  alt="blog"
                />
                <div className="p-6">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Physiotherapy
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Expert physiotherapy services with rehabilitation
                    specialists. Book sessions based on your needs, select
                    treatment duration, and receive professional therapy at your
                    location for faster recovery.
                  </p>
                  <div className="flex items-center flex-wrap "></div>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src={elderlyImg}
                  alt="blog"
                />
                <div className="p-6">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Elderly Care
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Compassionate elderly care services with trained caregivers.
                    Customizable care plans, flexible scheduling, and
                    specialized attention for senior citizens in the comfort of
                    their homes.
                  </p>
                  <div className="flex items-center flex-wrap "></div>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src={doctorImg}
                  alt="blog"
                />
                <div className="p-6">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Doctor Consultation
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Connect with qualified doctors for general and specialized
                    consultations. Choose between virtual consultations or
                    in-person home visits. Access cardiology, neurology, and
                    other specializations.
                  </p>
                  <div className="flex items-center flex-wrap "></div>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src={labImg}
                  alt="blog"
                />
                <div className="p-6">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Lab Test Booking
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Comprehensive lab testing services including individual
                    tests, package deals with doctor consultations, and
                    radiology tests. Find nearby labs and book direct
                    consultations with results.
                  </p>
                  <div className="flex items-center flex-wrap "></div>
                </div>
              </div>
            </div>
            <div className="p-4 md:w-1/3">
              <div className="h-full border-2 border-gray-200 border-opacity-60 rounded-lg overflow-hidden">
                <img
                  className="lg:h-48 md:h-36 w-full object-cover object-center"
                  src={pharmacyImg}
                  alt="blog"
                />
                <div className="p-6">
                  <h1 className="title-font text-lg font-medium text-gray-900 mb-3">
                    Pharmacy & Health Products
                  </h1>
                  <p className="leading-relaxed mb-3">
                    Complete pharmacy solutions and healthcare product rentals.
                    Order medicines, medical supplies, and rent healthcare
                    equipment with convenient home delivery and professional
                    support.
                  </p>
                  <div className="flex items-center flex-wrap "></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
      </div>
    </div>
  );
};

export default ServicesHero;
