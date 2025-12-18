"use client";
import React from "react";
import Image from "next/image";
import yellowCab from "@/assets/yellow-cab.png";

const BestCabs = () => {
  return (
    <section className="py-20 bg-white dark:bg-dark">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Image */}
          <div className="flex justify-center" data-aos="fade-right">
            <div className="relative w-full max-w-md">
              <Image
                src={yellowCab}
                alt="Yellow Cab"
                width={500}
                height={400}
                className="object-contain"
              />
            </div>
          </div>

          {/* Right Content */}
          <div className="text-center md:text-left" data-aos="fade-left">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">
              Best In City
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
              TRUSTED CAB SERVIES IN NEW YORK
            </h2>
            <p className="text-lg text-gray-600 dark:text-gray-300 mb-6 leading-relaxed">
              Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, magnam! Tenetur odio quo et maxime? Lorem, ipsum dolor sit amet consectetur adipisicing elit. Aspernatur, magnam! Tenetur odio quo et maxime?
            </p>
            <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary/90 transition-colors text-lg">
              Book Now
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BestCabs;
