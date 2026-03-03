import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Login = ({ setUser, usersDatabase }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    
    // Finding the account from database using Email
    const validAccount = usersDatabase.find(
      (u) => u.email === email && u.password === password
    );

    if (validAccount) {
      // Save full user object to state and local storage
      setUser(validAccount);
      localStorage.setItem('gripItCurrentUser', JSON.stringify(validAccount));
      
      alert(`Welcome back, ${validAccount.username || 'Rider'}!`);
      navigate('/'); // Redirect to Home
    } else {
      alert('Invalid email or password. Please check your credentials.');
    }
  };

  return (
    <div style={containerStyle}>
      <div style={loginCardStyle}>
        <h2 style={{ color: '#ff6b00', marginBottom: '10px', fontSize: '2rem' }}>Welcome Back</h2>
        <p style={{ color: '#aaa', marginBottom: '30px' }}>Login to your GRIP-IT account</p>
        
        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          <div style={inputGroup}>
            <label style={labelStyle}>Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              required 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              style={inputFieldStyle}
            />
          </div>

          <div style={inputGroup}>
            <label style={labelStyle}>Password</label>
            <input 
              type="password" 
              placeholder="Enter your password" 
              required 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              style={inputFieldStyle}
            />
          </div>

          <button 
            type="submit" 
            style={buttonStyle} 
            onMouseOver={(e) => e.target.style.backgroundColor = '#e65c00'} 
            onMouseOut={(e) => e.target.style.backgroundColor = '#ff6b00'}
          >
            Login
          </button>
        </form>

        <p style={{ marginTop: '25px', color: '#888' }}>
          Don't have an account? <Link to="/register" style={{ color: '#ff6b00', textDecoration: 'none' }}>Register Here</Link>
        </p>

      </div>
    </div>
  );
};

// --- STYLES ---
const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' };
const loginCardStyle = { backgroundColor: '#1a1a1a', padding: '50px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', width: '100%', maxWidth: '400px', textAlign: 'center', border: '1px solid #333' };
const inputGroup = { textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px' };
const labelStyle = { color: '#ccc', fontSize: '0.9rem', fontWeight: 'bold' };
const inputFieldStyle = { padding: '12px', backgroundColor: '#000', color: '#fff', border: '1px solid #444', borderRadius: '5px', fontSize: '1rem', outline: 'none' };
const buttonStyle = { backgroundColor: '#ff6b00', color: '#fff', padding: '12px', border: 'none', borderRadius: '5px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer', transition: '0.3s' };

export default Login;