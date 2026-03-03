import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

const About = ({ user, aboutData, setAboutData, theme }) => {
  const isDark = theme === 'dark';
  const [isEditing, setIsEditing] = useState(false);

  // --- DEFAULT DATA (If local storage doesn't have the new fields yet) ---
  const defaultData = {
    heroTitle: aboutData.heroTitle || "ABOUT GRIP-IT",
    heroSubtitle: aboutData.heroSubtitle || "Driven by Performance, Defined by Quality.",
    storyTitle: aboutData.storyTitle || "Our Journey",
    text: aboutData.text || "Founded with a passion for the open road, Grip-It is your ultimate destination for premium bike accessories.",
    imageUrl: aboutData.imageUrl || "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1600&q=80",
    cards: aboutData.cards || [
      { title: "Safety First", desc: "We provide MIPS-certified helmets and top-grade safety lights for every rider.", img: "https://images.unsplash.com/photo-1596435607593-9c87d6560942?auto=format&fit=crop&w=500&q=80" },
      { title: "Pro-Grade Gear", desc: "Premium carbon fiber parts and high-performance components for your dream build.", img: "https://images.unsplash.com/photo-1557053910-d9eabe105810?auto=format&fit=crop&w=500&q=80" },
      { title: "Rider's Hub", desc: "More than just a shop—join our local cycling clubs and weekend group rides.", img: "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80" }
    ],
    ctaTitle: aboutData.ctaTitle || "Found Your Inspiration?",
    ctaSubtitle: aboutData.ctaSubtitle || "Shop our exclusive collection of pro-bike accessories."
  };

  const [tempData, setTempData] = useState(defaultData);

  // Sync temp data if aboutData changes from outside
  useEffect(() => {
    setTempData(defaultData);
  }, [aboutData]);

  // --- GENERIC IMAGE UPLOAD HANDLER ---
  const handleImageUpload = (e, field, cardIndex = null) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        if (cardIndex !== null) {
          const newCards = [...tempData.cards];
          newCards[cardIndex].img = reader.result;
          setTempData({ ...tempData, cards: newCards });
        } else {
          setTempData({ ...tempData, [field]: reader.result });
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    setAboutData(tempData);
    setIsEditing(false);
    alert('About Page Content Updated Successfully!');
  };

  // Styles
  const cardStyle = {
    backgroundColor: isDark ? '#1a1a1a' : '#ffffff',
    color: isDark ? '#ccc' : '#444',
    padding: '25px',
    borderRadius: '15px',
    textAlign: 'center',
    boxShadow: isDark ? 'none' : '0 10px 20px rgba(0,0,0,0.05)',
    border: isDark ? '1px solid #333' : '1px solid #eee'
  };

  const imgGridStyle = { width: '100%', height: '200px', objectFit: 'cover', borderRadius: '10px', marginBottom: '20px' };
  const inputStyle = { width: '100%', padding: '10px', marginBottom: '10px', background: isDark ? '#111' : '#fff', color: isDark ? '#fff' : '#000', border: '1px solid #444', borderRadius: '5px' };

  return (
    <div style={{ maxWidth: '1100px', margin: 'auto', padding: '40px 20px' }}>
      
      {/* --- ADMIN PANEL (FULL CONTENT EDITOR) --- */}
      {user?.role === 'admin' && (
        <div style={{ marginBottom: '50px', backgroundColor: isDark ? '#1a1a1a' : '#f9f9f9', padding: '25px', borderRadius: '12px', border: '2px solid #ff6b00' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px' }}>
            <h3 style={{ color: '#ff6b00', margin: 0 }}>⚙️ Admin: Edit About Page</h3>
            <button onClick={() => isEditing ? handleSave() : setIsEditing(true)} className="btn-primary" style={{ backgroundColor: isEditing ? '#28a745' : '#ff6b00' }}>
              {isEditing ? 'Save All Changes' : 'Enable Editing'}
            </button>
          </div>

          {isEditing && (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              
              {/* Top Section Edits */}
              <div style={{ padding: '15px', border: '1px solid #444', borderRadius: '8px' }}>
                <h4 style={{ color: '#ff6b00', marginTop: 0 }}>1. Hero & Story Text</h4>
                <label>Hero Title:</label>
                <input type="text" value={tempData.heroTitle} onChange={(e) => setTempData({...tempData, heroTitle: e.target.value})} style={inputStyle} />
                <label>Hero Subtitle:</label>
                <input type="text" value={tempData.heroSubtitle} onChange={(e) => setTempData({...tempData, heroSubtitle: e.target.value})} style={inputStyle} />
                <label>Story Title:</label>
                <input type="text" value={tempData.storyTitle} onChange={(e) => setTempData({...tempData, storyTitle: e.target.value})} style={inputStyle} />
                <label>Story Details:</label>
                <textarea value={tempData.text} onChange={(e) => setTempData({...tempData, text: e.target.value})} rows="4" style={inputStyle} />
                <label>Story Image Upload:</label>
                <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, 'imageUrl')} style={{ color: isDark ? '#fff' : '#000', display: 'block', marginTop: '5px' }} />
              </div>

              {/* Cards Edits */}
              <div style={{ padding: '15px', border: '1px solid #444', borderRadius: '8px' }}>
                <h4 style={{ color: '#ff6b00', marginTop: 0 }}>2. Feature Cards</h4>
                {tempData.cards.map((card, index) => (
                  <div key={index} style={{ marginBottom: '15px', paddingBottom: '10px', borderBottom: index !== 2 ? '1px dashed #555' : 'none' }}>
                    <strong>Card {index + 1}</strong>
                    <input type="text" value={card.title} onChange={(e) => { const newCards = [...tempData.cards]; newCards[index].title = e.target.value; setTempData({...tempData, cards: newCards}); }} style={{...inputStyle, marginTop: '5px'}} placeholder="Card Title" />
                    <textarea value={card.desc} onChange={(e) => { const newCards = [...tempData.cards]; newCards[index].desc = e.target.value; setTempData({...tempData, cards: newCards}); }} rows="2" style={inputStyle} placeholder="Card Description" />
                    <input type="file" accept="image/*" onChange={(e) => handleImageUpload(e, null, index)} style={{ color: isDark ? '#fff' : '#000', fontSize: '0.8rem' }} />
                  </div>
                ))}
              </div>

              {/* CTA Edits */}
              <div style={{ padding: '15px', border: '1px solid #444', borderRadius: '8px' }}>
                <h4 style={{ color: '#ff6b00', marginTop: 0 }}>3. Call to Action (Bottom)</h4>
                <label>CTA Title:</label>
                <input type="text" value={tempData.ctaTitle} onChange={(e) => setTempData({...tempData, ctaTitle: e.target.value})} style={inputStyle} />
                <label>CTA Subtitle:</label>
                <input type="text" value={tempData.ctaSubtitle} onChange={(e) => setTempData({...tempData, ctaSubtitle: e.target.value})} style={inputStyle} />
              </div>

            </div>
          )}
        </div>
      )}

      {/* --- DISPLAY AREA --- */}
      
      {/* 1. HERO SECTION */}
      <div style={{ textAlign: 'center', marginBottom: '60px' }}>
        <h1 style={{ color: '#ff6b00', fontSize: '3rem', fontWeight: 'bold' }}>{defaultData.heroTitle}</h1>
        <p style={{ fontSize: '1.2rem', color: '#888' }}>{defaultData.heroSubtitle}</p>
      </div>

      {/* 2. MAIN STORY */}
      <div style={{ display: 'flex', flexDirection: 'row', gap: '50px', alignItems: 'center', marginBottom: '100px', flexWrap: 'wrap' }}>
        <div style={{ flex: '1', minWidth: '320px' }}>
          <img src={defaultData.imageUrl} alt="Grip-It Journey" style={{ width: '100%', borderRadius: '20px', boxShadow: '0 20px 40px rgba(0,0,0,0.3)' }} />
        </div>
        <div style={{ flex: '1', minWidth: '320px' }}>
          <h2 style={{ color: isDark ? '#fff' : '#ff6b00', fontSize: '2.2rem' }}>{defaultData.storyTitle}</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8' }}>{defaultData.text}</p>
        </div>
      </div>

      {/* 3. FEATURE CARDS */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px', marginBottom: '80px' }}>
        {defaultData.cards.map((card, index) => (
          <div key={index} style={cardStyle}>
            <img src={card.img} alt={card.title} style={imgGridStyle} />
            <h3 style={{ color: '#ff6b00' }}>{card.title}</h3>
            <p>{card.desc}</p>
          </div>
        ))}
      </div>

      {/* 4. CALL TO ACTION */}
      <div style={{ textAlign: 'center', padding: '60px 20px', backgroundColor: '#ff6b00', borderRadius: '25px', color: '#fff' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '15px' }}>{defaultData.ctaTitle}</h2>
        <p style={{ fontSize: '1.2rem', marginBottom: '30px' }}>{defaultData.ctaSubtitle}</p>
        <Link to="/products">
          <button style={{ backgroundColor: '#fff', color: '#ff6b00', border: 'none', padding: '15px 45px', borderRadius: '50px', fontWeight: 'bold', fontSize: '1.2rem', cursor: 'pointer' }}>
            Explore Products
          </button>
        </Link>
      </div>

    </div>
  );
};

export default About;