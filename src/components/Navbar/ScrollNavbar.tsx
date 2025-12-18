"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { usePathname } from "next/navigation";
import Navbar from "./Navbar";

/**
 * ScrollNavbar
 * - Hidden by default
 * - Appears with pop animation after scrolling past 100px
 * - Provides dual hamburger buttons:
 *   - Navbar hamburger (screens > 1090px) - opens navbar
 *   - Sidebar hamburger (screens <= 1090px) - opens sidebar menu
 * - Disabled on home page (home already has its own scroll navbar)
 */
export default function ScrollNavbar() {
  const pathname = usePathname();
  const [showNavbar, setShowNavbar] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Skip rendering on home route to avoid duplicate navbars
  const isHome =
    pathname === "/" ||
    pathname?.toLowerCase() === "/home" ||
    pathname?.toLowerCase() === "/home/";

  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY;
      if (currentY > 100) {
        setShowNavbar(true);
      } else {
        setShowNavbar(false);
      }
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close sidebar menu when clicking outside
  useEffect(() => {
    if (!mobileMenuOpen) {
      document.body.style.overflow = 'unset';
      return;
    }

    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (target.closest('.global-sidebar-hamburger') || target.closest('.mobile-menu-overlay') || target.closest('.mobile-menu-backdrop')) {
        return;
      }
      setMobileMenuOpen(false);
    };

    const timeoutId = setTimeout(() => {
      document.addEventListener('mousedown', handleClickOutside);
    }, 100);

    document.body.style.overflow = 'hidden';

    return () => {
      clearTimeout(timeoutId);
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  if (isHome) {
    return null;
  }

  return (
    <div className="global-navbar-container">
      {/* Navbar Hamburger Button - For screens > 1090px */}
      {!showNavbar && (
        <button
          className="global-navbar-hamburger"
          onClick={() => setShowNavbar(true)}
          aria-label="Open navigation menu"
        >
          <svg
            className="hamburger-icon"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12h18M3 6h18M3 18h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {/* Sidebar Hamburger Button - For screens <= 1090px - Hide when sidebar is open */}
      {!mobileMenuOpen && (
        <button
          className="global-sidebar-hamburger"
          onClick={() => setMobileMenuOpen(true)}
          aria-label="Open sidebar menu"
        >
          <svg
            className="hamburger-icon"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M3 12h18M3 6h18M3 18h18"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </button>
      )}

      {/* Navbar - Always rendered for mobile menu access */}
      <div className="global-scroll-navbar-wrapper">
        <AnimatePresence>
          {showNavbar && (
            <motion.div
              className="global-scroll-navbar"
              initial={{ y: -90, opacity: 0, scale: 0.9 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              exit={{ y: -90, opacity: 0, scale: 0.9 }}
              transition={{
                duration: 0.35,
                ease: [0.25, 0.1, 0.25, 1],
                type: "spring",
                stiffness: 280,
                damping: 24,
              }}
            >
              <Navbar hideLogo={false} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
            </motion.div>
          )}
        </AnimatePresence>
        
        {/* Always render Navbar (hidden) so mobile menu is accessible */}
        <div className="global-navbar-hidden">
          <Navbar hideLogo={false} mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
        </div>
      </div>
    </div>
  );
}

