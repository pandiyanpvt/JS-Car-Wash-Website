"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaEnvelope, FaArrowLeft } from 'react-icons/fa';
import './SignInPopup.css';

interface ForgotPasswordPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToSignIn: () => void;
}

export default function ForgotPasswordPopup({ isOpen, onClose, onBackToSignIn }: ForgotPasswordPopupProps) {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate API call
    setTimeout(() => {
      setIsLoading(false);
      setIsSubmitted(true);
      console.log('Forgot password:', { email });
    }, 1000);
  };

  const handleBackClick = () => {
    setIsSubmitted(false);
    setEmail('');
    onBackToSignIn();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="signin-popup-backdrop"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ 
              type: "spring",
              stiffness: 300,
              damping: 30,
              duration: 0.3
            }}
            className="signin-popup-container"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="signin-popup-content">
              {/* Close Button */}
              <button
                className="signin-popup-close"
                onClick={onClose}
                aria-label="Close forgot password popup"
              >
                <FaTimes />
              </button>

              {/* Header */}
              <div className="signin-popup-header">
                <h2 className="signin-popup-title">Forgot Password</h2>
                <p className="signin-popup-subtitle">
                  {isSubmitted 
                    ? "Check your email for password reset instructions."
                    : "Enter your email address and we'll send you a link to reset your password."}
                </p>
              </div>

              {!isSubmitted ? (
                <form onSubmit={handleSubmit} className="signin-popup-form">
                  {/* Email Field */}
                  <div className="signin-popup-field">
                    <label htmlFor="forgot-email" className="signin-popup-label">
                      <FaEnvelope className="signin-popup-icon" />
                      Email Address
                    </label>
                    <input
                      id="forgot-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="signin-popup-input"
                      placeholder="Enter your email"
                      required
                    />
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="signin-popup-submit"
                    disabled={isLoading}
                  >
                    {isLoading ? 'Sending...' : 'Send Reset Link'}
                  </button>

                  {/* Back to Sign In */}
                  <button
                    type="button"
                    onClick={handleBackClick}
                    className="signin-popup-back-button"
                  >
                    <FaArrowLeft /> Back to Sign In
                  </button>
                </form>
              ) : (
                <div className="signin-popup-form">
                  <div className="signin-popup-success-message">
                    <FaEnvelope className="signin-popup-success-icon" />
                    <p>We've sent a password reset link to <strong>{email}</strong></p>
                    <p className="signin-popup-success-note">Please check your inbox and follow the instructions.</p>
                  </div>
                  
                  <button
                    type="button"
                    onClick={handleBackClick}
                    className="signin-popup-submit"
                  >
                    <FaArrowLeft /> Back to Sign In
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

