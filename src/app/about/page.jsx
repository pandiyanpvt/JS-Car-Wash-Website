"use client";

import React from "react";
import { motion } from "framer-motion";
import "./AboutPage.css";

function AboutPage() {
  return (
    <div className="about-page" id="about">
      {/* Page Heading Section */}
      <motion.section 
        className="page-heading-section"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <div className="page-heading-overlay"></div>
        <motion.div 
          className="page-heading-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <h1 className="page-heading-title">About Us</h1>
        </motion.div>
      </motion.section>

      {/* About JS Car Wash Section */}
      <motion.section 
        className="about-js-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="container">
          <div className="about-js-content">
            {/* Left Side - Text Content */}
            <motion.div
              className="about-js-text-wrapper"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <motion.div 
                className="about-js-heading"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <p className="about-js-subtitle">JS CAR WASH</p>
                <h2 className="about-js-title">
                  About <span className="about-js-title-accent">JS Car Wash</span>
                </h2>
                <div className="about-js-lines">
                  <div className="about-js-line about-js-line-red"></div>
                  <div className="about-js-line about-js-line-red"></div>
                  <div className="about-js-line about-js-line-red"></div>
                </div>
              </motion.div>
              <motion.div 
                className="about-js-description"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <p>
                  JS Car Wash is Australia&apos;s premier professional hand wash and
                  detailing provider. For over 10 years, JS Car Wash has been a
                  family-owned, private company that thrives in an atmosphere of
                  determination and innovation. We take pride in offering
                  unparalleled service, ensuring that every customer leaves with
                  that new car feeling. JS Car Wash is dedicated to making car
                  cleaning an affordable and convenient experience.
                </p>
              </motion.div>
              {/* Contact Information */}
              <motion.div 
                className="about-js-contact"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <div className="about-js-contact-icon">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"
                      fill="currentColor"
                    />
                  </svg>
                </div>
                <div className="about-js-contact-info">
                  <p className="about-js-contact-label">Contact now</p>
                  <p className="about-js-contact-phone">02 5804 5720</p>
                </div>
              </motion.div>
            </motion.div>

            {/* Right Side - Image */}
            <motion.div
              className="about-js-images-wrapper"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              <motion.div 
                className="about-js-images-container"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <div className="about-js-image-single">
                  <img
                    src="/JS Car Wash Images/5659.png"
                    alt="JS Car Wash"
                    className="about-js-img"
                  />
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </motion.section>

      {/* Benefit of Service Section */}
      <motion.section 
        className="benefit-section"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.7, ease: "easeOut" }}
      >
        <div className="container">
          <div className="benefit-content">
            {/* Left Side - Image */}
            <motion.div
              className="benefit-image-wrapper"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.2 }}
            >
              <motion.div 
                className="benefit-image-container"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
              >
                <img
                  src="/JS Car Wash Images/Clean and Wipe Dashboard and Console.png"
                  alt="Car Interior Cleaning"
                  className="benefit-image"
                />
              </motion.div>
            </motion.div>

            {/* Right Side - Text Content with Heading */}
            <motion.div
              className="benefit-text-wrapper"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: 0.3 }}
            >
              {/* Heading Section */}
              <motion.div 
                className="benefit-heading"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <p className="benefit-subtitle">JS CAR WASH</p>
                <h2 className="benefit-title">
                  Benefit of <span className="benefit-title-accent">Service</span>
                </h2>
                <div className="benefit-lines">
                  <div className="benefit-line benefit-line-red"></div>
                  <div className="benefit-line benefit-line-red"></div>
                  <div className="benefit-line benefit-line-red"></div>
                </div>
              </motion.div>

              <motion.p 
                className="benefit-text"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.5 }}
              >
                <strong>JS Car Wash&apos;s</strong> dedication to excellence has
                drawn top talent from across the car wash industry. Our entire
                senior leadership team brings hands-on experience, having owned
                and operated car wash sites themselves. They are deeply
                committed to constantly refining the car wash process to enhance
                the customer experience.
              </motion.p>

              <motion.p 
                className="benefit-quote"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.6 }}
              >
                A passion for car detailing is at the heart of everything we do
              </motion.p>
            </motion.div>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

export default AboutPage;

