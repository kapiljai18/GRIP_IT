import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Register = ({ setUser, usersDatabase, setUsersDatabase }) => {
  // --- ADDED EMAIL TO STATE ---
  const [formData, setFormData] = useState({ username: '', email: '', password: '', role: 'user' });
  const navigate = useNavigate();

  const handleRegister = (e) => {
    e.preventDefault();
    
    if (formData.role === 'admin' && usersDatabase.some(u => u.role === 'admin')) {
      alert('Admin registration failed: Admin already exists.');
      return;
    }

    if (usersDatabase.some(u => u.username === formData.username)) {
      alert('Username already taken.');
      return;
    }

    const newUser = { ...formData };
    setUsersDatabase([...usersDatabase, newUser]);
    setUser(newUser);
    localStorage.setItem('gripItCurrentUser', JSON.stringify(newUser));
    alert('Account created successfully!');
    navigate('/');
  };

  return (
    <div style={containerStyle}>
      <div style={registerCardStyle}>
        <h2 style={{ color: '#ff6b00', marginBottom: '10px', fontSize: '2rem' }}>Create Account</h2>
        <p style={{ color: '#aaa', marginBottom: '30px' }}>Join the GRIP-IT community</p>
        
        <form onSubmit={handleRegister} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={inputGroup}>
            <label style={labelStyle}>Username</label>
            <input 
              type="text" 
              placeholder="Choose a username" 
              required 
              onChange={(e) => setFormData({...formData, username: e.target.value})} 
              style={inputFieldStyle}
            />
          </div>

          {/* --- NEW EMAIL FIELD --- */}
          <div style={inputGroup}>
            <label style={labelStyle}>Email Address</label>
            <input 
              type="email" 
              placeholder="Enter your email" 
              required 
              onChange={(e) => setFormData({...formData, email: e.target.value})} 
              style={inputFieldStyle}
            />
          </div>

          <div style={inputGroup}>
            <label style={labelStyle}>Password</label>
            <input 
              type="password" 
              placeholder="Create a password" 
              required 
              onChange={(e) => setFormData({...formData, password: e.target.value})} 
              style={inputFieldStyle}
            />
          </div>

          <div style={inputGroup}>
            <label style={labelStyle}>Role</label>
            <select 
              onChange={(e) => setFormData({...formData, role: e.target.value})} 
              style={inputFieldStyle}
            >
              <option value="user">Customer</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button type="submit" style={buttonStyle}>
            Register
          </button>
        </form>

        <p style={{ marginTop: '25px', color: '#888' }}>
          Already have an account? <Link to="/login" style={{ color: '#ff6b00', textDecoration: 'none' }}>Login Here</Link>
        </p>
      </div>
    </div>
  );
};

// --- STYLES (Matching Login for consistency) ---
const containerStyle = { display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '80vh' };
const registerCardStyle = { backgroundColor: '#1a1a1a', padding: '50px', borderRadius: '15px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)', width: '100%', maxWidth: '400px', textAlign: 'center', border: '1px solid #333' };
const inputGroup = { textAlign: 'left', display: 'flex', flexDirection: 'column', gap: '8px' };
const labelStyle = { color: '#ccc', fontSize: '0.9rem', fontWeight: 'bold' };
const inputFieldStyle = { padding: '12px', backgroundColor: '#000', color: '#fff', border: '1px solid #444', borderRadius: '5px', fontSize: '1rem' };
const buttonStyle = { backgroundColor: '#ff6b00', color: '#fff', padding: '12px', border: 'none', borderRadius: '5px', fontSize: '1.1rem', fontWeight: 'bold', cursor: 'pointer' };

export default Register;