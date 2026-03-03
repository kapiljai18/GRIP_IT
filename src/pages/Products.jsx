import React, { useState } from 'react';

const Products = ({ user, products = [], setProducts, cart, setCart, reviews = [], setReviews, theme }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null); 
  const [userRating, setUserRating] = useState(5);
  const [userComment, setUserComment] = useState('');

  // Admin CRUD states
  const [isAdding, setIsAdding] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [newProduct, setNewProduct] = useState({ name: '', price: '', imageUrl: '' });

  const isDark = theme === 'dark';

  // --- CART LOGIC (Increments quantity in background) ---
  const handleAddToCart = (product) => {
    const existingItem = cart.find(item => item.id === product.id);
    if (existingItem) {
      setCart(cart.map(item => 
        item.id === product.id ? { ...item, quantity: (item.quantity || 1) + 1 } : item
      ));
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  // --- IMAGE UPLOAD HANDLER ---
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewProduct({ ...newProduct, imageUrl: reader.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // --- ADMIN ACTIONS ---
  const handleEditClick = (product) => {
    setEditingId(product.id);
    setIsAdding(true);
    setNewProduct({ name: product.name, price: product.price, imageUrl: product.imageUrl });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    const updatedProducts = products.map((p) =>
      p.id === editingId ? { ...newProduct, id: editingId, price: parseFloat(newProduct.price) } : p
    );
    setProducts(updatedProducts);
    setEditingId(null);
    setIsAdding(false);
    setNewProduct({ name: '', price: '', imageUrl: '' });
    alert("Product updated successfully!");
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    setProducts([...products, { ...newProduct, id: Date.now(), price: parseFloat(newProduct.price) }]);
    setNewProduct({ name: '', price: '', imageUrl: '' });
    setIsAdding(false);
    alert("Product added successfully!");
  };

  const handleDelete = (id) => {
    if (window.confirm("Delete this product?")) {
      setProducts(products.filter(p => p.id !== id));
    }
  };

  // --- REVIEW LOGIC ---
  const handleAddReview = (e) => {
    e.preventDefault();
    if (!user) { alert("Please login to submit a review!"); return; }
    const reviewObj = {
      id: Date.now(),
      productId: selectedProduct.id,
      username: user.username || user.name || "Anonymous",
      rating: userRating,
      comment: userComment,
      date: new Date().toLocaleDateString()
    };
    setReviews([...reviews, reviewObj]);
    setUserComment('');
    setUserRating(5);
    alert("Thank you for your review!");
  };

  const getProductReviews = (pid) => reviews.filter(r => r.productId === pid);

  const calculateAvg = (pid) => {
    const pReviews = getProductReviews(pid);
    if (pReviews.length === 0) return "No ratings";
    const total = pReviews.reduce((sum, r) => sum + r.rating, 0);
    return (total / pReviews.length).toFixed(1) + " ⭐";
  };

  const cardStyle = {
    backgroundColor: isDark ? '#1a1a1a' : '#fff',
    color: isDark ? '#fff' : '#000',
    borderRadius: '12px',
    border: isDark ? '1px solid #333' : '1px solid #ddd',
    overflow: 'hidden',
    transition: '0.3s'
  };

  const inputStyle = { 
    padding: '10px', 
    borderRadius: '5px', 
    border: '1px solid #444', 
    backgroundColor: isDark ? '#111' : '#fff', 
    color: isDark ? '#fff' : '#000' 
  };

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px', alignItems: 'center' }}>
        <h2 style={{ borderBottom: '2px solid #ff6b00' }}>Bike Gear Inventory</h2>
        {user?.role === 'admin' && (
          <button 
            onClick={() => {
              setIsAdding(!isAdding);
              setEditingId(null);
              setNewProduct({ name: '', price: '', imageUrl: '' });
            }} 
            className="btn-primary"
          >
            {isAdding ? 'Close Form' : '+ Add Product'}
          </button>
        )}
      </div>

      {/* Admin Form */}
      {isAdding && (
        <div style={{ backgroundColor: isDark ? '#1a1a1a' : '#f0f0f0', padding: '20px', borderRadius: '10px', marginBottom: '30px', border: '1px solid #ff6b00' }}>
          <h3>{editingId ? 'Edit Product' : 'Add New Product'}</h3>
          <form onSubmit={editingId ? handleUpdateProduct : handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
              <input type="text" placeholder="Product Name" required value={newProduct.name} onChange={e => setNewProduct({...newProduct, name: e.target.value})} style={{...inputStyle, flex: 1}} />
              <input type="number" placeholder="Price (₹)" required value={newProduct.price} onChange={e => setNewProduct({...newProduct, price: e.target.value})} style={{...inputStyle, flex: 1}} />
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '20px', flexWrap: 'wrap' }}>
              <div style={{ flex: 1 }}>
                <label style={{ display: 'block', marginBottom: '5px', fontSize: '0.9rem', color: isDark ? '#aaa' : '#666' }}>Upload Image:</label>
                <input type="file" accept="image/*" onChange={handleFileChange} style={{ color: isDark ? '#fff' : '#000' }} />
              </div>
              {newProduct.imageUrl && (
                <img src={newProduct.imageUrl} alt="preview" style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '5px', border: '1px solid #ff6b00' }} />
              )}
            </div>
            <div style={{ display: 'flex', gap: '10px' }}>
              <button type="submit" className="btn-primary" style={{ flex: 1 }}>{editingId ? 'Update' : 'Save'}</button>
              <button type="button" onClick={() => {setEditingId(null); setIsAdding(false);}} style={{background: '#555', color: '#fff', border: 'none', padding: '10px 20px', borderRadius: '5px'}}>Cancel</button>
            </div>
          </form>
        </div>
      )}

      {/* Search bar */}
      <input 
        type="text" 
        placeholder="Search gear..." 
        value={searchTerm} 
        onChange={(e) => setSearchTerm(e.target.value)} 
        style={{ ...inputStyle, width: '100%', marginBottom: '30px', display: 'block' }} 
      />

      {/* Product Grid */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '20px' }}>
        {products.filter(p => p.name.toLowerCase().includes(searchTerm.toLowerCase())).map(product => (
          <div key={product.id} style={cardStyle}>
            <img src={product.imageUrl} alt={product.name} style={{ width: '100%', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '15px' }}>
              <h3>{product.name}</h3>
              {/* Changed $ to ₹ here */}
              <p style={{ color: '#ff6b00', fontWeight: 'bold' }}>₹{product.price}</p>
              <p style={{ fontSize: '0.8rem', color: '#888' }}>Avg Rating: {calculateAvg(product.id)}</p>
              
              <div style={{ display: 'flex', gap: '5px', marginTop: '10px', flexWrap: 'wrap' }}>
                <button onClick={() => setSelectedProduct(product)} style={{ flex: 1, padding: '8px', cursor: 'pointer' }}>Reviews</button>
                
                {user?.role === 'admin' ? (
                  <>
                    <button onClick={() => handleEditClick(product)} style={{ backgroundColor: '#ffc107', color: '#000', border: 'none', padding: '8px', borderRadius: '4px', flex: 1 }}>Edit</button>
                    <button onClick={() => handleDelete(product.id)} style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '8px', borderRadius: '4px', flex: 1 }}>Delete</button>
                  </>
                ) : (
                  <button onClick={() => {handleAddToCart(product); alert(`${product.name} added to cart!`);}} className="btn-primary" style={{ flex: 1 }}>
                    Add to Cart
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Review Modal Logic */}
      {selectedProduct && (
        <div style={modalOverlay}>
          <div style={{ ...modalContent, backgroundColor: isDark ? '#222' : '#fff', color: isDark ? '#fff' : '#000' }}>
            <h3>Reviews: {selectedProduct.name}</h3>
            <div style={{ maxHeight: '250px', overflowY: 'auto', textAlign: 'left', margin: '15px 0' }}>
              {getProductReviews(selectedProduct.id).length === 0 ? <p>No reviews yet.</p> : 
                getProductReviews(selectedProduct.id).map(r => (
                  <div key={r.id} style={{ borderBottom: '1px solid #444', padding: '10px 0' }}>
                    <strong>{r.username}</strong> <span style={{ color: '#ffea00' }}>{"⭐".repeat(r.rating)}</span>
                    <p style={{ margin: '5px 0', fontSize: '0.9rem' }}>{r.comment}</p>
                    <small style={{ color: '#888' }}>{r.date}</small>
                  </div>
                ))
              }
            </div>
            {user && user.role !== 'admin' && (
              <form onSubmit={handleAddReview} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <select value={userRating} onChange={e => setUserRating(Number(e.target.value))} style={{...inputStyle, backgroundColor: '#222'}}>
                  {[5,4,3,2,1].map(num => <option key={num} value={num}>{num} Stars</option>)}
                </select>
                <textarea placeholder="Write experience..." value={userComment} onChange={e => setUserComment(e.target.value)} required style={{...inputStyle, backgroundColor: '#222'}} />
                <button type="submit" className="btn-primary">Submit Review</button>
              </form>
            )}
            <button onClick={() => setSelectedProduct(null)} style={{ marginTop: '15px', color: '#ff6b00', cursor: 'pointer' }}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
};

const modalOverlay = { position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', backgroundColor: 'rgba(0,0,0,0.8)', display: 'flex', justifyContent: 'center', alignItems: 'center', zIndex: 1000 };
const modalContent = { padding: '30px', borderRadius: '15px', width: '90%', maxWidth: '500px', textAlign: 'center' };

export default Products;