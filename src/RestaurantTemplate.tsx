import React, { useState, useEffect } from 'react';
import { Clock, MapPin, Phone, Mail, Star, ChevronLeft, ChevronRight, Menu, X, ArrowLeft } from 'lucide-react';

interface RestaurantTemplateProps {
  onBack: () => void;
}

export default function RestaurantTemplate({ onBack }: RestaurantTemplateProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeReviewIndex, setActiveReviewIndex] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const reviews = [
    {
      name: "Eleanor Vance",
      role: "Gastronome Magazine",
      stars: 5,
      comment: "L'Ambroisie captures the raw essence of wood-fired cooking. The smoked ribeye is transcendental, and the ambiance is both intimate and electric. A masterpiece."
    },
    {
      name: "Marcus Thorne",
      role: "Local Food Critic",
      stars: 5,
      comment: "A rare gem where the service matches the peerless standard of the kitchen. Every plate tells a story of local soil and seasons. Their heirloom beet salad was divine."
    },
    {
      name: "Sophia Chen",
      role: "Connoisseur Club",
      stars: 5,
      comment: "The cocktail pairings are pure alchemy. Combined with the crackle of the central hearth, L'Ambroisie delivers the most evocative dining experience in San Francisco."
    }
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      setSubscribed(true);
      setEmail('');
    }
  };

  const nextReview = () => {
    setActiveReviewIndex((prev) => (prev + 1) % reviews.length);
  };

  const prevReview = () => {
    setActiveReviewIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleScrollTo = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div style={{
      backgroundColor: '#0F0E0D',
      backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.015'/%3E%3C/svg%3E")`,
      color: '#FAF7F2',
      fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
      minHeight: '100vh',
      position: 'relative',
      overflowX: 'hidden'
    }}>
      {/* FLOATING CONTROL BAR (DEMO ENVIRONMENT) */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '40px',
        backgroundColor: '#E2D4BD',
        color: '#0F0E0D',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 1000,
        fontSize: '11px',
        fontWeight: '700',
        letterSpacing: '2px',
        borderBottom: '1px solid rgba(15, 14, 13, 0.1)',
        boxShadow: '0 4px 30px rgba(0,0,0,0.15)'
      }}>
        <span>DESIGN PREVIEW • L'AMBROISIE TEMPLATE</span>
        <button
          onClick={onBack}
          style={{
            background: '#0F0E0D',
            color: '#FAF7F2',
            border: 'none',
            padding: '4px 14px',
            cursor: 'pointer',
            fontSize: '10px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            letterSpacing: '1px',
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.8'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          <ArrowLeft size={10} />
          <span>PORTFOLIO HOME</span>
        </button>
      </div>

      {/* HEADER / NAVIGATION */}
      <header style={{
        position: 'absolute',
        top: '40px',
        left: 0,
        right: 0,
        height: '100px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 60px',
        zIndex: 100,
        boxSizing: 'border-box',
        borderBottom: '1px solid rgba(226, 212, 189, 0.08)'
      }}>
        <div style={{
          fontFamily: "'Cormorant Garamond', serif",
          fontSize: '26px',
          fontWeight: '300',
          letterSpacing: '4px',
          color: '#FAF7F2'
        }}>
          L'AMBROISIE
        </div>

        {/* Desktop Nav */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '40px'
        }} className="desktop-only">
          <button onClick={() => setMenuOpen(true)} style={{ background: 'none', border: 'none', padding: 0, cursor: 'pointer', color: '#FAF7F2', fontSize: '11px', fontWeight: '500', letterSpacing: '2px', fontFamily: 'inherit', transition: 'color 0.3s' }} onMouseEnter={(e: any) => e.currentTarget.style.color = '#E2D4BD'} onMouseLeave={(e: any) => e.currentTarget.style.color = '#FAF7F2'}>THE MENU</button>
          <a href="#about" onClick={(e) => handleScrollTo(e, 'about')} style={{ color: '#FAF7F2', textDecoration: 'none', fontSize: '11px', fontWeight: '500', letterSpacing: '2px', transition: 'color 0.3s' }} onMouseEnter={(e: any) => e.currentTarget.style.color = '#E2D4BD'} onMouseLeave={(e: any) => e.currentTarget.style.color = '#FAF7F2'}>THE STORY</a>
          <a href="#gallery" onClick={(e) => handleScrollTo(e, 'gallery')} style={{ color: '#FAF7F2', textDecoration: 'none', fontSize: '11px', fontWeight: '500', letterSpacing: '2px', transition: 'color 0.3s' }} onMouseEnter={(e: any) => e.currentTarget.style.color = '#E2D4BD'} onMouseLeave={(e: any) => e.currentTarget.style.color = '#FAF7F2'}>GALLERY</a>
          <a href="#reviews" onClick={(e) => handleScrollTo(e, 'reviews')} style={{ color: '#FAF7F2', textDecoration: 'none', fontSize: '11px', fontWeight: '500', letterSpacing: '2px', transition: 'color 0.3s' }} onMouseEnter={(e: any) => e.currentTarget.style.color = '#E2D4BD'} onMouseLeave={(e: any) => e.currentTarget.style.color = '#FAF7F2'}>REVIEWS</a>
          <a href="https://resy.com" target="_blank" rel="noopener noreferrer" style={{
            backgroundColor: 'transparent',
            color: '#E2D4BD',
            textDecoration: 'none',
            padding: '12px 24px',
            fontSize: '11px',
            fontWeight: '600',
            letterSpacing: '2px',
            border: '1px solid #E2D4BD',
            transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
          }}
          onMouseEnter={(e: any) => {
            e.currentTarget.style.backgroundColor = '#E2D4BD';
            e.currentTarget.style.color = '#0F0E0D';
          }}
          onMouseLeave={(e: any) => {
            e.currentTarget.style.backgroundColor = 'transparent';
            e.currentTarget.style.color = '#E2D4BD';
          }}>
            RESERVE A TABLE
          </a>
        </nav>

        {/* Mobile Nav Toggle */}
        <button 
          onClick={() => setMobileMenuOpen(true)}
          style={{
            display: 'none',
            background: 'none',
            border: 'none',
            color: '#FAF7F2',
            cursor: 'pointer'
          }}
          className="mobile-toggle-btn"
        >
          <Menu size={20} />
        </button>
      </header>

      {/* MOBILE MENU MODAL */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: '#0F0E0D',
          zIndex: 200,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '40px'
        }}>
          <button 
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '60px',
              right: '40px',
              background: 'none',
              border: 'none',
              color: '#FAF7F2',
              cursor: 'pointer'
            }}
          >
            <X size={24} />
          </button>
          <button onClick={() => { setMobileMenuOpen(false); setMenuOpen(true); }} style={{ background: 'none', border: 'none', color: '#FAF7F2', fontFamily: "'Cormorant Garamond', serif", fontSize: '36px', fontWeight: '300', letterSpacing: '3px', cursor: 'pointer', outline: 'none' }}>THE MENU</button>
          <a href="#about" onClick={(e) => { setMobileMenuOpen(false); handleScrollTo(e, 'about'); }} style={{ color: '#FAF7F2', textDecoration: 'none', fontFamily: "'Cormorant Garamond', serif", fontSize: '36px', fontWeight: '300', letterSpacing: '3px' }}>THE STORY</a>
          <a href="#gallery" onClick={(e) => { setMobileMenuOpen(false); handleScrollTo(e, 'gallery'); }} style={{ color: '#FAF7F2', textDecoration: 'none', fontFamily: "'Cormorant Garamond', serif", fontSize: '36px', fontWeight: '300', letterSpacing: '3px' }}>GALLERY</a>
          <a href="#reviews" onClick={(e) => { setMobileMenuOpen(false); handleScrollTo(e, 'reviews'); }} style={{ color: '#FAF7F2', textDecoration: 'none', fontFamily: "'Cormorant Garamond', serif", fontSize: '36px', fontWeight: '300', letterSpacing: '3px' }}>REVIEWS</a>
          <a href="https://resy.com" onClick={() => setMobileMenuOpen(false)} target="_blank" rel="noopener noreferrer" style={{
            color: '#E2D4BD',
            textDecoration: 'none',
            padding: '14px 40px',
            fontSize: '14px',
            fontWeight: '600',
            letterSpacing: '2px',
            border: '1px solid #E2D4BD',
            marginTop: '20px'
          }}>
            RESERVE A TABLE
          </a>
        </div>
      )}

      {/* STYLES FOR DESKTOP/MOBILE SWITCHING */}
      <style>{`
        .desktop-only { display: flex; }
        .mobile-toggle-btn { display: none; }
        @media (max-width: 992px) {
          .desktop-only { display: none !important; }
          .mobile-toggle-btn { display: block !important; }
        }
      `}</style>

      {/* 1. ABOVE THE FOLD HERO SECTION (NO SCROLLING - 100VH) */}
      <section style={{
        minHeight: '100vh',
        height: '100vh',
        maxHeight: '100vh',
        display: 'flex',
        flexDirection: 'row',
        paddingTop: '100px', // header height compensation
        boxSizing: 'border-box',
        position: 'relative',
        overflow: 'hidden'
      }}>
        {/* Left Side: Info & Brand */}
        <div style={{
          flex: '1',
          padding: '40px 80px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          zIndex: 10,
          boxSizing: 'border-box'
        }}>
          <div style={{ maxWidth: '480px' }}>
            <span className="scroll-appear-text" style={{
              color: '#E2D4BD',
              fontSize: '10px',
              fontWeight: '600',
              letterSpacing: '4px',
              textTransform: 'uppercase',
              display: 'block',
              marginBottom: '16px'
            }}>
              L'AMBROISIE • SAN FRANCISCO
            </span>
            <h1 className="scroll-appear-text" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '68px',
              fontWeight: '300',
              lineHeight: '1.05',
              margin: '0 0 24px 0',
              letterSpacing: '1px',
              color: '#FAF7F2',
              transitionDelay: '100ms'
            }}>
              Forged by Fire
            </h1>
            <p className="scroll-appear-text" style={{
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#C8C4BE',
              margin: '0 0 40px 0',
              fontWeight: '400',
              fontFamily: "'Space Grotesk', sans-serif",
              transitionDelay: '200ms'
            }}>
              Wood-fired culinary excellence in a rustic modern setting. Experience local, hand-harvested ingredients cooked over open-flame oak logs.
            </p>

            {/* Quick Details List */}
            <div className="scroll-appear-text" style={{
              display: 'flex',
              flexDirection: 'column',
              gap: '20px',
              marginBottom: '48px',
              borderTop: '1px solid rgba(226, 212, 189, 0.15)',
              paddingTop: '32px',
              transitionDelay: '300ms'
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Clock size={15} style={{ color: '#E2D4BD', flexShrink: 0 }} />
                <span style={{ fontSize: '12px', color: '#FAF7F2', fontWeight: '500', letterSpacing: '1px' }}>
                  WED – SUN | 5:00 PM – 10:00 PM
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <MapPin size={15} style={{ color: '#E2D4BD', flexShrink: 0 }} />
                <span style={{ fontSize: '12px', color: '#FAF7F2', fontWeight: '500', letterSpacing: '1px' }}>
                  842 HEARTHSTONE WAY, SAN FRANCISCO
                </span>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                <Phone size={15} style={{ color: '#E2D4BD', flexShrink: 0 }} />
                <span style={{ fontSize: '12px', color: '#FAF7F2', fontWeight: '500', letterSpacing: '1px' }}>
                  (415) 555-0198
                </span>
              </div>
            </div>

            {/* CTAs */}
            <div className="scroll-appear-text" style={{ display: 'flex', gap: '20px', alignItems: 'center', transitionDelay: '400ms' }}>
              <a href="https://resy.com" target="_blank" rel="noopener noreferrer" style={{
                backgroundColor: '#E2D4BD',
                color: '#0F0E0D',
                textDecoration: 'none',
                padding: '16px 36px',
                fontSize: '11px',
                fontWeight: '600',
                letterSpacing: '2px',
                border: '1px solid #E2D4BD',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e: any) => {
                e.currentTarget.style.backgroundColor = 'transparent';
                e.currentTarget.style.color = '#E2D4BD';
              }}
              onMouseLeave={(e: any) => {
                e.currentTarget.style.backgroundColor = '#E2D4BD';
                e.currentTarget.style.color = '#0F0E0D';
              }}>
                RESERVE ON RESY
              </a>

              <button onClick={() => setMenuOpen(true)} style={{
                border: '1px solid rgba(250, 247, 242, 0.3)',
                color: '#FAF7F2',
                background: 'none',
                padding: '16px 36px',
                fontSize: '11px',
                fontWeight: '600',
                letterSpacing: '2px',
                fontFamily: 'inherit',
                cursor: 'pointer',
                transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
              }}
              onMouseEnter={(e: any) => {
                e.currentTarget.style.borderColor = '#FAF7F2';
                e.currentTarget.style.backgroundColor = 'rgba(250, 247, 242, 0.05)';
              }}
              onMouseLeave={(e: any) => {
                e.currentTarget.style.borderColor = 'rgba(250, 247, 242, 0.3)';
                e.currentTarget.style.backgroundColor = 'transparent';
              }}>
                VIEW THE MENU
              </button>
            </div>
          </div>
        </div>

        {/* Right Side: Hero Image Container with offset frame */}
        <div style={{
          flex: '1.2',
          position: 'relative',
          height: '100%',
          overflow: 'hidden',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '60px',
          transitionDelay: '300ms'
        }} className="hero-image-container scroll-pop-box">
          <div style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            border: '1px solid rgba(226, 212, 189, 0.2)',
            padding: '15px'
          }}>
            <div style={{
              backgroundImage: "url('https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1200&q=80')",
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              width: '100%',
              height: '100%',
              transition: 'transform 10s ease-out'
            }}
            onMouseEnter={(e: any) => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseLeave={(e: any) => e.currentTarget.style.transform = 'none'}
            />
            {/* Soft dark corner vignetting */}
            <div style={{
              position: 'absolute',
              inset: 0,
              boxShadow: 'inset 0 0 100px rgba(15,14,13,0.5)',
              pointerEvents: 'none'
            }} />
          </div>
        </div>
      </section>

      {/* Responsive adjustments for stacking fold */}
      <style>{`
        @media (max-width: 992px) {
          section {
            flex-direction: column !important;
            height: auto !important;
            max-height: none !important;
            min-height: auto !important;
            padding-top: 100px !important;
          }
          section > div {
            flex: none !important;
            width: 100% !important;
            padding: 40px 24px !important;
          }
          .hero-image-container {
            height: 480px !important;
            padding: 24px 24px 60px 24px !important;
            box-sizing: border-box;
          }
        }
      `}</style>

      {/* 2. GALLERY SECTION */}
      <section id="gallery" style={{
        padding: '120px 40px',
        borderTop: '1px solid rgba(226, 212, 189, 0.1)'
      }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '80px' }}>
            <span className="scroll-appear-text" style={{ color: '#E2D4BD', fontSize: '10px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', display: 'block' }}>
              VISUAL JOURNAL
            </span>
            <h2 className="scroll-appear-text" style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '44px', fontWeight: '300', margin: '12px 0 0 0', color: '#FAF7F2', letterSpacing: '1px', transitionDelay: '100ms' }}>
              From the Open Hearth
            </h2>
            <div style={{ width: '40px', height: '1px', backgroundColor: '#E2D4BD', margin: '24px auto 0 auto' }} />
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '30px'
          }}>
            {/* Gallery Item 1 */}
            <div className="scroll-pop-box" style={{ position: 'relative', overflow: 'hidden', height: '400px', border: '1px solid rgba(226, 212, 189, 0.1)', padding: '10px', transitionDelay: '0ms' }}>
              <div style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100%',
                transition: 'transform 0.5s ease-out'
              }}
              onMouseEnter={(e: any) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={(e: any) => e.currentTarget.style.transform = 'none'}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                right: '10px',
                background: 'linear-gradient(transparent, rgba(15,14,13,0.95))',
                padding: '24px 16px',
                color: '#FAF7F2'
              }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', margin: '0 0 6px 0', letterSpacing: '1px' }}>Slow-Roasted Roots</h4>
                <p style={{ margin: 0, fontSize: '11px', color: '#C8C4BE', letterSpacing: '1px', textTransform: 'uppercase' }}>Hearth beets, whipped chevre</p>
              </div>
            </div>

            {/* Gallery Item 2 */}
            <div className="scroll-pop-box" style={{ position: 'relative', overflow: 'hidden', height: '400px', border: '1px solid rgba(226, 212, 189, 0.1)', padding: '10px', transitionDelay: '100ms' }}>
              <div style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100%',
                transition: 'transform 0.5s ease-out'
              }}
              onMouseEnter={(e: any) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={(e: any) => e.currentTarget.style.transform = 'none'}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                right: '10px',
                background: 'linear-gradient(transparent, rgba(15,14,13,0.95))',
                padding: '24px 16px',
                color: '#FAF7F2'
              }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', margin: '0 0 6px 0', letterSpacing: '1px' }}>Oak-Embers Ribeye</h4>
                <p style={{ margin: 0, fontSize: '11px', color: '#C8C4BE', letterSpacing: '1px', textTransform: 'uppercase' }}>Dry-aged beef, wood-smoke oil</p>
              </div>
            </div>

            {/* Gallery Item 3 */}
            <div className="scroll-pop-box" style={{ position: 'relative', overflow: 'hidden', height: '400px', border: '1px solid rgba(226, 212, 189, 0.1)', padding: '10px', transitionDelay: '200ms' }}>
              <div style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100%',
                transition: 'transform 0.5s ease-out'
              }}
              onMouseEnter={(e: any) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={(e: any) => e.currentTarget.style.transform = 'none'}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                right: '10px',
                background: 'linear-gradient(transparent, rgba(15,14,13,0.95))',
                padding: '24px 16px',
                color: '#FAF7F2'
              }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', margin: '0 0 6px 0', letterSpacing: '1px' }}>The Dining Room</h4>
                <p style={{ margin: 0, fontSize: '11px', color: '#C8C4BE', letterSpacing: '1px', textTransform: 'uppercase' }}>Warm shadows, ambient grace</p>
              </div>
            </div>

            {/* Gallery Item 4 */}
            <div className="scroll-pop-box" style={{ position: 'relative', overflow: 'hidden', height: '400px', border: '1px solid rgba(226, 212, 189, 0.1)', padding: '10px', transitionDelay: '300ms' }}>
              <div style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1514362545857-3bc16c4c7d1b?auto=format&fit=crop&w=600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100%',
                transition: 'transform 0.5s ease-out'
              }}
              onMouseEnter={(e: any) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={(e: any) => e.currentTarget.style.transform = 'none'}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                right: '10px',
                background: 'linear-gradient(transparent, rgba(15,14,13,0.95))',
                padding: '24px 16px',
                color: '#FAF7F2'
              }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', margin: '0 0 6px 0', letterSpacing: '1px' }}>Botanical Elixirs</h4>
                <p style={{ margin: 0, fontSize: '11px', color: '#C8C4BE', letterSpacing: '1px', textTransform: 'uppercase' }}>House gin, charred rosemary</p>
              </div>
            </div>

            {/* Gallery Item 5 */}
            <div className="scroll-pop-box" style={{ position: 'relative', overflow: 'hidden', height: '400px', border: '1px solid rgba(226, 212, 189, 0.1)', padding: '10px', transitionDelay: '400ms' }}>
              <div style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1565557623262-b51c2513a641?auto=format&fit=crop&w=600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100%',
                transition: 'transform 0.5s ease-out'
              }}
              onMouseEnter={(e: any) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={(e: any) => e.currentTarget.style.transform = 'none'}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                right: '10px',
                background: 'linear-gradient(transparent, rgba(15,14,13,0.95))',
                padding: '24px 16px',
                color: '#FAF7F2'
              }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', margin: '0 0 6px 0', letterSpacing: '1px' }}>Wood-Grilled Prawns</h4>
                <p style={{ margin: 0, fontSize: '11px', color: '#C8C4BE', letterSpacing: '1px', textTransform: 'uppercase' }}>Wood-grilled head-on prawns, chili-herb oil</p>
              </div>
            </div>

            {/* Gallery Item 6 */}
            <div className="scroll-pop-box" style={{ position: 'relative', overflow: 'hidden', height: '400px', border: '1px solid rgba(226, 212, 189, 0.1)', padding: '10px', transitionDelay: '500ms' }}>
              <div style={{
                backgroundImage: "url('https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=600&q=80')",
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                height: '100%',
                transition: 'transform 0.5s ease-out'
              }}
              onMouseEnter={(e: any) => e.currentTarget.style.transform = 'scale(1.03)'}
              onMouseLeave={(e: any) => e.currentTarget.style.transform = 'none'}
              />
              <div style={{
                position: 'absolute',
                bottom: '10px',
                left: '10px',
                right: '10px',
                background: 'linear-gradient(transparent, rgba(15,14,13,0.95))',
                padding: '24px 16px',
                color: '#FAF7F2'
              }}>
                <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', margin: '0 0 6px 0', letterSpacing: '1px' }}>Hearth Sourdough</h4>
                <p style={{ margin: 0, fontSize: '11px', color: '#C8C4BE', letterSpacing: '1px', textTransform: 'uppercase' }}>Wild starter bread, sea salt butter</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ABOUT US SECTION */}
      <section id="about" style={{
        padding: '140px 40px',
        borderTop: '1px solid rgba(226, 212, 189, 0.05)'
      }}>
        <div style={{
          maxWidth: '1000px',
          margin: '0 auto',
          display: 'flex',
          flexDirection: 'row',
          gap: '80px',
          alignItems: 'center'
        }} className="about-flex">
          {/* Chef Portrait (Double Framed) */}
          <div className="scroll-pop-box" style={{
            flex: '1',
            position: 'relative',
            padding: '15px',
            border: '1px solid rgba(226, 212, 189, 0.15)'
          }}>
            <img
              src="https://images.unsplash.com/photo-1577219491135-ce391730fb2c?auto=format&fit=crop&w=500&q=80"
              alt="Head Chef Jean-Luc"
              style={{
                width: '100%',
                height: 'auto',
                display: 'block'
              }}
            />
          </div>

          {/* Text Story */}
          <div style={{ flex: '1.2' }}>
            <span className="scroll-appear-text" style={{ color: '#E2D4BD', fontSize: '10px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', display: 'block' }}>
              OUR HERITAGE
            </span>
            <h2 className="scroll-appear-text" style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '44px',
              fontWeight: '300',
              margin: '16px 0 28px 0',
              color: '#FAF7F2',
              lineHeight: '1.15',
              letterSpacing: '1px',
              transitionDelay: '100ms'
            }}>
              Inspired by Earth,<br />Forged by Live Fire
            </h2>
            <p className="scroll-appear-text" style={{
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#C8C4BE',
              margin: '0 0 24px 0',
              fontFamily: "'Space Grotesk', sans-serif",
              transitionDelay: '200ms'
            }}>
              L'Ambroisie was founded under a simple, foundational premise: fire is the oldest culinary tool, and it remains the most expressive. We cook entirely over open brick hearths fueled by local red oak and almond orchard timbers.
            </p>
            <p className="scroll-appear-text" style={{
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#C8C4BE',
              margin: '0 0 24px 0',
              fontFamily: "'Space Grotesk', sans-serif",
              transitionDelay: '300ms'
            }}>
              Every vegetable, grain, and cut of meat is sourced within 100 miles. By working directly with Northern California’s most dedicated biodynamic farmers and coastal foragers, we bring honest, raw, and vibrant flavors to your plate.
            </p>
            <p className="scroll-appear-text" style={{
              fontSize: '14px',
              lineHeight: '1.8',
              color: '#C8C4BE',
              margin: '0 0 40px 0',
              fontFamily: "'Space Grotesk', sans-serif",
              transitionDelay: '400ms'
            }}>
              Before establishing L'Ambroisie in the heart of San Francisco, Chef Jean-Luc spent a decade refining his craft in open-fire hearth kitchens along the Basque coast. Our restaurant represents the culmination of that journey—a place where refined technique meets the primal, unpredictable beauty of cooking with live wood fire.
            </p>
            
            <div className="scroll-appear-text" style={{ display: 'flex', flexDirection: 'column', transitionDelay: '500ms' }}>
              <span style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '22px', fontWeight: '300', color: '#FAF7F2', letterSpacing: '1px' }}>
                Jean-Luc D'Ambroise
              </span>
              <span style={{ fontSize: '10px', color: '#E2D4BD', fontWeight: '600', letterSpacing: '2px', marginTop: '4px' }}>
                EXECUTIVE CHEF & OWNER
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* About Flex stack logic on mobile */}
      <style>{`
        @media (max-width: 900px) {
          .about-flex {
            flex-direction: column !important;
            gap: 40px !important;
          }
          .about-flex > div {
            width: 100% !important;
          }
        }
      `}</style>

      {/* 4. REVIEWS SECTION */}
      <section id="reviews" style={{
        padding: '120px 40px',
        backgroundColor: '#0A0908',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.015'/%3E%3C/svg%3E")`,
        borderTop: '1px solid rgba(226, 212, 189, 0.1)',
        borderBottom: '1px solid rgba(226, 212, 189, 0.1)'
      }}>
        <div style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center', position: 'relative' }}>
          <span style={{ color: '#E2D4BD', fontSize: '10px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', display: 'block', marginBottom: '24px' }}>
            TESTIMONIALS
          </span>

          {/* Testimonial Display */}
          <div style={{ minHeight: '220px' }}>
            <div style={{ display: 'flex', justifyContent: 'center', gap: '6px', marginBottom: '32px' }}>
              {[...Array(reviews[activeReviewIndex].stars)].map((_, i) => (
                <Star key={i} size={14} fill="#E2D4BD" stroke="#E2D4BD" />
              ))}
            </div>

            <p style={{
              fontFamily: "'Cormorant Garamond', serif",
              fontSize: '28px',
              fontWeight: '300',
              lineHeight: '1.5',
              color: '#FAF7F2',
              margin: '0 auto 36px auto',
              maxWidth: '680px'
            }}>
              "{reviews[activeReviewIndex].comment}"
            </p>

            <h4 style={{ margin: '0 0 4px 0', fontSize: '12px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>
              {reviews[activeReviewIndex].name.toUpperCase()}
            </h4>
            <p style={{ margin: 0, fontSize: '10px', color: '#E2D4BD', fontWeight: '600', letterSpacing: '1px' }}>
              {reviews[activeReviewIndex].role.toUpperCase()}
            </p>
          </div>

          {/* Controls - Thin Clean Border lines */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: '30px', marginTop: '48px' }}>
            <button
              onClick={prevReview}
              style={{
                backgroundColor: 'transparent',
                color: '#FAF7F2',
                border: '1px solid rgba(250, 247, 242, 0.2)',
                width: '48px',
                height: '48px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e: any) => { e.currentTarget.style.borderColor = '#E2D4BD'; e.currentTarget.style.color = '#E2D4BD'; }}
              onMouseLeave={(e: any) => { e.currentTarget.style.borderColor = 'rgba(250, 247, 242, 0.2)'; e.currentTarget.style.color = '#FAF7F2'; }}
            >
              <ChevronLeft size={16} />
            </button>
            <button
              onClick={nextReview}
              style={{
                backgroundColor: 'transparent',
                color: '#FAF7F2',
                border: '1px solid rgba(250, 247, 242, 0.2)',
                width: '48px',
                height: '48px',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'all 0.3s'
              }}
              onMouseEnter={(e: any) => { e.currentTarget.style.borderColor = '#E2D4BD'; e.currentTarget.style.color = '#E2D4BD'; }}
              onMouseLeave={(e: any) => { e.currentTarget.style.borderColor = 'rgba(250, 247, 242, 0.2)'; e.currentTarget.style.color = '#FAF7F2'; }}
            >
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* 5. NEWSLETTER SIGNUP SECTION */}
      <section style={{
        padding: '120px 40px',
        textAlign: 'center'
      }}>
        <div style={{ maxWidth: '540px', margin: '0 auto' }}>
          <Mail size={24} style={{ color: '#E2D4BD', marginBottom: '28px', strokeWidth: 1.5 }} />
          <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '40px', fontWeight: '300', margin: '0 0 16px 0', color: '#FAF7F2', letterSpacing: '1px' }}>
            Subscribe to our Newsletter
          </h2>
          <p style={{ fontSize: '13px', color: '#C8C4BE', lineHeight: '1.8', margin: '0 0 40px 0', fontFamily: "'Space Grotesk', sans-serif" }}>
            Subscribe to receive exclusive invitations to winemaker dinners, seasonal menu previews, and culinary stories from Chef Jean-Luc.
          </p>

          {subscribed ? (
            <div style={{
              border: '1px solid #E2D4BD',
              padding: '24px 40px',
              display: 'inline-block'
            }}>
              <p style={{ margin: 0, fontSize: '12px', color: '#E2D4BD', fontWeight: '600', letterSpacing: '2px' }}>
                WELCOME. YOU WILL HEAR FROM US SOON.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubscribe} style={{
              display: 'flex',
              flexDirection: 'row',
              gap: '20px',
              maxWidth: '100%',
              margin: '0 auto'
            }} className="signup-form">
              <input
                type="email"
                placeholder="Enter your email address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{
                  flex: 1,
                  backgroundColor: 'transparent',
                  border: 'none',
                  borderBottom: '1px solid rgba(226, 212, 189, 0.3)',
                  color: '#FAF7F2',
                  padding: '16px 0',
                  fontSize: '13px',
                  outline: 'none',
                  letterSpacing: '1px',
                  fontFamily: "'Space Grotesk', sans-serif",
                  transition: 'border-color 0.3s'
                }}
                onFocus={(e: any) => e.currentTarget.style.borderBottomColor = '#E2D4BD'}
                onBlur={(e: any) => e.currentTarget.style.borderBottomColor = 'rgba(226, 212, 189, 0.3)'}
              />
              <button
                type="submit"
                style={{
                  backgroundColor: '#E2D4BD',
                  color: '#0F0E0D',
                  border: 'none',
                  padding: '16px 36px',
                  fontWeight: '600',
                  fontSize: '11px',
                  letterSpacing: '2px',
                  cursor: 'pointer',
                  transition: 'all 0.3s cubic-bezier(0.16, 1, 0.3, 1)'
                }}
                onMouseEnter={(e: any) => {
                  e.currentTarget.style.backgroundColor = 'transparent';
                  e.currentTarget.style.color = '#E2D4BD';
                  e.currentTarget.style.boxShadow = 'inset 0 0 0 1px #E2D4BD';
                }}
                onMouseLeave={(e: any) => {
                  e.currentTarget.style.backgroundColor = '#E2D4BD';
                  e.currentTarget.style.color = '#0F0E0D';
                  e.currentTarget.style.boxShadow = 'none';
                }}
              >
                JOIN THE CLUB
              </button>
            </form>
          )}
        </div>
      </section>

      {/* 6. CONTACT & INFO PRE-FOOTER GRID */}
      <section style={{
        padding: '80px 40px',
        backgroundColor: '#0A0908',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.015'/%3E%3C/svg%3E")`,
        borderTop: '1px solid rgba(226, 212, 189, 0.1)',
        display: 'flex',
        flexWrap: 'wrap',
        justifyContent: 'space-around',
        gap: '40px',
        maxWidth: '100%',
        boxSizing: 'border-box'
      }}>
        <div style={{ minWidth: '220px', textAlign: 'center' }}>
          <Clock size={18} style={{ color: '#E2D4BD', marginBottom: '16px', display: 'inline-block' }} />
          <h4 style={{ margin: '0 0 10px 0', fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', color: '#FAF7F2' }}>HOURS</h4>
          <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.6', fontFamily: "'Space Grotesk', sans-serif" }}>
            Wed – Sun<br />
            5:00 PM – 10:00 PM
          </p>
        </div>

        <div style={{ minWidth: '220px', textAlign: 'center' }}>
          <MapPin size={18} style={{ color: '#E2D4BD', marginBottom: '16px', display: 'inline-block' }} />
          <h4 style={{ margin: '0 0 10px 0', fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', color: '#FAF7F2' }}>LOCATION</h4>
          <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.6', fontFamily: "'Space Grotesk', sans-serif" }}>
            842 Hearthstone Way<br />
            San Francisco, CA
          </p>
        </div>

        <div style={{ minWidth: '220px', textAlign: 'center' }}>
          <Phone size={18} style={{ color: '#E2D4BD', marginBottom: '16px', display: 'inline-block' }} />
          <h4 style={{ margin: '0 0 10px 0', fontSize: '11px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase', color: '#FAF7F2' }}>CONTACT</h4>
          <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.6', fontFamily: "'Space Grotesk', sans-serif" }}>
            (415) 555-0198<br />
            <a href="mailto:info@lambroisie-sf.com" style={{ color: '#E2D4BD', textDecoration: 'none' }}>info@lambroisie-sf.com</a>
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer style={{
        padding: '50px 40px',
        backgroundColor: '#0A0908',
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.015'/%3E%3C/svg%3E")`,
        textAlign: 'center',
        borderTop: '1px solid rgba(226, 212, 189, 0.05)',
        fontSize: '10px',
        color: '#666666',
        letterSpacing: '2px',
        fontWeight: '500'
      }}>
        © {new Date().getFullYear()} L'AMBROISIE. ALL RIGHTS RESERVED. • TEMPLATE BY TVE INTERACTIVE
      </footer>

      {/* DINNER MENU POPUP MODAL */}
      {menuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(15, 14, 13, 0.98)',
          backdropFilter: 'blur(12px)',
          WebkitBackdropFilter: 'blur(12px)',
          zIndex: 2000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 20px',
          boxSizing: 'border-box'
        }}>
          {/* Modal Container */}
          <div style={{
            backgroundColor: '#0F0E0D',
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.8' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='0.015'/%3E%3C/svg%3E")`,
            border: '1px solid rgba(226, 212, 189, 0.2)',
            width: '100%',
            maxWidth: '900px',
            maxHeight: '90vh',
            display: 'flex',
            flexDirection: 'column',
            position: 'relative',
            padding: '50px 60px',
            boxSizing: 'border-box',
            overflow: 'hidden'
          }}>
            {/* Close Button */}
            <button
              onClick={() => setMenuOpen(false)}
              style={{
                position: 'absolute',
                top: '24px',
                right: '24px',
                background: 'none',
                color: '#FAF7F2',
                cursor: 'pointer',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                border: '1px solid rgba(250, 247, 242, 0.1)',
                transition: 'border-color 0.2s'
              }}
              onMouseEnter={(e) => e.currentTarget.style.borderColor = '#E2D4BD'}
              onMouseLeave={(e) => e.currentTarget.style.borderColor = 'rgba(250, 247, 242, 0.1)'}
              aria-label="Close menu"
            >
              <X size={18} />
            </button>

            {/* Menu Heading */}
            <div style={{ textAlign: 'center', marginBottom: '40px', flexShrink: 0 }}>
              <span style={{ color: '#E2D4BD', fontSize: '9px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase' }}>
                L'AMBROISIE
              </span>
              <h2 style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '38px',
                fontWeight: '300',
                margin: '8px 0 0 0',
                color: '#FAF7F2',
                letterSpacing: '2px'
              }}>
                Dinner Menu
              </h2>
              <div style={{ width: '30px', height: '1px', backgroundColor: '#E2D4BD', margin: '16px auto 0 auto' }} />
            </div>

            {/* Menu Sections (Scrollable) */}
            <div style={{
              flex: 1,
              overflowY: 'auto',
              paddingRight: '10px',
              boxSizing: 'border-box'
            }} className="menu-scroll-container">
              <div style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '60px'
              }} className="menu-grid">
                
                {/* Left Column: Starters & Entrees */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                  {/* Starters Section */}
                  <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', color: '#E2D4BD', letterSpacing: '2px', borderBottom: '1px solid rgba(226, 212, 189, 0.1)', paddingBottom: '8px', marginBottom: '20px', textTransform: 'uppercase' }}>
                      Hors d'œuvres
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>HEIRLOOM BEETS</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>18</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>Roasted ash beets, whipped goat cheese, wild honeycomb, bee pollen</p>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>COASTAL PRAWNS</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>24</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>Hearth-charred head-on prawns, fermented chili butter, sea samphire</p>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>WOOD-FIRED BONE MARROW</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>22</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>Roasted over oak timbers, caper herb salad, pickled mustard seed, grilled sourdough</p>
                      </div>
                    </div>
                  </div>

                  {/* Entrees Section */}
                  <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', color: '#E2D4BD', letterSpacing: '2px', borderBottom: '1px solid rgba(226, 212, 189, 0.1)', paddingBottom: '8px', marginBottom: '20px', textTransform: 'uppercase' }}>
                      Plats Principaux
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>DRY-AGED RIBEYE</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>58</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>30-day aged ribeye cooked over embers, roasted bone marrow reduction, fire-grilled spring onions</p>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>HEARTH-ROASTED COD</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>46</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>Wild caught black cod, charred young leeks, saffron-infused fennel broth, coastal clams</p>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>EINKORN GNOCCHI</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>38</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>Hand-rolled heritage grain gnocchi, wood-foraged chanterelles, hazelnut brown butter, aged pecorino</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Right Column: Desserts & Cocktails */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
                  {/* Desserts Section */}
                  <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', color: '#E2D4BD', letterSpacing: '2px', borderBottom: '1px solid rgba(226, 212, 189, 0.1)', paddingBottom: '8px', marginBottom: '20px', textTransform: 'uppercase' }}>
                      Desserts
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>BURNT HONEY TART</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>16</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>Caramelized local wildflower honey, salt flakes, double-churned crème fraîche ice cream</p>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>SMOKED CHOCOLATE MOUSSE</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>14</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>70% single-origin dark chocolate, toasted hazelnut crumble, cold-pressed olive oil drizzle</p>
                      </div>
                    </div>
                  </div>

                  {/* Cocktails Section */}
                  <div>
                    <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '400', color: '#E2D4BD', letterSpacing: '2px', borderBottom: '1px solid rgba(226, 212, 189, 0.1)', paddingBottom: '8px', marginBottom: '20px', textTransform: 'uppercase' }}>
                      Botanical Elixirs
                    </h3>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>CHARRED ROSEMARY GIN</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>20</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>House-infused botanical gin, wood-charred rosemary sprig, artisanal tonic, orange bitters</p>
                      </div>

                      <div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: '4px' }}>
                          <span style={{ fontSize: '14px', fontWeight: '600', color: '#FAF7F2', letterSpacing: '1px' }}>SMOKED MAPLE OLD FASHIONED</span>
                          <span style={{ fontSize: '14px', color: '#E2D4BD', fontWeight: '500' }}>22</span>
                        </div>
                        <p style={{ margin: 0, fontSize: '12px', color: '#C8C4BE', lineHeight: '1.5' }}>Small-batch rye whiskey, wood-smoked maple syrup, orange zest, black walnut bitters</p>
                      </div>
                    </div>
                  </div>
                </div>

              </div>
            </div>

            {/* Bottom details */}
            <div style={{ textAlign: 'center', marginTop: '30px', borderTop: '1px solid rgba(226, 212, 189, 0.1)', paddingTop: '20px', fontSize: '11px', color: '#C8C4BE', letterSpacing: '1px', flexShrink: 0 }}>
              * A 20% SERVICE CHARGE IS INCLUDED FOR THE TEAM. WE KINDLY DECLINE SUBSTITUTIONS.
            </div>

          </div>
        </div>
      )}

      {/* Responsive adjustments for forms on mobile */}
      <style>{`
        .menu-scroll-container::-webkit-scrollbar {
          width: 3px;
        }
        .menu-scroll-container::-webkit-scrollbar-track {
          background: rgba(226, 212, 189, 0.02);
        }
        .menu-scroll-container::-webkit-scrollbar-thumb {
          background: rgba(226, 212, 189, 0.2);
        }
        @media (max-width: 768px) {
          .menu-grid {
            grid-template-columns: 1fr !important;
            gap: 40px !important;
          }
          .menu-scroll-container {
            padding-right: 0 !important;
          }
        }
        @media (max-width: 576px) {
          .signup-form {
            flex-direction: column !important;
            gap: 15px !important;
          }
          .signup-form button {
            width: 100% !important;
          }
        }
      `}</style>
    </div>
  );
}
