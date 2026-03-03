import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';

const Profile = ({ user, setUser, theme }) => {
  const navigate = useNavigate();
  const isDark = theme === 'dark';
  const [myOrders, setMyOrders] = useState([]);

  // --- Fetch User's Orders ---
  useEffect(() => {
    if (user && user.role !== 'admin') {
      const allOrders = JSON.parse(localStorage.getItem('gripItOrders')) || [];
      // Filter orders where the email matches the logged-in user's email
      const filteredOrders = allOrders.filter(order => order.email === user.email);
      // Sort orders by date (newest first)
      const sortedOrders = filteredOrders.reverse(); 
      setMyOrders(sortedOrders);
    }
  }, [user]);

  // --- SECURITY CHECK (If not logged in) ---
  if (!user) {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2 style={{ color: '#dc3545' }}>Please Login</h2>
        <p style={{ color: isDark ? '#aaa' : '#666' }}>You need to login to view your profile.</p>
        <button onClick={() => navigate('/login')} style={btnPrimary}>Go to Login</button>
      </div>
    );
  }

  // --- LOGOUT LOGIC ---
  const handleLogout = () => {
    if (window.confirm("Are you sure you want to logout?")) {
      setUser(null); // Clear user state
      localStorage.removeItem('gripItCurrentUser'); // Clear session from storage
      navigate('/'); // Redirect to home
    }
  };

  // --- STATUS BADGE COLOR ---
  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return '#ffc107'; // Yellow
      case 'Shipped': return '#007bff'; // Blue
      case 'Delivered': return '#28a745'; // Green
      case 'Cancelled': return '#dc3545'; // Red
      default: return '#6c757d'; // Gray
    }
  };

  return (
    <div style={{ maxWidth: '900px', margin: 'auto', padding: '20px' }}>
      
      {/* --- PROFILE HEADER --- */}
      <div style={{ 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        backgroundColor: isDark ? '#1a1a1a' : '#f9f9f9', 
        padding: '30px', 
        borderRadius: '15px', 
        border: '1px solid #ff6b00',
        marginBottom: '40px',
        flexWrap: 'wrap',
        gap: '20px'
      }}>
        <div>
          <h2 style={{ margin: '0 0 10px 0', fontSize: '2.5rem', color: isDark ? '#fff' : '#000' }}>
            {user.role === 'admin' ? '👑 Admin Dashboard' : '👤 My Profile'}
          </h2>
          <p style={{ margin: '5px 0', color: '#888', fontSize: '1.2rem' }}>
            Name: <strong style={{ color: isDark ? '#ddd' : '#333' }}>{user.username || user.name}</strong>
          </p>
          <p style={{ margin: '5px 0', color: '#888', fontSize: '1.1rem' }}>
            Email: <strong style={{ color: isDark ? '#ddd' : '#333' }}>{user.email}</strong>
          </p>
        </div>
        <button onClick={handleLogout} style={{ backgroundColor: '#dc3545', color: '#fff', border: 'none', padding: '10px 25px', borderRadius: '5px', fontWeight: 'bold', fontSize: '1.1rem', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      {/* --- CONDITIONAL RENDERING: ADMIN vs CUSTOMER --- */}
      
      {user.role === 'admin' ? (
        
        /* === ADMIN VIEW === */
        <div>
          <h3 style={{ color: '#ff6b00', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Quick Access</h3>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
            
            <Link to="/orders" style={{ textDecoration: 'none' }}>
              <div style={adminCardStyle}>
                <h2 style={{ margin: 0 }}>📦 Manage Orders</h2>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Update shipping status</p>
              </div>
            </Link>
            
            <Link to="/messages" style={{ textDecoration: 'none' }}>
              <div style={adminCardStyle}>
                <h2 style={{ margin: 0 }}>✉️ View Messages</h2>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>Read customer queries</p>
              </div>
            </Link>

            <Link to="/users" style={{ textDecoration: 'none' }}>
              <div style={adminCardStyle}>
                <h2 style={{ margin: 0 }}>👥 Manage Users</h2>
                <p style={{ color: '#aaa', fontSize: '0.9rem' }}>View registered accounts</p>
              </div>
            </Link>

          </div>
        </div>

      ) : (

        /* === CUSTOMER VIEW (ORDER HISTORY) === */
        <div>
          <h3 style={{ color: '#ff6b00', borderBottom: '1px solid #333', paddingBottom: '10px', fontSize: '1.8rem' }}>
            🛍️ My Orders ({myOrders.length})
          </h3>
          
          {myOrders.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '40px', backgroundColor: isDark ? '#111' : '#f1f1f1', borderRadius: '10px', marginTop: '20px' }}>
              <h4 style={{ color: '#888' }}>You haven't placed any orders yet.</h4>
              <Link to="/products">
                <button style={{ ...btnPrimary, marginTop: '15px' }}>Start Shopping</button>
              </Link>
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', marginTop: '20px' }}>
              {myOrders.map((order, index) => (
                <div key={index} style={{ 
                  backgroundColor: isDark ? '#1a1a1a' : '#fff', 
                  border: isDark ? '1px solid #333' : '1px solid #ddd', 
                  borderRadius: '10px', 
                  padding: '20px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  flexWrap: 'wrap',
                  gap: '15px'
                }}>
                  
                  {/* Order Info */}
                  <div>
                    <h4 style={{ margin: '0 0 10px 0', color: isDark ? '#fff' : '#000' }}>Order ID: <span style={{ color: '#ff6b00' }}>{order.id}</span></h4>
                    <p style={{ margin: '5px 0', color: '#888' }}>Date: {order.date}</p>
                    <p style={{ margin: '5px 0', color: '#888' }}>Items: {order.items}</p>
                    <p style={{ margin: '5px 0', fontSize: '1.2rem', fontWeight: 'bold', color: isDark ? '#fff' : '#000' }}>
                      Total: ₹{order.total.toLocaleString()}
                    </p>
                  </div>

                  {/* Order Status */}
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ margin: '0 0 10px 0', color: '#888', fontSize: '0.9rem' }}>Status</p>
                    <span style={{ 
                      backgroundColor: getStatusColor(order.status), 
                      color: '#fff', 
                      padding: '8px 15px', 
                      borderRadius: '50px', 
                      fontWeight: 'bold',
                      fontSize: '1rem'
                    }}>
                      {order.status}
                    </span>
                  </div>

                </div>
              ))}
            </div>
          )}
        </div>
      )}

    </div>
  );
};

// --- COMMON STYLES ---
const btnPrimary = {
  backgroundColor: '#ff6b00', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold'
};

const adminCardStyle = {
  backgroundColor: '#111', padding: '25px', borderRadius: '10px', border: '1px solid #333', textAlign: 'center', color: '#fff', transition: '0.3s', cursor: 'pointer'
};

export default Profile;