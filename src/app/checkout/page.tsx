"use client";

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { useCart } from '@/contexts/CartContext'
import { useAuth } from '@/contexts/AuthContext'
import OrderSuccessModal from '@/components/cart/OrderSuccessModal'
import './CheckoutPage.css'

export default function CheckoutPage() {
  const router = useRouter()
  const { cartItems, getTotalPrice, getTotalItems, clearCart } = useCart()
  const { addOrder } = useAuth()
  const [showSuccessModal, setShowSuccessModal] = useState(false)

  const handlePlaceOrder = () => {
    const order = {
      id: Date.now().toString(),
      date: new Date().toISOString(),
      items: cartItems.map(item => ({
        name: item.name,
        quantity: item.quantity,
        price: item.price
      })),
      total: getTotalPrice(),
      status: 'pending' as const
    }
    addOrder(order)
    console.log('Order submitted:', { cartItems })
    setShowSuccessModal(true)
  }

  const handleCloseSuccessModal = () => {
    setShowSuccessModal(false)
    clearCart()
    router.push('/products')
  }

  if (cartItems.length === 0) {
    return (
      <div className="checkout-page">
        <div className="checkout-empty">
          <div className="checkout-empty-icon">
            <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </div>
          <h2>Your cart is empty</h2>
          <p>Add some products to your cart before checkout</p>
          <button
            className="checkout-back-to-products-btn"
            onClick={() => router.push('/products')}
          >
            Browse Products
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="checkout-page">
      {/* Page Heading */}
      <section className="checkout-heading-section">
        <div className="checkout-heading-overlay"></div>
        <div className="checkout-heading-content">
          <h1 className="checkout-heading-title">Checkout</h1>
        </div>
      </section>

      <div className="checkout-container">
        <div className="checkout-content">
          {/* Order Summary */}
          <div className="checkout-order-summary">
            <h2 className="checkout-section-title">Order Summary</h2>
            <div className="checkout-items-list">
              {cartItems.map((item) => (
                <div key={item.id} className="checkout-item">
                  <div className="checkout-item-image">
                    <img src={item.image} alt={item.name} />
                  </div>
                  <div className="checkout-item-info">
                    <h3 className="checkout-item-name">{item.name}</h3>
                    <div className="checkout-item-details">
                      <span className="checkout-item-quantity">Qty: {item.quantity}</span>
                      <span className="checkout-item-price">${(item.price * item.quantity).toFixed(2)}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div className="checkout-summary-total">
              <div className="checkout-summary-row">
                <span>Subtotal:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="checkout-summary-row">
                <span>Items ({getTotalItems()}):</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
              <div className="checkout-summary-total-row">
                <span>Total:</span>
                <span>${getTotalPrice().toFixed(2)}</span>
              </div>
            </div>

            <div className="checkout-pickup-notice">
              <div className="checkout-notice-icon">
                <svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" fill="currentColor"/>
                </svg>
              </div>
              <p>Please note: Delivery is not available. You can pay and pick up from the shop directly.</p>
            </div>

            <button onClick={handlePlaceOrder} className="checkout-submit-btn">
              Place Order
            </button>
          </div>
        </div>
      </div>
      <OrderSuccessModal
        isOpen={showSuccessModal}
        onClose={handleCloseSuccessModal}
      />
    </div>
  )
}

