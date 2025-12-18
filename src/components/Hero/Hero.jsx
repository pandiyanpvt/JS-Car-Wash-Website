"use client";
import React from "react";
import Image from "next/image";
import { FaPhone } from "react-icons/fa";
import yellowCab from "@/assets/yellow-cab.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-primary/10 via-white to-primary/5 dark:from-dark dark:via-dark dark:to-dark/90">
      <div className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="text-center md:text-left" data-aos="fade-right">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-gray-800 dark:text-white">
              Hello User
            </h1>
            <h2 className="text-4xl md:text-6xl font-bold mb-6 text-primary">
              Premium user
            </h2>
            <p className="text-xl text-gray-600 dark:text-gray-300 mb-8">
              Book Cab now
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-8">
              <a
                href="tel:+91987654321"
                className="flex items-center gap-2 text-xl text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
              >
                <FaPhone />
                <span>+91 9876 54321</span>
              </a>
              <a
                href="https://www.yourdomain.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xl text-gray-700 dark:text-gray-300 hover:text-primary transition-colors"
              >
                www.yourdomain.com
              </a>
            </div>
            <div className="text-center md:text-left">
              <p className="text-sm text-gray-500 dark:text-gray-400">
                Made with ❤ by Dilshad
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="flex justify-center" data-aos="fade-left">
            <div className="relative w-full max-w-md">
              <Image
                src={yellowCab}
                alt="Yellow Cab"
                width={600}
                height={400}
                className="object-contain"
                priority
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
