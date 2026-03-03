import React, { useState } from 'react';

const Contact = ({ messages, setMessages }) => {
  const [formData, setFormData] = useState({ name: '', email: '', query: '' });

  const handleSubmit = (e) => {
    e.preventDefault();
    const newMessage = {
      id: Date.now(),
      ...formData,
      date: new Date().toLocaleString()
    };
    setMessages([...messages, newMessage]);
    alert('Message sent successfully! Our team will contact you soon.');
    setFormData({ name: '', email: '', query: '' });
  };

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '40px 20px', backgroundColor: '#222', borderRadius: '10px' }}>
      <h2 style={{ color: '#ff6b00', textAlign: 'center' }}>Contact Us</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input type="text" placeholder="Your Name" required value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} style={inputStyle} />
        <input type="email" placeholder="Your Email" required value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} style={inputStyle} />
        <textarea placeholder="How can we help you?" required rows="5" value={formData.query} onChange={(e) => setFormData({...formData, query: e.target.value})} style={inputStyle}></textarea>
        <button type="submit" className="btn-primary" style={{ padding: '12px', fontWeight: 'bold' }}>Send Message</button>
      </form>
    </div>
  );
};

const inputStyle = { padding: '12px', backgroundColor: '#111', color: '#fff', border: '1px solid #444', borderRadius: '5px' };
export default Contact;