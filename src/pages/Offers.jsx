import React, { useState } from 'react';

const Offers = ({ user, offers, setOffers }) => {
  // Adding state
  const [newTitle, setNewTitle] = useState('');
  const [newDiscount, setNewDiscount] = useState('');
  const [newDesc, setNewDesc] = useState('');
  const [newImage, setNewImage] = useState(null);

  // Editing state
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDiscount, setEditDiscount] = useState('');
  const [editDesc, setEditDesc] = useState('');
  const [editImage, setEditImage] = useState(null);

  const handleImageUpload = (e, setImageState) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImageState(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAddOffer = (e) => {
    e.preventDefault();
    const newOffer = {
      id: Date.now(),
      title: newTitle,
      discount: newDiscount,
      desc: newDesc,
      imageUrl: newImage || 'https://images.unsplash.com/photo-1541625602330-2277a4c46182?auto=format&fit=crop&w=400&q=80'
    };
    setOffers([...offers, newOffer]);
    setNewTitle(''); setNewDiscount(''); setNewDesc(''); setNewImage(null);
    e.target.reset();
  };

  const handleDelete = (id) => {
    setOffers(offers.filter(offer => offer.id !== id));
  };

  // Start Editing
  const startEditing = (offer) => {
    setEditingId(offer.id);
    setEditTitle(offer.title);
    setEditDiscount(offer.discount);
    setEditDesc(offer.desc);
    setEditImage(offer.imageUrl);
  };

  // Save Edits
  const saveEdit = (id) => {
    const updatedOffers = offers.map(offer => 
      offer.id === id 
        ? { ...offer, title: editTitle, discount: editDiscount, desc: editDesc, imageUrl: editImage } 
        : offer
    );
    setOffers(updatedOffers);
    setEditingId(null);
  };

  return (
    <div style={{ maxWidth: '900px', margin: 'auto', padding: '20px' }}>
      <h2 style={{ color: '#ff6b00', borderBottom: '2px solid #ff6b00', paddingBottom: '10px', textAlign: 'center' }}>Current Offers</h2>
      
      {/* Admin Add Offer Form */}
      {user?.role === 'admin' && (
        <div style={{ backgroundColor: '#222', padding: '20px', borderRadius: '8px', marginBottom: '30px', border: '1px solid #ff6b00' }}>
          <h3 style={{ color: '#ff6b00', marginTop: 0 }}>Create New Offer</h3>
          <form onSubmit={handleAddOffer} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', gap: '10px' }}>
              <input type="text" placeholder="Offer Title" required value={newTitle} onChange={e => setNewTitle(e.target.value)} style={{ ...inputStyle, flex: 2 }} />
              <input type="text" placeholder="Discount" required value={newDiscount} onChange={e => setNewDiscount(e.target.value)} style={{ ...inputStyle, flex: 1 }} />
            </div>
            <textarea placeholder="Offer Description" required value={newDesc} onChange={e => setNewDesc(e.target.value)} rows="3" style={inputStyle}></textarea>
            <div>
              <label style={{ fontSize: '0.8rem', color: '#aaa', display: 'block' }}>Upload Promotional Image:</label>
              <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setNewImage)} style={{ color: '#fff' }} />
            </div>
            <button type="submit" className="btn-primary" style={{ backgroundColor: '#28a745' }}>Publish Offer</button>
          </form>
        </div>
      )}

      {/* Offers List */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {offers.map(offer => (
          <div key={offer.id} style={{ display: 'flex', alignItems: 'center', backgroundColor: '#222', borderRadius: '8px', overflow: 'hidden', borderLeft: '5px solid #ff6b00' }}>
            
            {editingId === offer.id ? (
              <div style={{ padding: '20px', width: '100%', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input type="text" value={editTitle} onChange={e => setEditTitle(e.target.value)} style={inputStyle} />
                <input type="text" value={editDiscount} onChange={e => setEditDiscount(e.target.value)} style={inputStyle} />
                <textarea value={editDesc} onChange={e => setEditDesc(e.target.value)} rows="2" style={inputStyle}></textarea>
                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, setEditImage)} style={{ color: '#fff' }} />
                <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
                  <button onClick={() => saveEdit(offer.id)} className="btn-primary" style={{ backgroundColor: '#28a745' }}>Save</button>
                  <button onClick={() => setEditingId(null)} className="btn-danger" style={{ backgroundColor: '#555' }}>Cancel</button>
                </div>
              </div>
            ) : (
              <>
                <img src={offer.imageUrl} alt="Promo" style={{ width: '200px', height: '100%', minHeight: '150px', objectFit: 'cover' }} />
                <div style={{ padding: '20px', flex: 1 }}>
                  <h3 style={{ margin: '0 0 10px 0', fontSize: '1.5rem', color: '#fff' }}>
                    {offer.title} 
                    <span style={{ color: '#ff6b00', backgroundColor: '#111', padding: '5px 10px', borderRadius: '4px', fontSize: '1rem', float: 'right' }}>
                      {offer.discount}
                    </span>
                  </h3>
                  <p style={{ margin: 0, color: '#aaaaaa', fontSize: '1.1rem' }}>{offer.desc}</p>
                  
                  {user?.role === 'admin' && (
                    <div style={{ display: 'flex', gap: '10px', marginTop: '15px' }}>
                      <button onClick={() => startEditing(offer)} className="btn-primary" style={{ padding: '5px 15px', fontSize: '0.9rem' }}>Edit Offer</button>
                      <button onClick={() => handleDelete(offer.id)} className="btn-danger" style={{ padding: '5px 15px', fontSize: '0.9rem' }}>Delete</button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

const inputStyle = { padding: '10px', backgroundColor: '#111', color: '#fff', border: '1px solid #444', borderRadius: '4px', width: '100%', boxSizing: 'border-box' };

export default Offers;