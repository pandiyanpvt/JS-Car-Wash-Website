"use client";

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaTimes, FaEnvelope, FaLock, FaUser, FaEye, FaEyeSlash, FaArrowLeft } from 'react-icons/fa';
import { useAuth } from '@/contexts/AuthContext';
import './SignInPopup.css';

interface SignUpPopupProps {
  isOpen: boolean;
  onClose: () => void;
  onBackToSignIn: () => void;
}

export default function SignUpPopup({ isOpen, onClose, onBackToSignIn }: SignUpPopupProps) {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    userName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: ''
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const { signup } = useAuth();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match!');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters long');
      return;
    }

    setIsLoading(true);
    
    try {
      const success = await signup({
        firstName: formData.firstName,
        lastName: formData.lastName,
        userName: formData.userName || formData.email.split('@')[0],
        email: formData.email,
        phone: formData.phone,
        password: formData.password
      });

      if (success) {
        setIsLoading(false);
        // Reset form
        setFormData({
          firstName: '',
          lastName: '',
          userName: '',
          email: '',
          phone: '',
          password: '',
          confirmPassword: ''
        });
        onClose();
        // Trigger a custom event to notify components of auth state change
        if (typeof window !== 'undefined') {
          window.dispatchEvent(new Event('authStateChanged'));
        }
      } else {
        setIsLoading(false);
        setError('Email or username already exists');
      }
    } catch (err) {
      setIsLoading(false);
      setError('An error occurred. Please try again.');
    }
  };

  const handleBackClick = () => {
    setFormData({
      firstName: '',
      lastName: '',
      userName: '',
      email: '',
      phone: '',
      password: '',
      confirmPassword: ''
    });
    setError('');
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
                aria-label="Close sign up popup"
              >
                <FaTimes />
              </button>

              {/* Header */}
              <div className="signin-popup-header">
                <h2 className="signin-popup-title">Sign Up</h2>
                <p className="signin-popup-subtitle">Create a new account to get started.</p>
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
                {/* First Name Field */}
                <div className="signin-popup-field">
                  <label htmlFor="signup-firstname" className="signin-popup-label">
                    <FaUser className="signin-popup-icon" />
                    First Name
                  </label>
                  <input
                    id="signup-firstname"
                    name="firstName"
                    type="text"
                    value={formData.firstName}
                    onChange={handleChange}
                    className="signin-popup-input"
                    placeholder="Enter your first name"
                    required
                  />
                </div>

                {/* Last Name Field */}
                <div className="signin-popup-field">
                  <label htmlFor="signup-lastname" className="signin-popup-label">
                    <FaUser className="signin-popup-icon" />
                    Last Name
                  </label>
                  <input
                    id="signup-lastname"
                    name="lastName"
                    type="text"
                    value={formData.lastName}
                    onChange={handleChange}
                    className="signin-popup-input"
                    placeholder="Enter your last name"
                    required
                  />
                </div>

                {/* User Name Field */}
                <div className="signin-popup-field">
                  <label htmlFor="signup-username" className="signin-popup-label">
                    <FaUser className="signin-popup-icon" />
                    User Name
                  </label>
                  <input
                    id="signup-username"
                    name="userName"
                    type="text"
                    value={formData.userName}
                    onChange={handleChange}
                    className="signin-popup-input"
                    placeholder="Enter your username"
                  />
                </div>

                {/* Phone Field */}
                <div className="signin-popup-field">
                  <label htmlFor="signup-phone" className="signin-popup-label">
                    <FaEnvelope className="signin-popup-icon" />
                    Phone Number
                  </label>
                  <input
                    id="signup-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="signin-popup-input"
                    placeholder="Enter your phone number"
                    required
                  />
                </div>

                {/* Email Field */}
                <div className="signin-popup-field">
                  <label htmlFor="signup-email" className="signin-popup-label">
                    <FaEnvelope className="signin-popup-icon" />
                    Email Address
                  </label>
                  <input
                    id="signup-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="signin-popup-input"
                    placeholder="Enter your email"
                    required
                  />
                </div>

                {/* Password Field */}
                <div className="signin-popup-field">
                  <label htmlFor="signup-password" className="signin-popup-label">
                    <FaLock className="signin-popup-icon" />
                    Password
                  </label>
                  <div className="signin-popup-password-wrapper">
                    <input
                      id="signup-password"
                      name="password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={handleChange}
                      className="signin-popup-input"
                      placeholder="Enter your password"
                      required
                      minLength={6}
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

                {/* Confirm Password Field */}
                <div className="signin-popup-field">
                  <label htmlFor="signup-confirm-password" className="signin-popup-label">
                    <FaLock className="signin-popup-icon" />
                    Confirm Password
                  </label>
                  <div className="signin-popup-password-wrapper">
                    <input
                      id="signup-confirm-password"
                      name="confirmPassword"
                      type={showConfirmPassword ? 'text' : 'password'}
                      value={formData.confirmPassword}
                      onChange={handleChange}
                      className="signin-popup-input"
                      placeholder="Confirm your password"
                      required
                      minLength={6}
                    />
                    <button
                      type="button"
                      className="signin-popup-password-toggle"
                      onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                      aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                    >
                      {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="signin-popup-submit"
                  disabled={isLoading}
                >
                  {isLoading ? 'Creating Account...' : 'Sign Up'}
                </button>

                {/* Divider */}
                <div className="signin-popup-divider">
                  <span>OR</span>
                </div>

                {/* Back to Sign In */}
                <button
                  type="button"
                  onClick={handleBackClick}
                  className="signin-popup-back-button"
                >
                  <FaArrowLeft /> Back to Sign In
                </button>
              </form>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

