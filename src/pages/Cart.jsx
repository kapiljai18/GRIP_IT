import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Cart = ({ cart, setCart, user, theme }) => {
  const navigate = useNavigate();
  const isDark = theme === 'dark';

  // --- LOGIC: Total Price calculation (Price * Quantity) ---
  const totalPrice = cart.reduce((total, item) => total + (item.price * (item.quantity || 1)), 0);

  const handleCheckoutClick = () => {
    if (cart.length === 0) {
      alert('Your cart is empty! Add some gear first.');
      return;
    }
    if (!user) {
      alert('You must be logged in to checkout. Redirecting...');
      navigate('/login');
    } else {
      navigate('/checkout');
    }
  };

  // --- PLUS (+): Increase Quantity ---
  const handleIncrease = (id) => {
    const updatedCart = cart.map(item =>
      item.id === id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
    );
    setCart(updatedCart);
  };

  // --- MINUS (-): Decrease Quantity ---
  const handleDecrease = (id) => {
    const existingItem = cart.find(item => item.id === id);
    if (existingItem.quantity > 1) {
      const updatedCart = cart.map(item =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item
      );
      setCart(updatedCart);
    } else {
      // If quantity is 1 and user clicks minus, remove it
      handleRemove(id);
    }
  };

  // --- REMOVE: Delete item from cart ---
  const handleRemove = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
  };

  return (
    <div style={{ maxWidth: '900px', margin: 'auto', padding: '20px' }}>
      <h2 style={{ color: '#ff6b00', borderBottom: '2px solid #ff6b00', paddingBottom: '10px' }}>
        Your Shopping Cart ({cart.length} Unique Items)
      </h2>
      
      {cart.length === 0 ? (
        <div style={{ textAlign: 'center', marginTop: '40px' }}>
          <p style={{ fontSize: '1.2rem', color: '#aaaaaa' }}>Your cart is looking a bit empty.</p>
          <Link to="/products">
            <button className="btn-primary" style={{ marginTop: '15px' }}>Go to Products</button>
          </Link>
        </div>
      ) : (
        <div>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {cart.map((item) => (
              <li key={item.id} style={{ 
                backgroundColor: isDark ? '#222' : '#f9f9f9', 
                margin: '15px 0', 
                padding: '20px', 
                borderRadius: '10px', 
                display: 'flex', 
                justifyContent: 'space-between', 
                alignItems: 'center',
                border: isDark ? '1px solid #333' : '1px solid #ddd',
                flexWrap: 'wrap',
                gap: '20px'
              }}>
                
                {/* 1. LEFT: Image & Name (Takes up more space to keep center fixed) */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', flex: '2', minWidth: '250px' }}>
                  <img src={item.imageUrl} alt={item.name} style={{ width: '60px', height: '60px', borderRadius: '5px', objectFit: 'cover' }} />
                  <div>
                    <h3 style={{ margin: 0, color: isDark ? '#fff' : '#000' }}>{item.name}</h3>
                    {/* Changed to Rupees */}
                    <p style={{ margin: '5px 0', color: '#ff6b00', fontWeight: 'bold' }}>
                      ₹{item.price.toFixed(2)} per unit
                    </p>
                  </div>
                </div>

                {/* 2. MIDDLE: Perfectly Aligned Quantity Controls */}
                <div style={{ flex: '1', display: 'flex', justifyContent: 'center', minWidth: '120px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '15px', backgroundColor: '#333', padding: '5px 15px', borderRadius: '50px' }}>
                    <button onClick={() => handleDecrease(item.id)} style={qtyBtnStyle}>-</button>
                    <span style={{ color: '#fff', fontWeight: 'bold', minWidth: '20px', textAlign: 'center' }}>
                      {item.quantity || 1}
                    </span>
                    <button onClick={() => handleIncrease(item.id)} style={qtyBtnStyle}>+</button>
                  </div>
                </div>

                {/* 3. RIGHT: Subtotal & Remove Button */}
                <div style={{ flex: '1', textAlign: 'right', minWidth: '120px' }}>
                  {/* Changed to Rupees */}
                  <p style={{ margin: '0 0 10px 0', color: isDark ? '#fff' : '#000', fontWeight: 'bold', fontSize: '1.1rem' }}>
                    Subtotal: ₹{((item.price) * (item.quantity || 1)).toFixed(2)}
                  </p>
                  <button onClick={() => handleRemove(item.id)} style={{ background: 'none', border: 'none', color: '#dc3545', cursor: 'pointer', textDecoration: 'underline', fontSize: '0.9rem' }}>
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
          
          <div style={{ 
            marginTop: '30px', 
            padding: '25px', 
            backgroundColor: isDark ? '#111' : '#eee', 
            borderRadius: '12px', 
            textAlign: 'right',
            border: '1px solid #ff6b00'
          }}>
            <h2 style={{ color: isDark ? '#fff' : '#000', margin: '0 0 15px 0' }}>
              {/* Changed to Rupees */}
              Order Total: <span style={{ color: '#ff6b00' }}>₹{totalPrice.toFixed(2)}</span>
            </h2>
            
            <button onClick={handleCheckoutClick} style={{ 
              fontSize: '1.2rem', 
              padding: '12px 40px', 
              backgroundColor: '#28a745', 
              color: '#fff', 
              border: 'none', 
              borderRadius: '5px', 
              cursor: 'pointer',
              fontWeight: 'bold'
            }}>
              Proceed to Checkout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

const qtyBtnStyle = {
  background: 'none',
  border: 'none',
  color: '#ff6b00',
  fontSize: '1.5rem',
  cursor: 'pointer',
  padding: '0 10px',
  fontWeight: 'bold'
};

export default Cart;