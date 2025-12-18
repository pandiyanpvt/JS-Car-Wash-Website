"use client";

import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'
import './OrderSuccessModal.css'

interface OrderSuccessModalProps {
  isOpen: boolean
  onClose: () => void
}

function OrderSuccessModal({ isOpen, onClose }: OrderSuccessModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose()
      }
    }

    if (isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="order-success-modal-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          />
          <div className="order-success-modal-wrapper">
            <motion.div
              className="order-success-modal"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="order-success-modal-content">
                <div className="order-success-modal-icon">
                  <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </div>
                <h3 className="order-success-modal-title">Order Placed Successfully</h3>
                <p className="order-success-modal-message">
                  Order placed successfully! You can pay and pick up from the shop.
                </p>
                <div className="order-success-modal-actions">
                  <button
                    className="order-success-modal-ok-btn"
                    onClick={onClose}
                  >
                    OK
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </>
      )}
    </AnimatePresence>
  )
}

export default OrderSuccessModal

