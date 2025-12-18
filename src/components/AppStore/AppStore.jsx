"use client";
import React from "react";
import Image from "next/image";
import { FaDownload } from "react-icons/fa";
import appStore from "@/assets/website/app_store.png";
import playStore from "@/assets/website/play_store.png";

const AppStore = () => {
  const features = [
    "Fast Booking",
    "Fast Booking",
    "Fast Booking",
    "Fast Booking",
  ];

  return (
    <>
      {/* We do Best Section */}
      <section className="py-20 bg-gray-50 dark:bg-gray-900">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12" data-aos="fade-up">
            <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">
              We do Best
            </h3>
            <h2 className="text-4xl md:text-5xl font-bold mb-12 text-primary">
              Than You wish
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md text-center"
                data-aos="fade-up"
                data-aos-delay={index * 100}
              >
                <h4 className="text-xl font-bold mb-2 text-gray-800 dark:text-white">
                  {feature}
                </h4>
                <p className="text-gray-600 dark:text-gray-300">
                  lorem ipsum dolor sit amet consectetur adipisicing elit.
                </p>
              </div>
            ))}
          </div>

          {/* Download Section */}
          <div className="bg-primary/10 dark:bg-primary/20 rounded-2xl p-12 text-center" data-aos="fade-up">
            <div className="mb-8">
              <FaDownload className="mx-auto text-5xl text-primary mb-4" />
              <h3 className="text-3xl md:text-4xl font-bold mb-4 text-gray-800 dark:text-white">
                Best Cab Service
              </h3>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 text-primary">
                Download the Cab voucher app free! Get Exciting New Offers
              </h2>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8 max-w-2xl mx-auto">
                Lorem ipsum dolor sit amet consectetur adipisicing elit. Blanditiis ad animi consequuntur aperiam unde!
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="#"
                className="inline-block hover:opacity-80 transition-opacity"
              >
                <Image
                  src={appStore}
                  alt="App Store"
                  width={180}
                  height={60}
                  className="object-contain"
                />
              </a>
              <a
                href="#"
                className="inline-block hover:opacity-80 transition-opacity"
              >
                <Image
                  src={playStore}
                  alt="Play Store"
                  width={180}
                  height={60}
                  className="object-contain"
                />
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default AppStore;
