// src/App.jsx

import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// --- PAGES IMPORT ---
import Home from './pages/Home';
import Products from './pages/Products';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './pages/About';
import Offers from './pages/Offers';
import Contact from './pages/Contact';
import Cart from './pages/Cart'; 
import Checkout from './pages/Checkout';
import Footer from './pages/Footer';
import Messages from './pages/Messages';
import Users from './pages/Users';
import Profile from './pages/Profile';
import Orders from './pages/Orders';

// --- HELPER COMPONENT FOR PROFESSIONAL NAVIGATION LINKS ---
const ProfessionalNavLink = ({ to, children, style = {} }) => {
  const [isHovered, setIsHovered] = useState(false);
  
  const baseLinkStyle = { 
    color: '#f5f5f5', 
    textDecoration: 'none', 
    marginRight: '20px', 
    fontWeight: 'bold', 
    fontSize: '1rem',
    transition: '0.2s ease-in-out'
  };

  const hoverStyle = { color: '#ff6b00' };
  const combinedStyle = { ...baseLinkStyle, ...style, ...(isHovered ? hoverStyle : {}) };

  return (
    <Link 
      to={to} 
      style={combinedStyle}
      onMouseOver={() => setIsHovered(true)}
      onMouseOut={() => setIsHovered(false)}
    >
      {children}
    </Link>
  );
};

function App() {
  const [theme] = useState('dark'); 

  const [usersDatabase, setUsersDatabase] = useState(() => {
    const saved = localStorage.getItem('gripItUsers');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gripItCurrentUser');
    return saved ? JSON.parse(saved) : null;
  });

  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('gripItProducts');
    return saved ? JSON.parse(saved) : [];
  });

  const [offers, setOffers] = useState(() => {
    const saved = localStorage.getItem('gripItOffers');
    return saved ? JSON.parse(saved) : [];
  });

  const [aboutData, setAboutData] = useState(() => {
    const saved = localStorage.getItem('gripItAbout');
    return saved ? JSON.parse(saved) : { 
      text: "Founded with a passion for the open road, Grip-It is your ultimate destination for premium bike accessories.", 
      imageUrl: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1600&q=80" 
    };
  });

  const [cart, setCart] = useState([]); 
  
  const [messages, setMessages] = useState(() => {
    const saved = localStorage.getItem('gripItMessages');
    return saved ? JSON.parse(saved) : [];
  });

  const [reviews, setReviews] = useState(() => {
    const saved = localStorage.getItem('gripItReviews');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('gripItUsers', JSON.stringify(usersDatabase));
    localStorage.setItem('gripItCurrentUser', JSON.stringify(user));
    localStorage.setItem('gripItMessages', JSON.stringify(messages));
    localStorage.setItem('gripItAbout', JSON.stringify(aboutData));
    localStorage.setItem('gripItOffers', JSON.stringify(offers));
    localStorage.setItem('gripItProducts', JSON.stringify(products));
    localStorage.setItem('gripItReviews', JSON.stringify(reviews));
  }, [usersDatabase, user, messages, aboutData, offers, products, reviews]);

  return (
    <Router>
      <div style={{ minHeight: '100vh', backgroundColor: '#121212', color: '#f5f5f5', display: 'flex', flexDirection: 'column', fontFamily: 'Arial, sans-serif' }}>
        
        {/* --- DYNAMIC NAVIGATION BAR --- */}
        <nav style={{ padding: '10px 30px', backgroundColor: '#000', borderBottom: '2px solid #ff6b00', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '15px' }}>
          
          <div style={{ display: 'flex', alignItems: 'center', flexWrap: 'wrap' }}>
            
            {/* --- BRAND LOGO (Restored to Text) --- */}
            <Link to="/" style={{ textDecoration: 'none' }}>
              <h1 style={{ color: '#ff6b00', fontWeight: 'bold', margin: '0 40px 0 0', fontSize: '2rem', letterSpacing: '1px' }}>
                GRIP-IT
              </h1>
            </Link>

            <ProfessionalNavLink to="/">Home</ProfessionalNavLink>
            <ProfessionalNavLink to="/about">About</ProfessionalNavLink>
            <ProfessionalNavLink to="/products">Products</ProfessionalNavLink>
            <ProfessionalNavLink to="/offers">Offers</ProfessionalNavLink>
            
            {user?.role === 'admin' ? (
              <>
                <ProfessionalNavLink to="/orders">Orders</ProfessionalNavLink>
                <ProfessionalNavLink to="/messages">Messages ({messages.length})</ProfessionalNavLink>
                <ProfessionalNavLink to="/users">Users</ProfessionalNavLink>
              </>
            ) : (
              <ProfessionalNavLink to="/contact">Contact</ProfessionalNavLink>
            )}

            {user?.role !== 'admin' && (
              <ProfessionalNavLink to="/cart" style={{ color: '#ff6b00' }}>
                Cart ({cart.length})
              </ProfessionalNavLink>
            )}
          </div>

          <div>
            {user ? (
              <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
                <span style={{ color: '#aaa', fontSize: '0.9rem' }}>
                  Welcome, <strong>{user.username || user.name || "Rider"}</strong>
                </span>
                <Link to="/profile">
                  <button style={{ backgroundColor: '#28a745', color: '#fff', border: 'none', padding: '8px 15px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold', fontSize: '0.9rem' }}>
                    {user.role === 'admin' ? '👑 Admin Panel' : '👤 My Profile'}
                  </button>
                </Link>
              </div>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center' }}>
                <ProfessionalNavLink to="/login">Login</ProfessionalNavLink>
                <Link to="/register" style={{ color: '#f5f5f5', textDecoration: 'none', fontWeight: 'bold', fontSize: '1rem', backgroundColor: '#ff6b00', padding: '8px 18px', borderRadius: '4px' }}>
                  Register
                </Link>
              </div>
            )}
          </div>
        </nav>

        {/* --- MAIN CONTENT AREA --- */}
        <main style={{ padding: '30px 20px', maxWidth: '1200px', margin: '0 auto', flex: 1, width: '100%' }}>
          <Routes>
            <Route path="/" element={<Home user={user} aboutData={aboutData} setAboutData={setAboutData} offers={offers} setOffers={setOffers} products={products} setProducts={setProducts} cart={cart} setCart={setCart} reviews={reviews} setReviews={setReviews} theme={theme} />} />
            <Route path="/about" element={<About user={user} aboutData={aboutData} setAboutData={setAboutData} theme={theme} />} />
            <Route path="/products" element={<Products user={user} products={products} setProducts={setProducts} cart={cart} setCart={setCart} reviews={reviews} setReviews={setReviews} theme={theme} />} />
            <Route path="/offers" element={<Offers user={user} offers={offers} setOffers={setOffers} theme={theme} />} />
            <Route path="/contact" element={<Contact messages={messages} setMessages={setMessages} theme={theme} />} />
            <Route path="/messages" element={<Messages messages={messages} setMessages={setMessages} user={user} theme={theme} />} />
            <Route path="/users" element={<Users usersDatabase={usersDatabase} setUsersDatabase={setUsersDatabase} user={user} theme={theme} />} />
            <Route path="/cart" element={<Cart cart={cart} setCart={setCart} user={user} theme={theme} />} />
            <Route path="/checkout" element={<Checkout cart={cart} setCart={setCart} user={user} theme={theme} />} />
            <Route path="/login" element={<Login setUser={setUser} usersDatabase={usersDatabase} theme={theme} />} />
            <Route path="/register" element={<Register setUser={setUser} usersDatabase={usersDatabase} setUsersDatabase={setUsersDatabase} theme={theme} />} />
            <Route path="/profile" element={<Profile user={user} setUser={setUser} theme={theme} />} />
            <Route path="/orders" element={<Orders user={user} theme={theme} />} />
          </Routes>
        </main>
        
        <Footer />
      </div>
    </Router>
  );
}

export default App;