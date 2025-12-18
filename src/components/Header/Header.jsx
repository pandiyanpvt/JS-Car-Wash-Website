"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { FaPhone, FaEnvelope, FaArrowRight, FaChevronDown, FaPlay, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import "./Header.css";

const Header = () => {
  return (
    <header className="home-header-section">
      {/* Left Sidebar */}
      <div className="home-header-left-sidebar">
        <div className="home-header-sidebar-text">DISCOVER MODELS</div>
        <FaChevronDown className="home-header-sidebar-chevron" />
      </div>

      {/* Main Content Area */}
      <div className="home-header-main-content">
        <div className="home-header-logo-section">
          <Image
            src="/JS Car Wash Images/cropped-fghfthgf.png"
            alt="JS Car Wash Logo"
            width={120}
            height={120}
            className="home-header-logo"
            priority
          />
        </div>
        <div className="home-header-company-name">
          <h1 className="home-header-js">JS</h1>
          <h2 className="home-header-tagline">CAR WASH & DETAILING</h2>
        </div>
        <div className="home-header-car-container">
          <Image
            src="/JS Car Wash Images/corvette-v100-1024x545-1.jpg"
            alt="Red Sports Car"
            width={800}
            height={500}
            className="home-header-car-image"
            priority
          />
        </div>
        <Link href="/booking" className="home-header-book-btn">
          BOOK NOW
        </Link>
      </div>

      {/* Right Sidebar */}
      <div className="home-header-right-sidebar">
        <Link href="/dealers" className="home-header-dealers-link">DEALERS</Link>
        <div className="home-header-right-content">
          <div className="home-header-right-line"></div>
          <h2 className="home-header-right-title">SHINE UP YOUR CAR TO NEXT LEVEL</h2>
          <p className="home-header-right-description">
            JS Car Wash is Australia's premier professional hand wash and detailing provider. 
            For over 10 years, JS Car Wash has been a family-owned, private company that thrives 
            in an atmosphere of determination and innovation.
          </p>
          <div className="home-header-video-section">
            <button className="home-header-video-btn">
              <FaPlay className="home-header-video-icon" />
            </button>
            <span className="home-header-video-text">WATCH VIDEO</span>
          </div>
          <div className="home-header-navigation">
            <button className="home-header-nav-btn">
              <FaChevronLeft />
            </button>
            <span className="home-header-nav-counter">01/06</span>
            <button className="home-header-nav-btn">
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
