import React, { useState, useEffect } from 'react';
import About from './About';
import Offers from './Offers';
import Products from './Products';

const Home = (props) => {
  const { user, theme } = props;
  const isDark = theme === 'dark';

  // --- DEFAULT SLIDES ---
  const defaultSlides = [
    {
      image: "https://images.unsplash.com/photo-1532298229144-0ec0c57515c7?auto=format&fit=crop&w=1600&q=80",
      title: "GEAR UP. RIDE HARD.",
      subtitle: "Professional grade bike accessories for the ultimate riding experience."
    },
    {
      image: "https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1600&q=80",
      title: "SAFETY FIRST.",
      subtitle: "Premium MIPS helmets and high-visibility LED gear."
    },
    {
      image: "https://images.unsplash.com/photo-1485965120184-e220f721d03e?auto=format&fit=crop&w=1600&q=80",
      title: "PRO-LEVEL COMPONENTS.",
      subtitle: "Upgrade your build with carbon-fiber parts and hydraulic brakes."
    }
  ];

  // --- SLIDER STATE (Saved in Local Storage) ---
  const [slides, setSlides] = useState(() => {
    const saved = localStorage.getItem('gripItHeroSlides');
    return saved ? JSON.parse(saved) : defaultSlides;
  });

  useEffect(() => {
    localStorage.setItem('gripItHeroSlides', JSON.stringify(slides));
  }, [slides]);

  const [currentSlide, setCurrentSlide] = useState(0);
  
  // --- ADMIN EDIT STATES ---
  const [isEditingHero, setIsEditingHero] = useState(false);
  const [tempSlides, setTempSlides] = useState(slides);

  // --- AUTO SLIDE LOGIC ---
  useEffect(() => {
    if (isEditingHero) return; // Pause slider when admin is editing
    const slideInterval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide === slides.length - 1 ? 0 : prevSlide + 1));
    }, 4000);
    return () => clearInterval(slideInterval);
  }, [slides.length, isEditingHero]);

  // --- ADMIN FUNCTIONS ---
  const handleImageUpload = (index, e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        const newSlides = [...tempSlides];
        newSlides[index].image = reader.result;
        setTempSlides(newSlides);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSlideChange = (index, field, value) => {
    const newSlides = [...tempSlides];
    newSlides[index][field] = value;
    setTempSlides(newSlides);
  };

  const handleSaveHero = () => {
    setSlides(tempSlides);
    setIsEditingHero(false);
    alert("Hero Slider updated successfully!");
  };

  const nextSlide = () => setCurrentSlide(currentSlide === slides.length - 1 ? 0 : currentSlide + 1);
  const prevSlide = () => setCurrentSlide(currentSlide === 0 ? slides.length - 1 : currentSlide - 1);

  // Styles
  const inputStyle = {
    width: '100%', padding: '10px', margin: '5px 0', borderRadius: '5px', 
    border: '1px solid #444', backgroundColor: isDark ? '#111' : '#fff', color: isDark ? '#fff' : '#000'
  };

  return (
    <div>
      {/* --- ADMIN EDIT PANEL FOR SLIDER --- */}
      {user?.role === 'admin' && (
        <div style={{ marginBottom: '20px', backgroundColor: isDark ? '#1a1a1a' : '#f0f0f0', padding: '20px', borderRadius: '10px', border: '1px solid #ff6b00' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, color: '#ff6b00' }}>Admin: Manage Hero Slider</h3>
            <button onClick={() => { setIsEditingHero(!isEditingHero); setTempSlides(slides); }} className="btn-primary">
              {isEditingHero ? 'Cancel' : 'Edit Slider'}
            </button>
          </div>

          {isEditingHero && (
            <div style={{ marginTop: '20px', display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
              {tempSlides.map((slide, index) => (
                <div key={index} style={{ backgroundColor: isDark ? '#222' : '#fff', padding: '15px', borderRadius: '8px', border: isDark ? '1px solid #333' : '1px solid #ddd' }}>
                  <h4 style={{ margin: '0 0 10px 0', color: isDark ? '#fff' : '#000' }}>Slide {index + 1}</h4>
                  
                  <label style={{ fontSize: '0.85rem', color: '#888' }}>Title:</label>
                  <input type="text" value={slide.title} onChange={(e) => handleSlideChange(index, 'title', e.target.value)} style={inputStyle} />
                  
                  <label style={{ fontSize: '0.85rem', color: '#888' }}>Subtitle:</label>
                  <textarea value={slide.subtitle} onChange={(e) => handleSlideChange(index, 'subtitle', e.target.value)} rows="2" style={inputStyle} />
                  
                  <label style={{ fontSize: '0.85rem', color: '#888', display: 'block', marginTop: '10px' }}>Upload Background Image:</label>
                  <input type="file" accept="image/*" onChange={(e) => handleImageUpload(index, e)} style={{ color: isDark ? '#fff' : '#000', margin: '10px 0' }} />
                  
                  {slide.image && <img src={slide.image} alt={`preview-${index}`} style={{ width: '100%', height: '80px', objectFit: 'cover', borderRadius: '4px', marginTop: '5px' }} />}
                </div>
              ))}
              <div style={{ gridColumn: '1 / -1', textAlign: 'right' }}>
                <button onClick={handleSaveHero} className="btn-primary" style={{ backgroundColor: '#28a745', padding: '10px 30px', fontSize: '1.1rem' }}>Save All Slides</button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* --- HERO SLIDER SECTION --- */}
      <div style={{ position: 'relative', width: '100%', height: '500px', overflow: 'hidden', borderRadius: '15px', marginBottom: '80px', boxShadow: '0 10px 30px rgba(0,0,0,0.5)' }}>
        
        {/* Images & Text */}
        {slides.map((slide, index) => (
          <div 
            key={index} 
            style={{ 
              position: 'absolute', 
              top: 0, 
              left: 0, 
              width: '100%', 
              height: '100%', 
              opacity: index === currentSlide ? 1 : 0, 
              transition: 'opacity 0.8s ease-in-out',
              backgroundImage: `linear-gradient(rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6)), url(${slide.image})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              alignItems: 'center',
              textAlign: 'center',
              padding: '20px'
            }}
          >
            <h1 style={{ fontSize: '3.5rem', color: '#ff6b00', letterSpacing: '2px', fontWeight: 'bold', margin: '0 0 15px 0', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>
              {slide.title}
            </h1>
            <p style={{ fontSize: '1.3rem', color: '#f5f5f5', maxWidth: '700px', textShadow: '1px 1px 3px rgba(0,0,0,0.8)' }}>
              {slide.subtitle}
            </p>
            <button onClick={() => window.scrollTo({ top: 800, behavior: 'smooth' })} className="btn-primary" style={{ marginTop: '30px', padding: '12px 35px', fontSize: '1.1rem', borderRadius: '30px' }}>
              Shop Now
            </button>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button onClick={prevSlide} style={{ ...arrowStyle, left: '20px' }}>&#10094;</button>
        <button onClick={nextSlide} style={{ ...arrowStyle, right: '20px' }}>&#10095;</button>

        {/* Dots/Indicators */}
        <div style={{ position: 'absolute', bottom: '20px', width: '100%', display: 'flex', justifyContent: 'center', gap: '10px' }}>
          {slides.map((_, index) => (
            <div 
              key={index} 
              onClick={() => setCurrentSlide(index)}
              style={{
                width: '12px',
                height: '12px',
                borderRadius: '50%',
                backgroundColor: index === currentSlide ? '#ff6b00' : 'rgba(255,255,255,0.5)',
                cursor: 'pointer',
                transition: '0.3s'
              }}
            />
          ))}
        </div>
      </div>

      <hr style={{ borderColor: isDark ? '#333' : '#ddd', marginBottom: '60px' }} />

      {/* ABOUT SECTION */}
      <section style={{ marginBottom: '100px' }}><About {...props} /></section>
      <hr style={{ borderColor: isDark ? '#333' : '#ddd', marginBottom: '60px' }} />

      {/* OFFERS SECTION */}
      <section style={{ marginBottom: '100px' }}><Offers {...props} /></section>
      <hr style={{ borderColor: isDark ? '#333' : '#ddd', marginBottom: '60px' }} />

      {/* PRODUCTS SECTION */}
      <section style={{ marginBottom: '100px' }}><Products {...props} /></section>
    </div>
  );
};

// Styles for the slider arrows
const arrowStyle = {
  position: 'absolute',
  top: '50%',
  transform: 'translateY(-50%)',
  backgroundColor: 'rgba(0,0,0,0.5)',
  color: 'white',
  border: 'none',
  fontSize: '2rem',
  padding: '10px 15px',
  cursor: 'pointer',
  borderRadius: '50%',
  zIndex: 10,
  transition: '0.3s'
};

export default Home;