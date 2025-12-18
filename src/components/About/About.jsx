"use client";
import React from "react";
import { FaArrowRight } from "react-icons/fa";

const About = () => {
  const cabTypes = [
    {
      title: "Economy Class",
      description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Doloremque, magni.",
      price: "$10/km",
    },
    {
      title: "Standard Class",
      description: "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet",
      price: "$10/km",
    },
    {
      title: "Business Class",
      description: "Lorem ipsum dolor sit amet ipsum dolor sit ametipsum dolor sit amet ipsum dolor sit amet",
      price: "$10/km",
    },
  ];

  return (
    <section className="py-20 bg-white dark:bg-dark">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12" data-aos="fade-up">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 text-gray-800 dark:text-white">
            Choose Best Cab
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {cabTypes.map((cab, index) => (
            <div
              key={index}
              className="bg-gray-50 dark:bg-gray-800 p-8 rounded-lg shadow-lg hover:shadow-xl transition-shadow"
              data-aos="fade-up"
              data-aos-delay={index * 100}
            >
              <h3 className="text-2xl font-bold mb-4 text-gray-800 dark:text-white">
                {cab.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 mb-6">
                {cab.description}
              </p>
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-primary">{cab.price}</span>
                <button className="flex items-center gap-2 text-primary hover:text-primary/80 transition-colors font-semibold">
                  Read More
                  <FaArrowRight />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default About;
