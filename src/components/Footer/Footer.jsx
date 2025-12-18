"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { FaPhone, FaEnvelope, FaArrowUp, FaFacebook, FaTwitter, FaInstagram, FaLinkedin } from "react-icons/fa";
import './Footer.css';

// Animation variants for reusability
const containerVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

const linkVariants = {
  hidden: { opacity: 0, y: 10 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },
};

const socialVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 200,
      damping: 10,
    },
  },
};

// Footer data matching navbar navigation
const footerData = {
  // Match Navbar structure/labels and routes
  sections: [
    {
      title: "Navigation",
      links: [
        { label: "Home", href: "/Home" },
        { label: "About Us", href: "/aboutus" },
        { label: "Services", href: "/services" },
        { label: "Product", href: "/products" },
        { label: "Gallery", href: "/gallery" },
        { label: "Contact Us", href: "/contact" },
        { label: "BOOK NOW", href: "/booking" },
      ],
    },
    {
      title: "Services",
      links: [
        { label: "Car Wash", href: "/carwash" },
        { label: "Car Detailing", href: "/cardetailing" },
      ],
    },
  ],
  contact: {
    phone: "02 5804 5720",
    email: "info@jscarwash.com.au",
  },
  social: [
    { href: "#", label: "Twitter", icon: FaTwitter },
    { href: "#", label: "Instagram", icon: FaInstagram },
    { href: "#", label: "LinkedIn", icon: FaLinkedin },
    { href: "#", label: "Facebook", icon: FaFacebook },
  ],
  copyright: "© 2025 JS CAR WASH. All rights reserved.",
  developer: "Developed by Pandiyan (PVT) LT.",
};

// Reusable components
const NavSection = ({
  title,
  links,
  index,
}) => {
  const pathname = usePathname();

  return (
    <motion.div
      variants={itemVariants}
      custom={index}
      className="footer-section"
    >
      <motion.h3
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 + index * 0.1, duration: 0.5 }}
        className="footer-title"
      >
        {title}
      </motion.h3>
      <div className="footer-links">
      {links.map((link, linkIndex) => {
          const isActive = link.href === "/Home" ? pathname === "/" : pathname === link.href;
        return (
          <motion.div
            key={linkIndex}
            variants={linkVariants}
            custom={linkIndex}
          >
            <Link
              href={link.href}
                className={`footer-link ${isActive ? "footer-link-active" : ""}`}
              >
                {link.label}
            </Link>
          </motion.div>
        );
      })}
      </div>
    </motion.div>
  );
};

const SocialLink = ({
  href,
  label,
  icon: Icon,
  index,
}) => (
  <motion.a
    variants={socialVariants}
    custom={index}
    href={href}
    whileHover={{
      scale: 1.1,
      transition: { type: "spring", stiffness: 300, damping: 15 },
    }}
    whileTap={{ scale: 0.9 }}
    className="social-link"
    aria-label={label}
  >
    <Icon size={18} />
  </motion.a>
);

export default function StickyFooter() {
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 300) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      <footer className="footer">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-100px" }}
        variants={containerVariants}
          className="footer-container"
      >
          <div className="footer-grid">
            {/* Company Info Section */}
            <motion.div
              variants={itemVariants}
              custom={0}
              className="footer-section company-info"
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="logo-section"
              >
                <div className="logo">
                <img
                  src="/JS Car Wash Images/cropped-fghfthgf.png"
                  alt="JS Car Wash Logo"
                    style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                />
                </div>
                <h3 className="company-name">JS CAR WASH</h3>
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="company-description"
              >
                JS Car Wash empowers customers to transform their vehicles into
                pristine condition - making car care easier, more accessible, and
                more effective.
              </motion.p>
              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="social-links"
              >
                {footerData.social.map((social, index) => (
                  <SocialLink
                    key={social.label}
                    href={social.href}
                    label={social.label}
                    icon={social.icon}
                    index={index}
                  />
                ))}
              </motion.div>
            </motion.div>

            {/* Navigation Sections */}
            {footerData.sections.map((section, index) => (
              <NavSection
                key={section.title}
                title={section.title}
                links={section.links}
                index={index + 1}
              />
            ))}

            {/* Contact Info Section */}
            <motion.div
              variants={itemVariants}
              custom={4}
              className="footer-section contact-info"
            >
              <motion.h3
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.5 }}
                className="footer-title"
              >
                Contact Info
              </motion.h3>
              <motion.div
                variants={linkVariants}
                custom={1}
                className="contact-item"
              >
                <FaPhone className="contact-icon" />
                <a
                  href={`tel:${footerData.contact.phone.replace(/\s/g, "")}`}
                  className="contact-link"
                >
                  {footerData.contact.phone}
                </a>
              </motion.div>
              <motion.div
                variants={linkVariants}
                custom={2}
                className="contact-item"
              >
                <FaEnvelope className="contact-icon" />
                <a
                  href={`mailto:${footerData.contact.email}`}
                  className="contact-link"
                >
                  {footerData.contact.email}
                </a>
              </motion.div>
            </motion.div>
          </div>

          {/* Footer Bottom Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
            className="footer-bottom"
          >
            <p className="copyright">{footerData.copyright}</p>
            <p className="developer">
              Developed by <span>{footerData.developer.replace("Developed by ", "")}</span>
            </p>
          </motion.div>
        </motion.div>
      </footer>
          
          {/* Scroll to Top Button */}
      <button
              onClick={scrollToTop}
        className={`scroll-top ${showScrollTop ? 'show' : ''}`}
              aria-label="Scroll to top"
            >
              <FaArrowUp size={18} />
      </button>
    </>
  );
}
