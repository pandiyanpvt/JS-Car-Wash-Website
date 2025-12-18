"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaEnvelope, FaLock, FaEye, FaEyeSlash } from 'react-icons/fa';
import { useAuth } from '@/contexts/AuthContext';
import './SignInPopup.css';

interface SignInPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenForgotPassword: () => void;
  onOpenSignUp: () => void;
}

export default function SignInPopup({ isOpen, onClose, onOpenForgotPassword, onOpenSignUp }: SignInPopupProps) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { login } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);
    
    try {
      const success = await login(email, password);
      if (success) {
        setIsLoading(false);
        setEmail('');
        setPassword('');
        onClose();
        // Trigger a custom event to notify components of auth state change
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('authStateChanged'));
        }
      } else {
        setIsLoading(false);
        setError('Invalid email or password');
      }
    } catch (err) {
      setIsLoading(false);
      setError('An error occurred. Please try again.');
    }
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
                aria-label="Close sign in popup"
              >
                <FaTimes />
              </button>

              {/* Header */}
              <div className="signin-popup-header">
                <h2 className="signin-popup-title">Sign In</h2>
                <p className="signin-popup-subtitle">Welcome back! Please sign in to your account.</p>
              </div>

              {/* Error Message */}
              {error && (
                <div className="signin-popup-error" style={{ 
                  padding: '12px', 
                  backgroundColor: '#fee2e2', 
                  color: '#991b1b', 
                  borderRadius: '8px', 
                  marginBottom: '20px',
                  fontSize: '14px'
                }}>
                  {error}
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="signin-popup-form">
                {/* Email Field */}
                <div className="signin-popup-field">
                  <label htmlFor="email" className="signin-popup-label">
                    <FaEnvelope className="signin-popup-icon" />
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="signin-popup-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="signin-popup-field">
                  <label htmlFor="password" className="signin-popup-label">
                    <FaLock className="signin-popup-icon" />
                    Password
                  </label>
                  <div className="signin-popup-password-wrapper">
                    <input
                      id="password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      className="signin-popup-input"
                      placeholder="Enter your password"
                      required
                    />
                    <button
                      type="button"
                      className="signin-popup-password-toggle"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                    >
                      {showPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Forgot Password */}
                <div className="signin-popup-options">
                  <button
                    type="button"
                    onClick={onOpenForgotPassword}
                    className="signin-popup-forgot-button"
                  >
                    Forgot password?
                  </button>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="signin-popup-submit"
                  disabled={isLoading}
                >
                  {isLoading ? 'Signing in...' : 'Sign In'}
                </button>

                {/* Divider */}
                <div className="signin-popup-divider">
                  <span>OR</span>
                </div>

                {/* Sign Up Link */}
                <p className="signin-popup-signup">
                  Don't have an account?{' '}
                  <button
                    type="button"
                    onClick={onOpenSignUp}
                    className="signin-popup-signup-link-button"
                  >
                    Sign up here
                  </button>
                </p>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

