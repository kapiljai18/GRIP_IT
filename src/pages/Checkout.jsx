// src/pages/Checkout.jsx

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Checkout = ({ cart, setCart, user, theme }) => {
  const isDark = theme === 'dark';
  const navigate = useNavigate();

  // Basic form state
  const [formData, setFormData] = useState({
    name: user?.username || '',
    email: user?.email || '',
    address: '',
    phone: ''
  });

  const [paymentMethod, setPaymentMethod] = useState('cod');
  
  // --- NEW STATES FOR SUCCESS SCREEN ---
  const [orderSuccess, setOrderSuccess] = useState(false);
  const [placedOrderId, setPlacedOrderId] = useState('');
  const [placedMessage, setPlacedMessage] = useState('');

  // Calculate Total
  const totalAmount = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();

    if (cart.length === 0) {
      alert("Your cart is empty! Add some products first.");
      navigate('/products');
      return;
    }

    const newOrder = {
      id: 'ORD-' + Math.floor(1000 + Math.random() * 9000),
      customer: formData.name,
      email: formData.email,
      date: new Date().toISOString().split('T')[0],
      total: totalAmount,
      status: 'Pending',
      items: cart.length,
      paymentMode: paymentMethod
    };

    const existingOrders = JSON.parse(localStorage.getItem('gripItOrders')) || [];
    existingOrders.push(newOrder);
    localStorage.setItem('gripItOrders', JSON.stringify(existingOrders));

    // Clear the Cart
    setCart([]);

    // Prepare Success Message
    let successMsg = '';
    if (paymentMethod !== 'cod') {
      successMsg = `Payment of ₹${totalAmount.toLocaleString()} received via ${paymentMethod.toUpperCase()}.`;
    } else {
      successMsg = `Please keep ₹${totalAmount.toLocaleString()} ready at the time of delivery.`;
    }
    
    // Set Success States instead of using alert()
    setPlacedOrderId(newOrder.id);
    setPlacedMessage(successMsg);
    setOrderSuccess(true); 
  };

  // --- STYLES ---
  const inputStyle = {
    width: '100%', padding: '12px', marginBottom: '15px', 
    backgroundColor: isDark ? '#111' : '#fff', 
    color: isDark ? '#fff' : '#000', 
    border: isDark ? '1px solid #444' : '1px solid #ccc', 
    borderRadius: '5px', boxSizing: 'border-box'
  };

  const paymentBoxStyle = {
    padding: '15px', marginBottom: '10px', border: '1px solid #555', borderRadius: '5px',
    backgroundColor: isDark ? '#222' : '#f1f1f1', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px'
  };

  // ==========================================
  // 🟢 SUCCESS SCREEN UI (Shows after order)
  // ==========================================
  if (orderSuccess) {
    return (
      <div style={{ maxWidth: '600px', margin: '60px auto', padding: '50px 30px', textAlign: 'center', backgroundColor: isDark ? '#1a1a1a' : '#fff', borderRadius: '15px', border: '2px solid #28a745', boxShadow: '0 10px 40px rgba(40, 167, 69, 0.2)' }}>
        <div style={{ fontSize: '5rem', margin: '0 0 10px 0', lineHeight: '1' }}>✅</div>
        <h2 style={{ color: '#28a745', fontSize: '2.5rem', marginBottom: '15px' }}>Order Confirmed!</h2>
        
        <p style={{ fontSize: '1.2rem', color: isDark ? '#ccc' : '#444', marginBottom: '10px' }}>
          Your Order ID is: <strong style={{ color: '#ff6b00', fontSize: '1.4rem' }}>{placedOrderId}</strong>
        </p>
        
        <p style={{ color: isDark ? '#aaa' : '#666', fontSize: '1.1rem', marginBottom: '30px', padding: '15px', backgroundColor: isDark ? '#222' : '#f9f9f9', borderRadius: '8px' }}>
          {placedMessage}<br/>
          We will notify you once your gear is shipped!
        </p>
        
        <button 
          onClick={() => navigate('/')} 
          style={{ padding: '15px 30px', backgroundColor: '#ff6b00', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '1.2rem', cursor: 'pointer', fontWeight: 'bold', width: '100%', transition: '0.3s' }}
        >
          Continue Shopping
        </button>
      </div>
    );
  }

  // ==========================================
  // 🔵 NORMAL CHECKOUT FORM UI
  // ==========================================
  return (
    <div style={{ maxWidth: '600px', margin: '40px auto', padding: '30px', backgroundColor: isDark ? '#1a1a1a' : '#fff', borderRadius: '15px', border: '1px solid #ff6b00', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
      <h2 style={{ color: '#ff6b00', textAlign: 'center', marginBottom: '25px', fontSize: '2rem' }}>Secure Checkout</h2>
      
      <div style={{ marginBottom: '25px', padding: '20px', backgroundColor: isDark ? '#000' : '#f8f9fa', borderRadius: '10px', border: '1px dashed #ff6b00' }}>
        <h3 style={{ margin: '0 0 15px 0', color: isDark ? '#fff' : '#000' }}>Order Summary</h3>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '10px' }}>
          <span>Total Items:</span>
          <strong>{cart.length}</strong>
        </div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '1.2rem', color: '#ff6b00', fontWeight: 'bold' }}>
          <span>Total Amount to Pay:</span>
          <span>₹{totalAmount.toLocaleString()}</span>
        </div>
      </div>

      <form onSubmit={handlePlaceOrder}>
        {/* Shipping Details */}
        <h3 style={{ color: '#ff6b00', marginBottom: '15px' }}>1. Shipping Details</h3>
        <input type="text" name="name" value={formData.name} onChange={handleInputChange} required style={inputStyle} placeholder="Full Name" />
        <input type="email" name="email" value={formData.email} onChange={handleInputChange} required style={inputStyle} placeholder="Email Address" />
        <input type="tel" name="phone" value={formData.phone} onChange={handleInputChange} required style={inputStyle} placeholder="Phone Number" />
        <textarea name="address" value={formData.address} onChange={handleInputChange} required rows="3" style={inputStyle} placeholder="Full Delivery Address"></textarea>

        {/* Payment Methods */}
        <h3 style={{ color: '#ff6b00', marginBottom: '15px', marginTop: '20px' }}>2. Payment Method</h3>
        
        <label style={paymentBoxStyle}>
          <input type="radio" name="payment" value="upi" checked={paymentMethod === 'upi'} onChange={(e) => setPaymentMethod(e.target.value)} />
          <strong>UPI (Google Pay, PhonePe, Paytm)</strong>
        </label>
        {paymentMethod === 'upi' && (
          <div style={{ padding: '10px 15px 20px 15px' }}>
            <input type="text" placeholder="Enter UPI ID (e.g. rahul@okicici)" required style={inputStyle} />
          </div>
        )}

        <label style={paymentBoxStyle}>
          <input type="radio" name="payment" value="card" checked={paymentMethod === 'card'} onChange={(e) => setPaymentMethod(e.target.value)} />
          <strong>Credit / Debit Card</strong>
        </label>
        {paymentMethod === 'card' && (
          <div style={{ padding: '10px 15px 20px 15px' }}>
            <input type="text" placeholder="Card Number (xxxx xxxx xxxx xxxx)" required maxLength="16" style={inputStyle} />
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="MM/YY" required maxLength="5" style={{...inputStyle, width: '50%'}} />
              <input type="text" placeholder="CVV" required maxLength="3" style={{...inputStyle, width: '50%'}} />
            </div>
          </div>
        )}

        <label style={paymentBoxStyle}>
          <input type="radio" name="payment" value="cod" checked={paymentMethod === 'cod'} onChange={(e) => setPaymentMethod(e.target.value)} />
          <strong>Cash on Delivery (COD)</strong>
        </label>

        <button type="submit" style={{ width: '100%', padding: '15px', marginTop: '20px', backgroundColor: '#ff6b00', color: '#fff', border: 'none', borderRadius: '5px', fontSize: '1.2rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' }}>
          {paymentMethod === 'cod' ? 'Place Order (COD)' : `Pay ₹${totalAmount.toLocaleString()} Securely`}
        </button>
      </form>
    </div>
  );
};

export default Checkout;