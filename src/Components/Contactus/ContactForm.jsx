import React, { useState } from "react";
import axios from "axios";
import { useForm } from "react-hook-form";
import Contactimg from "../../assets/Contact.jpg";
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt } from "react-icons/fa";

const ContactForm = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const [loading, setLoading] = useState(false);

  const services = [
    "Nursing ",
    "Physiotherapy",
    "Elderly Care",
    "Doctor Consultation",
    "Lab Test Booking",
    "Pharmacy & Healthcare Products",
  ];

  const onSubmit = async (data) => {
    try {
      setLoading(true);
      const res = await axios.post(
        "https://hroverseas-backend-i8f0.onrender.com/contact-form",
        data,
      );
      if (res.status === 200) {
        alert("Form Submitted Successfully");
        reset();
      }
    } catch (error) {
      alert("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div id="contact-us" className="relative">
        <div className="bg-[#f9fafb]  px-4 sm:px-6 lg:px-4 mb-10 md:py-24 py-12">
          <div className="text-center mb-8">
            <h1 className="text-4xl md:text-5xl font-extrabold ">
              Get in <span className="text-teal-600">Touch</span>
            </h1>
            <p className="mt-4 text-lg text-gray-500 max-w-2xl mx-auto">
              Have questions about our services? Need assistance with booking?
              Our dedicated support team is here to help you.
            </p>
          </div>

          <div className="mt-0 flex flex-col lg:flex-row gap-10 max-w-6xl mx-auto items-start">
            <section className="w-full lg:w-1/2 bg-white p-6 rounded-xl shadow-md">
              <h2 className="text-3xl font-bold mb-6">Send us a Message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="text-left">
                  <label className="block font-medium mb-1">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register("name", {
                      required: "Name is required",
                      pattern: {
                        value: /^[a-zA-Z ]+$/,
                        message: "Only letters and spaces allowed",
                      },
                    })}
                    placeholder="Your full name"
                    className="w-full px-4 py-2 border rounded focus:outline-none"
                  />
                  {errors.name && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.name.message}
                    </p>
                  )}
                </div>

                <div className="text-left">
                  <label className="block font-medium mb-1">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    {...register("mobileNumber", {
                      required: "Mobile Number is required",
                      pattern: {
                        value: /^[0-9]{10,15}$/,
                        message: "Enter a valid phone number",
                      },
                    })}
                    placeholder="+91 98765 43210"
                    className="w-full px-4 py-2 border rounded focus:outline-none"
                  />
                  {errors.mobileNumber && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.mobileNumber.message}
                    </p>
                  )}
                </div>

                <div className="text-left">
                  <label className="block font-medium mb-1">
                    Service <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register("service", {
                      required: "Please select a service",
                    })}
                    className="w-full px-4 py-2 border rounded bg-white focus:outline-none"
                  >
                    <option value="">Select a service</option>
                    {services.map((service, idx) => (
                      <option key={idx} value={service}>
                        {service}
                      </option>
                    ))}
                  </select>
                  {errors.service && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.service.message}
                    </p>
                  )}
                </div>

                <div className="text-left">
                  <label className="block font-medium mb-1">Description</label>
                  <textarea
                    {...register("description")}
                    rows={4}
                    placeholder="Tell us how we can help you..."
                    className="w-full px-4 py-2 border rounded focus:outline-none"
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full px-4 py-2 border rounded text-white bg-teal-600 hover:bg-teal-700"
                  >
                    {loading ? "Sending..." : "Send message"}
                  </button>
                </div>
              </form>
            </section>

            <div className="w-full lg:w-1/2 space-y-10">
              <div className="w-full aspect-[4/3] sm:aspect-[3/2] md:aspect-[16/9] overflow-hidden rounded-md shadow-md">
                <img
                  src={Contactimg}
                  alt="Doctor Consulting"
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-teal-100 text-teal-600">
                      <FaPhoneAlt />
                    </div>
                    <div>
                      <p className="font-semibold">Phone</p>
                      <p className="text-gray-600">+91 8790663348</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-teal-100 text-teal-600">
                      <FaEnvelope />
                    </div>
                    <div>
                      <p className="font-semibold">Email</p>
                      <p className="text-gray-600">
                        aishwaryamedcorp@gmail.com
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="p-3 rounded-full bg-teal-100 text-teal-600">
                      <FaMapMarkerAlt />
                    </div>
                    <div>
                      <p className="font-semibold">Address</p>
                      <p className="text-gray-600">
                        Building No./Flat No.: 8-2-120/120/A/11/B2, AS Enclave,
                        Nandi Nagar, Road No 14, Banjara Hills, Hyderabad,
                        500034
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactForm;
