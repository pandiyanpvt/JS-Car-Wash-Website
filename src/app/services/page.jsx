"use client";

import React from "react";
import { motion } from "framer-motion";
import "./ServicePage.css";

function ServicesPage() {
  return (
    <div className="service-page" id="services">
      {/* Page Heading Section */}
      <section className="page-heading-section">
        <div className="page-heading-overlay"></div>
        <div className="page-heading-content">
          <h1 className="page-heading-title">Services</h1>
        </div>
      </section>

      {/* Full-Service Detailing Section */}
      <section className="detailing-section">
        <div className="container">
          <div className="detailing-content">
            {/* Left Side - Image */}
            <motion.div
              className="detailing-image-wrapper"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="detailing-image-container">
                <img
                  src="/JS Car Wash Images/banner-2-1.jpg"
                  alt="Car Detailing"
                  className="detailing-image"
                />
                <div className="chevron-arrows">
                  <div className="chevron-arrow"></div>
                  <div className="chevron-arrow"></div>
                  <div className="chevron-arrow"></div>
                </div>
              </div>
            </motion.div>

            {/* Right Side - Text Content */}
            <motion.div
              className="detailing-text-wrapper"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <div className="detailing-icon-wrapper">
                <img
                  src="/JS Car Wash Images/Icon-title-lager.svg"
                  alt="Icon"
                  className="detailing-icon"
                />
              </div>
              <h2 className="detailing-title">Full-Service Detailing for Cars</h2>
              <p className="detailing-description">
                Our flat-belt, drive-on conveyors are gentle on all finishes and
                safe for exotics, dual tires &amp; lowered vehicles. Our
                dedicated crew ensures your car is clean, dry, and shiny. Choose
                full service or DIY with free vacuums, compressed air, and
                towels. Make your vehicle admired by everyone on the road.
              </p>
              <p className="detailing-secondary">
                Need a Car Detailing? We also offer JS Mini detailing at Dubbo.
              </p>
              <div className="detailing-button-group">
                <a href="/contact" className="detailing-button-primary">
                  CONTACT US
                </a>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="wireframe-car"></div>
      </section>
    </div>
  );
}

export default ServicesPage;


