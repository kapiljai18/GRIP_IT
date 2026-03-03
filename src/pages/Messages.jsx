import React from 'react';
import { useNavigate } from 'react-router-dom';

const Messages = ({ messages, setMessages, user }) => {
  const navigate = useNavigate();

  // Security check
  if (user?.role !== 'admin') {
    return <h2 style={{ textAlign: 'center', color: 'red' }}>Access Denied!</h2>;
  }

  const deleteMessage = (id) => {
    setMessages(messages.filter(msg => msg.id !== id));
  };

  return (
    <div style={{ padding: '20px' }}>
      <h2 style={{ color: '#ff6b00', borderBottom: '2px solid #ff6b00', paddingBottom: '10px' }}>Customer Inquiries ({messages.length})</h2>
      
      {messages.length === 0 ? (
        <p style={{ color: '#aaa', marginTop: '20px' }}>No new messages.</p>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px', marginTop: '20px' }}>
          {messages.map((msg) => (
            <div key={msg.id} style={{ backgroundColor: '#222', padding: '20px', borderRadius: '8px', borderLeft: '5px solid #ff6b00' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', color: '#aaa', fontSize: '0.8rem' }}>
                <span>From: <strong>{msg.name}</strong> ({msg.email})</span>
                <span>Received: {msg.date}</span>
              </div>
              <p style={{ marginTop: '15px', fontSize: '1.1rem', color: '#eee' }}>"{msg.query}"</p>
              <button onClick={() => deleteMessage(msg.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '4px', cursor: 'pointer', marginTop: '10px' }}>Delete Message</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Messages;    