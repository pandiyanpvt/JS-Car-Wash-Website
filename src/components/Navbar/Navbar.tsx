"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import DarkMode from './DarkMode';
import SignInPopup from './SignInPopup';
import ForgotPasswordPopup from './ForgotPasswordPopup';
import SignUpPopup from './SignUpPopup';
import CartSidebar from '@/components/cart/CartSidebar';
import { useCart } from '@/contexts/CartContext';
import './Navbar.css';

interface NavbarProps {
  onNavigate?: () => void;
  className?: string;
  hideLogo?: boolean;
  mobileMenuOpen?: boolean;
  setMobileMenuOpen?: (open: boolean) => void;
}

function Navbar({ onNavigate, className = '', hideLogo = false, mobileMenuOpen: externalMobileMenuOpen, setMobileMenuOpen: externalSetMobileMenuOpen }: NavbarProps) {
  const pathname = usePathname();
  const router = useRouter();
  const [servicesHover, setServicesHover] = useState(false);
  const [internalMobileMenuOpen, setInternalMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  
  // Use external state if provided, otherwise use internal state
  const mobileMenuOpen = externalMobileMenuOpen !== undefined ? externalMobileMenuOpen : internalMobileMenuOpen;
  const setMobileMenuOpen = externalSetMobileMenuOpen || setInternalMobileMenuOpen;
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [signInPopupOpen, setSignInPopupOpen] = useState(false);
  const [forgotPasswordPopupOpen, setForgotPasswordPopupOpen] = useState(false);
  const [signUpPopupOpen, setSignUpPopupOpen] = useState(false);
  
  // Use CartContext
  const { getTotalItems, openCart } = useCart();

  // Check authentication from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const user = localStorage.getItem('user');
      setIsAuthenticated(!!user);
    }
  }, []);

  const navItems = [
    { label: 'Home', href: '/', route: true },
    { label: 'AboutUs', href: '/aboutus', route: true },
    { label: 'Services', href: '/services', route: true, hasDropdown: true },
    { label: 'Product', href: '/products', route: true },
    { label: 'Gallery', href: '/gallery', route: true },
    { label: 'Contact Us', href: '/contact', route: true },
    { label: 'BOOK NOW', href: '/booking', route: true }
  ];

  const servicesSubItems = [
    { label: 'Car Wash', href: '/carwash', route: true },
    { label: 'Car Detailing', href: '/cardetailing', route: true }
  ];

  const isActive = (href: string) => {
    if (href === '/Home') {
      return pathname === '/';
    }
    return pathname === href;
  };

  const isServicesActive = () => {
    return pathname === '/services' || 
           pathname === '/carwash' || 
           pathname === '/cardetailing';
  };

  const isDropdownItemActive = (href: string) => {
    return pathname === href;
  };

  const handleClick = (href: string, e?: React.MouseEvent) => {
    if (e) {
      e.preventDefault();
    }
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
    if (onNavigate) {
      onNavigate();
    }
    router.push(href);
  };

  const handleOpenCart = () => {
    openCart();
  };

  const openSignIn = () => {
    setSignInPopupOpen(true);
    setForgotPasswordPopupOpen(false);
    setSignUpPopupOpen(false);
    setMobileMenuOpen(false);
    setMobileServicesOpen(false);
  };

  const openForgotPassword = () => {
    setSignInPopupOpen(false);
    setForgotPasswordPopupOpen(true);
    setSignUpPopupOpen(false);
  };

  const openSignUp = () => {
    setSignInPopupOpen(false);
    setForgotPasswordPopupOpen(false);
    setSignUpPopupOpen(true);
  };

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as HTMLElement;
      if (mobileMenuOpen && !target.closest('.modern-navbar') && !target.closest('.mobile-menu-overlay')) {
        setMobileMenuOpen(false);
        setMobileServicesOpen(false);
      }
    };

    if (mobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  // Prevent body scroll when any popup is open
  useEffect(() => {
    if (signInPopupOpen || forgotPasswordPopupOpen || signUpPopupOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [signInPopupOpen, forgotPasswordPopupOpen, signUpPopupOpen]);

  return (
    <>
      <SignInPopup 
        isOpen={signInPopupOpen} 
        onClose={() => setSignInPopupOpen(false)}
        onOpenForgotPassword={openForgotPassword}
        onOpenSignUp={openSignUp}
      />
      <ForgotPasswordPopup
        isOpen={forgotPasswordPopupOpen}
        onClose={() => setForgotPasswordPopupOpen(false)}
        onBackToSignIn={openSignIn}
      />
      <SignUpPopup
        isOpen={signUpPopupOpen}
        onClose={() => setSignUpPopupOpen(false)}
        onBackToSignIn={openSignIn}
      />
      <CartSidebar />
      <nav className={`modern-navbar ${className}`}>
        <div className="navbar-wrapper">
          {/* Logo Section */}
          {!hideLogo && (
            <div className="navbar-logo-section">
              <Link 
                href="/" 
                onClick={(e) => {
                  handleClick('/', e);
                  if (pathname === '/') {
                    window.scrollTo({
                      top: 0,
                      left: 0,
                      behavior: 'smooth'
                    });
                  }
                }}
              >
                <div className="navbar-logo-icon">
                  <img
                    src="/JS Car Wash Images/cropped-fghfthgf.png"
                    alt="JS Car Wash Logo"
                    className="navbar-logo-img"
                  />
                </div>
              </Link>
            </div>
          )}

          {/* Desktop Navigation Links */}
          <div className="navbar-links desktop-nav-links">
            {navItems.map((item, index) => {
              const active = isActive(item.href);
              if (item.hasDropdown) {
                const servicesActive = isServicesActive();
                return (
                  <div
                    key={index}
                    className="navbar-dropdown-wrapper"
                    onMouseEnter={() => setServicesHover(true)}
                    onMouseLeave={() => setServicesHover(false)}
                  >
                    <Link
                      href={item.href}
                      className={`navbar-link ${servicesActive ? 'navbar-link-active' : ''}`}
                      onClick={(e) => handleClick(item.href, e)}
                    >
                      {item.label}
                      <svg className="navbar-dropdown-arrow" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                    </Link>
                    {servicesHover && (
                      <div className="navbar-dropdown-menu">
                        {servicesSubItems.map((subItem, subIndex) => {
                          const dropdownActive = isDropdownItemActive(subItem.href);
                          return (
                            <Link
                              key={subIndex}
                              href={subItem.href}
                              className={`navbar-dropdown-item ${dropdownActive ? 'navbar-dropdown-item-active' : ''}`}
                              onClick={(e) => handleClick(subItem.href, e)}
                            >
                              {subItem.label}
                            </Link>
                          );
                        })}
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <Link
                  key={index}
                  href={item.href}
                  className={`navbar-link ${active ? 'navbar-link-active' : ''}`}
                  onClick={(e) => handleClick(item.href, e)}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          {/* Desktop Cart Icon */}
          <button
            className="navbar-cart-button desktop-cta-button"
            aria-label="Shopping Cart"
            onClick={handleOpenCart}
          >
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ width: '20px', height: '20px' }}>
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            {getTotalItems() > 0 && (
              <span className="cart-badge">{getTotalItems()}</span>
            )}
          </button>

          {/* Desktop Sign In Button */}
          <button
            className="navbar-profile-button desktop-cta-button"
            onClick={openSignIn}
          >
            Sign In
          </button>

          {/* Dark Mode Toggle */}
          <div className="desktop-cta-button">
            <DarkMode />
          </div>
        </div>

        {/* Mobile Hamburger Button - Outside wrapper so it's always visible */}
        <button
          className="mobile-hamburger-btn"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          aria-label="Toggle mobile menu"
        >
          <svg className="hamburger-icon" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            {mobileMenuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            )}
          </svg>
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            <motion.div
              className="mobile-menu-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={() => {
                setMobileMenuOpen(false);
                setMobileServicesOpen(false);
              }}
            />
            <motion.div
              className="mobile-menu-overlay"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.3, ease: 'easeInOut' }}
            >
              <div className="mobile-menu-header">
                <div className="mobile-menu-logo">
                  <Link 
                    href="/" 
                    onClick={(e) => {
                      handleClick('/', e);
                      if (pathname === '/') {
                        window.scrollTo({
                          top: 0,
                          left: 0,
                          behavior: 'smooth'
                        });
                      }
                    }}
                  >
                    <img
                      src="/JS Car Wash Images/cropped-fghfthgf.png"
                      alt="JS Car Wash Logo"
                      className="mobile-logo-img"
                    />
                  </Link>
                </div>
                <button
                  className="mobile-menu-close"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setMobileServicesOpen(false);
                  }}
                  aria-label="Close menu"
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M6 18L18 6M6 6l12 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
              </div>

              <div className="mobile-menu-content">
                {navItems.map((item, index) => {
                  const active = isActive(item.href);
                  if (item.hasDropdown) {
                    const servicesActive = isServicesActive();
                    return (
                      <div key={index} className="mobile-menu-item">
                        <div className="mobile-menu-link-wrapper">
                          <Link
                            href={item.href}
                            className={`mobile-menu-link ${servicesActive ? 'mobile-menu-link-active' : ''}`}
                            onClick={(e) => handleClick(item.href, e)}
                          >
                            {item.label}
                          </Link>
                          <button
                            className={`mobile-dropdown-toggle ${mobileServicesOpen ? 'mobile-dropdown-toggle-open' : ''}`}
                            onClick={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                              setMobileServicesOpen(!mobileServicesOpen);
                            }}
                            aria-label="Toggle services submenu"
                          >
                            <svg
                              className={`mobile-dropdown-arrow ${mobileServicesOpen ? 'mobile-dropdown-arrow-open' : ''}`}
                              viewBox="0 0 24 24"
                              fill="none"
                              xmlns="http://www.w3.org/2000/svg"
                            >
                              <path d="M7 10l5 5 5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                            </svg>
                          </button>
                        </div>
                        {mobileServicesOpen && (
                          <div className="mobile-submenu">
                            {servicesSubItems.map((subItem, subIndex) => {
                              const dropdownActive = isDropdownItemActive(subItem.href);
                              return (
                                <Link
                                  key={subIndex}
                                  href={subItem.href}
                                  className={`mobile-submenu-item ${dropdownActive ? 'mobile-submenu-item-active' : ''}`}
                                  onClick={(e) => handleClick(subItem.href, e)}
                                >
                                  {subItem.label}
                                </Link>
                              );
                            })}
                          </div>
                        )}
                      </div>
                    );
                  }
                  return (
                    <Link
                      key={index}
                      href={item.href}
                      className={`mobile-menu-link ${active ? 'mobile-menu-link-active' : ''}`}
                      onClick={(e) => handleClick(item.href, e)}
                    >
                      {item.label}
                    </Link>
                  );
                })}

                {/* Mobile Cart Button */}
                <button
                  className="mobile-cart-button"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    handleOpenCart();
                  }}
                  aria-label="Shopping Cart"
                >
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  <span>Cart</span>
                  {getTotalItems() > 0 && (
                    <span className="mobile-cart-badge">{getTotalItems()}</span>
                  )}
                </button>

                {/* Mobile Sign In Button */}
                <button
                  className="mobile-cta-button"
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    openSignIn();
                  }}
                >
                  Sign In
                </button>

              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}

export default Navbar;

