import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Orders = ({ user, theme }) => {
  const navigate = useNavigate();
  const isDark = theme === 'dark';

  // --- ORDER STATE (Load from LocalStorage) ---
  // आता इथे डमी डेटा नाहीये. जर लोकल स्टोरेजमध्ये ऑर्डर्स नसतील, तर रिकामी ॲरे [] सेट होईल.
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('gripItOrders');
    return saved ? JSON.parse(saved) : []; 
  });

  // Save to local storage whenever orders change (Admin changing status etc)
  useEffect(() => {
    localStorage.setItem('gripItOrders', JSON.stringify(orders));
  }, [orders]);

  // --- SECURITY CHECK (Admin Only) ---
  if (!user || user.role !== 'admin') {
    return (
      <div style={{ textAlign: 'center', marginTop: '100px' }}>
        <h2 style={{ color: '#dc3545', fontSize: '2.5rem' }}>⛔ Access Denied</h2>
        <p style={{ color: isDark ? '#aaa' : '#666', fontSize: '1.2rem' }}>Only authorized administrators can view this page.</p>
        <button onClick={() => navigate('/')} className="btn-primary" style={{ marginTop: '20px', padding: '10px 20px', backgroundColor: '#ff6b00', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Go to Homepage
        </button>
      </div>
    );
  }

  // --- ACTIONS ---
  const handleStatusChange = (orderId, newStatus) => {
    const updatedOrders = orders.map(order => 
      order.id === orderId ? { ...order, status: newStatus } : order
    );
    setOrders(updatedOrders);
  };

  const handleDeleteOrder = (orderId) => {
    if (window.confirm("Are you sure you want to delete this order? This action cannot be undone.")) {
      setOrders(orders.filter(order => order.id !== orderId));
    }
  };

  // --- STYLES ---
  const getStatusColor = (status) => {
    switch(status) {
      case 'Pending': return '#ffc107'; // Yellow
      case 'Shipped': return '#007bff'; // Blue
      case 'Delivered': return '#28a745'; // Green
      case 'Cancelled': return '#dc3545'; // Red
      default: return '#6c757d'; // Gray
    }
  };

  const tableHeaderStyle = {
    padding: '15px',
    textAlign: 'left',
    backgroundColor: isDark ? '#222' : '#f8f9fa',
    color: '#ff6b00',
    borderBottom: isDark ? '2px solid #444' : '2px solid #dee2e6',
    fontWeight: 'bold'
  };

  const tableCellStyle = {
    padding: '15px',
    borderBottom: isDark ? '1px solid #333' : '1px solid #eee',
    color: isDark ? '#ddd' : '#333'
  };

  return (
    <div style={{ maxWidth: '1200px', margin: 'auto', padding: '20px' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', flexWrap: 'wrap', gap: '15px' }}>
        <h2 style={{ color: '#ff6b00', margin: 0, fontSize: '2rem' }}>📦 Order Management</h2>
        <div style={{ color: isDark ? '#aaa' : '#666', fontWeight: 'bold' }}>
          Total Orders: <span style={{ color: '#fff', backgroundColor: '#ff6b00', padding: '2px 10px', borderRadius: '15px' }}>{orders.length}</span>
        </div>
      </div>

      {/* TABLE CONTAINER */}
      <div style={{ 
        backgroundColor: isDark ? '#1a1a1a' : '#fff', 
        borderRadius: '10px', 
        overflowX: 'auto', 
        boxShadow: isDark ? '0 10px 30px rgba(0,0,0,0.5)' : '0 10px 30px rgba(0,0,0,0.05)',
        border: isDark ? '1px solid #333' : '1px solid #ddd'
      }}>
        {orders.length === 0 ? (
          <div style={{ padding: '50px', textAlign: 'center', color: isDark ? '#aaa' : '#666' }}>
            <h3 style={{ color: '#ff6b00' }}>No orders found.</h3>
            <p>Customer orders will appear here once they checkout.</p>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: '800px' }}>
            <thead>
              <tr>
                <th style={tableHeaderStyle}>Order ID</th>
                <th style={tableHeaderStyle}>Customer Details</th>
                <th style={tableHeaderStyle}>Date</th>
                <th style={tableHeaderStyle}>Amount</th>
                <th style={tableHeaderStyle}>Status</th>
                <th style={tableHeaderStyle}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id} style={{ transition: '0.2s', ':hover': { backgroundColor: isDark ? '#222' : '#f1f1f1' } }}>
                  
                  {/* Order ID */}
                  <td style={{...tableCellStyle, fontWeight: 'bold', color: isDark ? '#fff' : '#000'}}>
                    {order.id}
                  </td>
                  
                  {/* Customer Info */}
                  <td style={tableCellStyle}>
                    <div style={{ fontWeight: 'bold' }}>{order.customer}</div>
                    <div style={{ fontSize: '0.85rem', color: isDark ? '#888' : '#777' }}>{order.email}</div>
                    <div style={{ fontSize: '0.85rem', color: '#ff6b00' }}>Items: {order.items}</div>
                  </td>
                  
                  {/* Date */}
                  <td style={tableCellStyle}>{order.date}</td>
                  
                  {/* Total Amount */}
                  <td style={{...tableCellStyle, fontWeight: 'bold'}}>₹{order.total.toLocaleString()}</td>
                  
                  {/* Status Badge */}
                  <td style={tableCellStyle}>
                    <span style={{ 
                      backgroundColor: getStatusColor(order.status), 
                      color: '#fff', 
                      padding: '5px 12px', 
                      borderRadius: '50px', 
                      fontSize: '0.85rem', 
                      fontWeight: 'bold' 
                    }}>
                      {order.status}
                    </span>
                  </td>
                  
                  {/* Actions (Update & Delete) */}
                  <td style={tableCellStyle}>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <select 
                        value={order.status} 
                        onChange={(e) => handleStatusChange(order.id, e.target.value)}
                        style={{ 
                          padding: '6px', 
                          borderRadius: '5px', 
                          border: isDark ? '1px solid #555' : '1px solid #ccc',
                          backgroundColor: isDark ? '#333' : '#fff',
                          color: isDark ? '#fff' : '#000',
                          cursor: 'pointer'
                        }}
                      >
                        <option value="Pending">Pending</option>
                        <option value="Shipped">Shipped</option>
                        <option value="Delivered">Delivered</option>
                        <option value="Cancelled">Cancelled</option>
                      </select>

                      <button 
                        onClick={() => handleDeleteOrder(order.id)} 
                        style={{ 
                          backgroundColor: '#dc3545', 
                          color: '#fff', 
                          border: 'none', 
                          padding: '6px 12px', 
                          borderRadius: '5px', 
                          cursor: 'pointer',
                          fontWeight: 'bold'
                        }}
                        title="Delete Order"
                      >
                        🗑️
                      </button>
                    </div>
                  </td>

                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
};

export default Orders;