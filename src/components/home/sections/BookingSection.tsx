"use client";

import Link from "next/link";
import { useState } from "react";
import mockData from "@/data/mock-data.json";

export default function BookingSection() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // এখানে আপনার ব্যাকএন্ড এন্ডপয়েন্ট (API route) যুক্ত করতে পারেন
    setSubmitted(true);
  };

  return (
    <section className="book-appointment-section-9 section-padding pt-0 fix relative">
      {/* Background Decorations */}
      <div className="absolute top-10 right-10 opacity-20 hidden lg:block">
        <img src="/assets/img/home-9/book-shape-2.png" alt="" className="w-32" />
      </div>
      <div className="absolute bottom-10 left-10 opacity-20 hidden lg:block">
        <img src="/assets/img/home-9/book-shape-3.png" alt="" className="w-24" />
      </div>

      <div className="container mx-auto px-4 lg:px-8 relative z-10">
        <div className="bg-white rounded-[40px] shadow-2xl overflow-hidden flex flex-col lg:flex-row">

          {/* Left Side: Contact Info */}
          <div className="w-full lg:w-1/3 relative bg-[#1a1a1a] min-h-[300px] lg:min-h-0 flex flex-col justify-end p-10 lg:p-12">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0">
              <img
                src="/booking-img.webp"
                alt="Restaurant Interior"
                className="w-full h-full object-cover opacity-40"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />
            </div>

            <div className="relative z-10 text-white">
              <div className="w-14 h-14 bg-white/10 backdrop-blur-md rounded-full flex items-center justify-center mb-6 border border-white/20">
                <i className="fa-regular fa-clock text-2xl text-[#E64103]" />
              </div>
              <h2 className="font-bold mb-10 text-white">Service Hours</h2>

              <ul className="space-y-4 mb-8 mt-5">
                <li className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-sm text-gray-300">Sat - Thu</span>
                  <span className="font-semibold">09:30 AM - 08:30 PM</span>
                </li>
                <li className="flex justify-between items-center border-b border-white/10 pb-3">
                  <span className="text-sm text-gray-300">Friday</span>
                  <span className="font-semibold">02:30 PM - 07:00 PM</span>
                </li>
              </ul>

              <Link
                href="/contact"
                className="inline-flex items-center gap-2 !bg-[#E64103] !text-white px-6 py-3 rounded-full font-semibold hover:!bg-[#c93802] transition-colors"
              >
                Get Directions
                <i className="fa-regular fa-arrow-up-right" />
              </Link>
            </div>
          </div>

          {/* Right Side: Booking Form */}
          <div className="w-full lg:w-2/3 p-8 lg:p-12 bg-white">
            <div className="mb-8">
              <span className="text-[#E64103] font-bold tracking-widest uppercase text-sm mb-2 block">
                Book An Appointment
              </span>
              <h2 className="text-3xl lg:text-4xl font-bold text-gray-900">
                Reserve Your Table
              </h2>
            </div>

            {submitted ? (
              <div className="bg-green-50 border border-green-200 text-green-700 px-6 py-8 rounded-2xl text-center flex flex-col items-center justify-center h-[300px]">
                <i className="fa-regular fa-circle-check text-5xl mb-4 text-green-500" />
                <h3 className="text-xl font-bold mb-2">Booking Received!</h3>
                <p>We will contact you shortly to confirm your reservation.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name */}
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      placeholder="Enter Your Name..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#E64103] focus:ring-1 focus:ring-[#E64103] transition-all"
                    />
                  </div>

                  {/* Phone */}
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      required
                      placeholder="Enter Your Number..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#E64103] focus:ring-1 focus:ring-[#E64103] transition-all"
                    />
                  </div>

                  {/* Service Type */}
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold text-gray-700 mb-2">Service Type</label>
                    <select
                      id="service"
                      name="service"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#E64103] focus:ring-1 focus:ring-[#E64103] transition-all appearance-none"
                    >
                      <option value="dine-in">Dine In</option>
                      <option value="takeaway">Takeaway</option>
                      <option value="catering">Catering</option>
                    </select>
                  </div>

                  {/* Food Category */}
                  <div>
                    <label htmlFor="category" className="block text-sm font-semibold text-gray-700 mb-2">Food Category</label>
                    <select
                      id="category"
                      name="category"
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#E64103] focus:ring-1 focus:ring-[#E64103] transition-all appearance-none"
                    >
                      <option value="biryani">Biryani & Rice</option>
                      <option value="curry">Curry & Rezala</option>
                      <option value="tandoori">Kebab & Tandoori</option>
                      <option value="desserts">Desserts & Drinks</option>
                    </select>
                  </div>

                  {/* Date */}
                  <div>
                    <label htmlFor="date" className="block text-sm font-semibold text-gray-700 mb-2">Preferred Date</label>
                    <input
                      type="date"
                      id="date"
                      name="date"
                      required
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#E64103] focus:ring-1 focus:ring-[#E64103] transition-all"
                    />
                  </div>

                  {/* Address */}
                  <div>
                    <label htmlFor="address" className="block text-sm font-semibold text-gray-700 mb-2">Address / Special Request</label>
                    <input
                      type="text"
                      id="address"
                      name="address"
                      placeholder="Enter your address..."
                      className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl outline-none focus:border-[#E64103] focus:ring-1 focus:ring-[#E64103] transition-all"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="border p-2 px-8 rounded-full bg-[#E64103] text-orange font-bold hover:bg-[#c93802] transition-colors"
                >
                  Book Now
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}