import React from 'react';
import { Link } from 'react-router-dom'; // Working links sathi

const Footer = () => {
  // Theme parameter chi garaj nahi, aapan direct dark colors vapruya
  
  const footerStyle = {
    backgroundColor: '#000', // Always Black
    color: '#aaa',           // Light Grey text
    padding: '50px 20px',
    marginTop: '50px',
    borderTop: '2px solid #ff6b00',
    textAlign: 'center'
  };

  const linkStyle = {
    color: '#eee',          // Light links
    textDecoration: 'none',
    margin: '0 10px',
    fontSize: '0.95rem',
    fontWeight: '500',
    transition: '0.2s'
  };

  const headingStyle = {
    color: '#fff',          // White headings
    marginBottom: '15px'
  };

  return (
    <footer style={footerStyle}>
      <div style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '40px', marginBottom: '40px' }}>
        
        {/* BRAND SECTION */}
        <div style={{ maxWidth: '250px', textAlign: 'left' }}>
          <h3 style={{ color: '#ff6b00', marginBottom: '15px' }}>GRIP-IT</h3>
          <p style={{ lineHeight: '1.6' }}>
            Premium Bike Accessories for Professional Riders. Elevate your ride with our top-tier gear.
          </p>
        </div>

        {/* WORKING QUICK LINKS */}
        <div>
          <h4 style={headingStyle}>Quick Links</h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', textAlign: 'left' }}>
            <Link to="/" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#ff6b00'} onMouseOut={(e) => e.target.style.color = '#eee'}>Home</Link>
            <Link to="/products" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#ff6b00'} onMouseOut={(e) => e.target.style.color = '#eee'}>Products</Link>
            <Link to="/offers" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#ff6b00'} onMouseOut={(e) => e.target.style.color = '#eee'}>Offers</Link>
            <Link to="/about" style={linkStyle} onMouseOver={(e) => e.target.style.color = '#ff6b00'} onMouseOut={(e) => e.target.style.color = '#eee'}>About</Link>
          </div>
        </div>

        {/* CONTACT SECTION */}
        <div style={{ textAlign: 'left' }}>
          <h4 style={headingStyle}>Contact Us</h4>
          <p style={{ margin: '5px 0' }}>Email: support@gripit.com</p>
          <p style={{ margin: '5px 0' }}>Phone: +91 9876543210</p>
          <div style={{ marginTop: '15px', color: '#ff6b00', cursor: 'pointer', fontWeight: 'bold' }}>
            Instagram | Facebook | Twitter
          </div>
        </div>

      </div>

      <hr style={{ borderColor: '#333', width: '80%', margin: '0 auto 20px auto' }} />
      
      <p style={{ fontSize: '0.85rem' }}>
        &copy; {new Date().getFullYear()} <strong>GRIP-IT</strong>. All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;