import React, { useState, useEffect } from 'react';
import { ShoppingBag, ArrowLeft, Menu, X, Heart, Trash2, Plus, Minus, CheckCircle, ArrowRight, MapPin, Clock } from 'lucide-react';

interface JewelryStoreTemplateProps {
  onBack: () => void;
}

interface Product {
  id: string;
  name: string;
  price: number;
  category: string;
  image: string;
  desc: string;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const products: Product[] = [
  {
    id: 'aurelia-ring',
    name: 'Aurelia Ring',
    price: 1250,
    category: 'Rings',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800',
    desc: 'Recycled 18k solid gold band with an ethically sourced 0.5ct brilliant-cut center diamond.'
  },
  {
    id: 'solstice-necklace',
    name: 'Solstice Necklace',
    price: 680,
    category: 'Necklaces',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800',
    desc: 'Hand-hammered gold crescent pendant suspended on a delicate 16-inch gold curb chain.'
  },
  {
    id: 'luna-studs',
    name: 'Luna Studs',
    price: 420,
    category: 'Earrings',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=800',
    desc: 'Lustrous selected freshwater pearls set in minimalist 14k yellow gold claw mounts.'
  },
  {
    id: 'terra-bracelet',
    name: 'Terra Bracelet',
    price: 890,
    category: 'Bracelets',
    image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800',
    desc: 'Dainty chain link bracelet featuring three bezel-set emeralds from ethically sound mines.'
  }
];

export default function JewelryStoreTemplate({ onBack }: JewelryStoreTemplateProps) {
  const [activeTab, setActiveTab] = useState<'home' | 'about' | 'media' | 'store' | 'contact'>('home');
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Rings' | 'Necklaces' | 'Earrings' | 'Bracelets'>('All');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [orderSuccess, setOrderSuccess] = useState(false);

  // Carousel states
  const [heroImageIndex, setHeroImageIndex] = useState(0);
  const heroImages = [
    'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=800',
    'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800',
    'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800'
  ];

  // Form states
  const [shippingForm, setShippingForm] = useState({ name: '', email: '', address: '', card: '', expiry: '', cvv: '' });
  const [commissionForm, setCommissionForm] = useState({ name: '', email: '', metal: '18k Yellow Gold', budget: '$500 - $1,000', notes: '' });
  const [commissionSent, setCommissionSent] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeTab]);

  useEffect(() => {
    if (activeTab !== 'home') return;
    const timer = setInterval(() => {
      setHeroImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [activeTab]);

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { product, quantity: 1 }];
    });
  };

  const updateQuantity = (productId: string, amount: number) => {
    setCart((prev) => {
      return prev.map(item => {
        if (item.product.id === productId) {
          const newQty = item.quantity + amount;
          return newQty > 0 ? { ...item, quantity: newQty } : item;
        }
        return item;
      }).filter(item => item.quantity > 0);
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter(item => item.product.id !== productId));
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => 
      prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId]
    );
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.product.price * item.quantity), 0);
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setOrderSuccess(true);
    setCart([]);
  };

  const handleCommissionSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setCommissionSent(true);
    setCommissionForm({ name: '', email: '', metal: '18k Yellow Gold', budget: '$500 - $1,000', notes: '' });
    setTimeout(() => setCommissionSent(false), 5000);
  };

  // Filter products by active category
  const filteredProducts = selectedCategory === 'All' 
    ? products 
    : products.filter(p => p.category === selectedCategory);

  return (
    <div style={{
      backgroundColor: '#FFFFFF', // Pure Diamond White
      color: '#111613',          // Premium Dark Forest Slate
      fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
      minHeight: '100vh',
      position: 'relative',
      overflowX: 'hidden',
      paddingTop: '140px', // header space
      boxSizing: 'border-box'
    }}>
      {/* FLOATING PREVIEW CONTROL HEADER */}
      <div style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        height: '40px',
        backgroundColor: '#1C3D2B', // Royal Emerald Green
        color: '#F5F7F6', // Platinum light grey
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 24px',
        zIndex: 1002,
        fontSize: '11px',
        fontWeight: '700',
        letterSpacing: '2px',
        boxShadow: '0 4px 15px rgba(0,0,0,0.05)'
      }}>
        <span>DESIGN PREVIEW • AURELIA ATELIER TEMPLATE</span>
        <button
          onClick={onBack}
          style={{
            background: '#A8926F', // Champagne Gold
            color: '#FFFFFF',
            border: 'none',
            padding: '4px 14px',
            cursor: 'pointer',
            fontSize: '10px',
            fontWeight: '600',
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            letterSpacing: '1px',
            borderRadius: '4px',
            transition: 'opacity 0.2s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = '0.9'}
          onMouseLeave={(e) => e.currentTarget.style.opacity = '1'}
        >
          <ArrowLeft size={10} />
          <span>PORTFOLIO HOME</span>
        </button>
      </div>

      {/* HEADER / NAVIGATION BAR */}
      <header style={{
        position: 'fixed',
        top: '40px',
        left: 0,
        right: 0,
        height: '100px',
        backgroundColor: 'rgba(255, 255, 255, 0.96)',
        backdropFilter: 'blur(8px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '0 60px',
        zIndex: 1000,
        boxSizing: 'border-box',
        borderBottom: '1px solid #E2E8E5' // Soft Platinum Slate
      }}>
        <div 
          onClick={() => setActiveTab('home')}
          style={{
            fontFamily: "'Cormorant Garamond', serif",
            fontSize: '28px',
            fontWeight: '300',
            letterSpacing: '5px',
            color: '#111613',
            cursor: 'pointer'
          }}
        >
          AURELIA
        </div>

        {/* Navigation Tabs */}
        <nav style={{
          display: 'flex',
          alignItems: 'center',
          gap: '40px'
        }} className="jewelry-desktop-nav">
          {(['home', 'about', 'media', 'store', 'contact'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                padding: '8px 0',
                cursor: 'pointer',
                color: activeTab === tab ? '#1C3D2B' : '#111613',
                fontSize: '11px',
                fontWeight: activeTab === tab ? '600' : '500',
                letterSpacing: '2px',
                textTransform: 'uppercase',
                fontFamily: 'inherit',
                borderBottom: activeTab === tab ? '2px solid #1C3D2B' : '2px solid transparent',
                transition: 'all 0.3s ease'
              }}
            >
              {tab}
            </button>
          ))}
        </nav>

        {/* Right side cart drawer trigger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          <button
            onClick={() => setCartOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: '#111613',
              display: 'flex',
              alignItems: 'center',
              position: 'relative',
              padding: '6px'
            }}
          >
            <ShoppingBag size={20} />
            {cart.length > 0 && (
              <span style={{
                position: 'absolute',
                top: '-4px',
                right: '-4px',
                backgroundColor: '#1C3D2B', // Royal Emerald
                color: '#FFFFFF',
                borderRadius: '50%',
                width: '16px',
                height: '16px',
                fontSize: '9px',
                fontWeight: '700',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                {cart.reduce((count, item) => count + item.quantity, 0)}
              </span>
            )}
          </button>

          {/* Mobile menu open btn */}
          <button
            onClick={() => setMobileMenuOpen(true)}
            style={{
              background: 'none',
              border: 'none',
              color: '#111613',
              cursor: 'pointer',
              display: 'none'
            }}
            className="jewelry-mobile-toggle"
          >
            <Menu size={20} />
          </button>
        </div>
      </header>

      {/* MOBILE NAV MODAL */}
      {mobileMenuOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: '#FFFFFF',
          zIndex: 1100,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          gap: '30px'
        }}>
          <button
            onClick={() => setMobileMenuOpen(false)}
            style={{
              position: 'absolute',
              top: '60px',
              right: '40px',
              background: 'none',
              border: 'none',
              color: '#111613',
              cursor: 'pointer'
            }}
          >
            <X size={24} />
          </button>
          {(['home', 'about', 'media', 'store', 'contact'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => { setActiveTab(tab); setMobileMenuOpen(false); }}
              style={{
                background: 'none',
                border: 'none',
                color: activeTab === tab ? '#1C3D2B' : '#111613',
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '32px',
                fontWeight: '300',
                letterSpacing: '3px',
                textTransform: 'capitalize',
                cursor: 'pointer'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      )}

      {/* CART SIDE DRAWER */}
      {cartOpen && (
        <div 
          onClick={() => setCartOpen(false)}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(0,0,0,0.2)',
            backdropFilter: 'blur(4px)',
            zIndex: 2000,
            display: 'flex',
            justifyContent: 'flex-end',
            animation: 'fadeIn 0.3s ease'
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              width: '100%',
              maxWidth: '440px',
              backgroundColor: '#FFFFFF',
              height: '100%',
              boxShadow: '-10px 0 30px rgba(0,0,0,0.03)',
              display: 'flex',
              flexDirection: 'column',
              padding: '40px 30px',
              boxSizing: 'border-box',
              position: 'relative'
            }}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
              <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', fontWeight: '400', margin: 0, letterSpacing: '1px' }}>Your Cart</h3>
              <button onClick={() => setCartOpen(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#111613' }}><X size={20} /></button>
            </div>

            {/* Cart Contents */}
            <div style={{ flex: 1, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '20px' }}>
              {cart.length === 0 ? (
                <div style={{ textAlign: 'center', color: '#8e919a', marginTop: '60px' }}>
                  <ShoppingBag size={40} style={{ color: '#E2E8E5', marginBottom: '16px' }} />
                  <p style={{ fontSize: '14px' }}>Your shopping bag is empty.</p>
                  <button 
                    onClick={() => { setCartOpen(false); setActiveTab('store'); }}
                    style={{
                      background: 'none',
                      border: 'none',
                      color: '#1C3D2B',
                      fontWeight: '600',
                      fontSize: '12px',
                      letterSpacing: '1px',
                      cursor: 'pointer',
                      textDecoration: 'underline',
                      marginTop: '10px'
                    }}
                  >
                    Browse Collections
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.product.id} style={{ display: 'flex', gap: '16px', borderBottom: '1px solid #E2E8E5', paddingBottom: '16px' }}>
                    <img src={item.product.image} alt={item.product.name} style={{ width: '80px', height: '80px', objectFit: 'cover', borderRadius: '4px' }} />
                    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                      <div>
                        <h4 style={{ margin: '0 0 4px 0', fontSize: '14px', fontWeight: '600' }}>{item.product.name}</h4>
                        <span style={{ fontSize: '12px', color: '#A8926F', fontWeight: '500' }}>${item.product.price}</span>
                      </div>
                      
                      {/* Quantity Selector */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                        <button onClick={() => updateQuantity(item.product.id, -1)} style={{ border: '1px solid #E2E8E5', background: '#ffffff', borderRadius: '4px', cursor: 'pointer', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Minus size={10} /></button>
                        <span style={{ fontSize: '13px' }}>{item.quantity}</span>
                        <button onClick={() => updateQuantity(item.product.id, 1)} style={{ border: '1px solid #E2E8E5', background: '#ffffff', borderRadius: '4px', cursor: 'pointer', width: '24px', height: '24px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><Plus size={10} /></button>
                      </div>
                    </div>
                    <button 
                      onClick={() => removeFromCart(item.product.id)}
                      style={{
                        background: 'none',
                        border: 'none',
                        color: '#8e919a',
                        cursor: 'pointer',
                        alignSelf: 'center',
                        transition: 'color 0.2s'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.color = '#c2410c'}
                      onMouseLeave={(e) => e.currentTarget.style.color = '#8e919a'}
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                ))
              )}
            </div>

            {/* Drawer Footer */}
            {cart.length > 0 && (
              <div style={{ borderTop: '1px solid #E2E8E5', paddingTop: '20px', marginTop: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '20px' }}>
                  <span style={{ fontSize: '13px', fontWeight: '500' }}>Subtotal</span>
                  <span style={{ fontSize: '16px', fontWeight: '600', color: '#A8926F' }}>${getCartTotal()}</span>
                </div>
                <button
                  onClick={() => { setCartOpen(false); setCheckoutOpen(true); }}
                  style={{
                    width: '100%',
                    backgroundColor: '#1C3D2B', // Royal Emerald
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '14px 0',
                    fontWeight: '600',
                    fontSize: '12px',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#A8926F'} // Hover gold
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1C3D2B'}
                >
                  Proceed to Checkout
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* CHECKOUT MODAL OVERLAY */}
      {checkoutOpen && (
        <div style={{
          position: 'fixed',
          inset: 0,
          backgroundColor: 'rgba(0,0,0,0.4)',
          backdropFilter: 'blur(6px)',
          zIndex: 3000,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '24px',
          boxSizing: 'border-box'
        }}>
          <div style={{
            backgroundColor: '#FFFFFF',
            border: '1px solid #E2E8E5',
            borderRadius: '8px',
            width: '100%',
            maxWidth: '520px',
            padding: '40px 30px',
            boxSizing: 'border-box',
            position: 'relative',
            boxShadow: '0 30px 60px rgba(0,0,0,0.05)'
          }}>
            <button 
              onClick={() => { setCheckoutOpen(false); setOrderSuccess(false); }}
              style={{ position: 'absolute', top: '16px', right: '16px', background: 'none', border: 'none', cursor: 'pointer', color: '#111613' }}
            >
              <X size={20} />
            </button>

            {orderSuccess ? (
              <div style={{ textAlign: 'center', padding: '20px 0' }}>
                <CheckCircle size={50} style={{ color: '#1C3D2B', marginBottom: '24px' }} />
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '28px', fontWeight: '300', margin: '0 0 12px 0' }}>Order Placed Successfully</h3>
                <p style={{ fontSize: '14px', color: '#56635a', lineHeight: '1.7', margin: '0 0 30px 0' }}>
                  Thank you for your purchase. Since this is a demo mockup store, no actual payment has been processed and no items will be shipped.
                </p>
                <button
                  onClick={() => { setCheckoutOpen(false); setOrderSuccess(false); setActiveTab('home'); }}
                  style={{
                    backgroundColor: '#111613',
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '12px 30px',
                    fontSize: '11px',
                    fontWeight: '600',
                    letterSpacing: '1px',
                    cursor: 'pointer',
                    borderRadius: '4px'
                  }}
                >
                  Return to Home
                </button>
              </div>
            ) : (
              <div>
                <h3 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '26px', fontWeight: '300', margin: '0 0 24px 0', letterSpacing: '1px' }}>Demo Checkout</h3>
                <form onSubmit={handleCheckoutSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Full Name</label>
                    <input required type="text" placeholder="Jane Doe" value={shippingForm.name} onChange={(e) => setShippingForm({ ...shippingForm, name: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Email Address</label>
                    <input required type="email" placeholder="jane@example.com" value={shippingForm.email} onChange={(e) => setShippingForm({ ...shippingForm, email: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Shipping Address</label>
                    <input required type="text" placeholder="123 Studio Way, New York, NY" value={shippingForm.address} onChange={(e) => setShippingForm({ ...shippingForm, address: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }} />
                  </div>
                  
                  <div style={{ borderTop: '1px solid #E2E8E5', paddingTop: '16px', marginTop: '8px' }}>
                    <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Mock Card Number</label>
                    <input required type="text" placeholder="4111 2222 3333 4444" value={shippingForm.card} onChange={(e) => setShippingForm({ ...shippingForm, card: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }} />
                  </div>

                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Expiry</label>
                      <input required type="text" placeholder="MM/YY" value={shippingForm.expiry} onChange={(e) => setShippingForm({ ...shippingForm, expiry: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }} />
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>CVV</label>
                      <input required type="text" placeholder="123" value={shippingForm.cvv} onChange={(e) => setShippingForm({ ...shippingForm, cvv: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }} />
                    </div>
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      backgroundColor: '#1C3D2B',
                      color: '#FFFFFF',
                      border: 'none',
                      padding: '14px 0',
                      fontWeight: '600',
                      fontSize: '12px',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      borderRadius: '4px',
                      marginTop: '10px'
                    }}
                  >
                    Submit Mock Order
                  </button>
                </form>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === 'home' && (
        <div style={{ padding: '0 40px' }}>
          {/* Split Grid Hero with Transitions Carousel */}
          <section style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1.2fr',
            gap: '60px',
            maxWidth: '1200px',
            margin: '40px auto 80px auto',
            minHeight: '70vh',
            boxSizing: 'border-box'
          }} className="jewelry-hero-grid">
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              boxSizing: 'border-box'
            }} className="jewelry-hero-text">
              <span className="scroll-appear-text" style={{ color: '#A8926F', fontSize: '11px', fontWeight: '600', letterSpacing: '5px', textTransform: 'uppercase', marginBottom: '16px', display: 'block' }}>
                Handcrafted in New York City
              </span>
              <h1 className="scroll-appear-text" style={{
                fontFamily: "'Cormorant Garamond', serif",
                fontSize: '56px',
                fontWeight: '300',
                lineHeight: '1.15',
                margin: '0 0 24px 0',
                color: '#111613',
                letterSpacing: '2px',
                transitionDelay: '100ms'
              }}>
                Honest Materials. Irregular Shapes.
              </h1>
              <p className="scroll-appear-text" style={{
                fontSize: '14px',
                lineHeight: '1.8',
                color: '#56635a',
                margin: '0 0 40px 0',
                maxWidth: '460px',
                transitionDelay: '200ms'
              }}>
                We craft micro-batches of delicate rings, necklaces, and links utilizing conflict-free diamonds and recycled gold. Made for daily signature wear.
              </p>
              <div className="scroll-appear-text" style={{ transitionDelay: '300ms' }}>
                <button
                  onClick={() => setActiveTab('store')}
                  style={{
                    backgroundColor: '#1C3D2B', // Royal Emerald
                    color: '#FFFFFF',
                    border: 'none',
                    padding: '16px 40px',
                    fontSize: '11px',
                    fontWeight: '600',
                    letterSpacing: '2px',
                    textTransform: 'uppercase',
                    cursor: 'pointer',
                    borderRadius: '4px',
                    transition: 'background-color 0.2s'
                  }}
                  onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#A8926F'}
                  onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1C3D2B'}
                >
                  Explore Collections
                </button>
              </div>
            </div>

            <div style={{
              position: 'relative',
              height: '480px',
              borderRadius: '12px',
              overflow: 'hidden',
              boxShadow: '0 10px 40px rgba(0,0,0,0.03)',
              border: '1px solid #E2E8E5',
              transitionDelay: '200ms'
            }} className="jewelry-hero-carousel scroll-pop-box">
              {heroImages.map((src, idx) => (
                <div
                  key={idx}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundImage: `url('${src}')`,
                    backgroundSize: 'cover',
                    backgroundPosition: 'center',
                    opacity: heroImageIndex === idx ? 1 : 0,
                    transition: 'opacity 1s ease-in-out',
                  }}
                />
              ))}

              {/* Indicator Dots */}
              <div style={{
                position: 'absolute',
                bottom: '24px',
                left: '50%',
                transform: 'translateX(-50%)',
                display: 'flex',
                gap: '8px',
                zIndex: 10
              }}>
                {heroImages.map((_, idx) => (
                  <button
                    key={idx}
                    onClick={() => setHeroImageIndex(idx)}
                    style={{
                      width: '8px',
                      height: '8px',
                      borderRadius: '50%',
                      backgroundColor: heroImageIndex === idx ? '#1C3D2B' : 'rgba(255, 255, 255, 0.5)',
                      border: 'none',
                      cursor: 'pointer',
                      padding: 0,
                      transition: 'background-color 0.3s ease'
                    }}
                  />
                ))}
              </div>
            </div>
          </section>

          {/* Categorized Quick Filters (Rings, Necklaces, etc.) */}
          <section style={{ maxWidth: '1200px', margin: '0 auto 100px auto' }}>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '24px' }} className="jewelry-home-categories">
              {[
                { name: 'Rings', image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=400' },
                { name: 'Necklaces', image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=400' },
                { name: 'Earrings', image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=400' },
                { name: 'Bracelets', image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=400' }
              ].map((cat, index) => (
                <div 
                  key={cat.name}
                  className="scroll-pop-box"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div
                    onClick={() => {
                      setSelectedCategory(cat.name as any);
                      setActiveTab('store');
                    }}
                    style={{
                      position: 'relative',
                      height: '220px',
                      borderRadius: '8px',
                      overflow: 'hidden',
                      cursor: 'pointer',
                      boxShadow: '0 5px 15px rgba(0,0,0,0.02)',
                      transition: 'transform 0.3s ease'
                    }}
                    className="category-card-hover"
                  >
                    <img src={cat.image} alt={cat.name} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                    <div style={{
                      position: 'absolute',
                      inset: 0,
                      backgroundColor: 'rgba(17, 22, 19, 0.25)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'flex-end',
                      padding: '20px',
                      color: '#FFFFFF'
                    }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <span style={{ fontSize: '13px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>{cat.name}</span>
                        <ArrowRight size={14} />
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <style>{`
              .category-card-hover:hover {
                transform: translateY(-5px);
              }
            `}</style>
          </section>
        </div>
      )}

      {/* 2. ABOUT TAB */}
      {activeTab === 'about' && (
        <section style={{ padding: '80px 40px 140px 40px' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1.2fr 1fr', gap: '80px', alignItems: 'center' }} className="jewelry-about-flex">
            {/* Narrative with drop cap */}
            <div>
              <span style={{ color: '#A8926F', fontSize: '11px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>Studio Ethos</span>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '42px', fontWeight: '300', margin: '0 0 28px 0', color: '#111613', lineHeight: '1.2' }}>The Aurelia Process</h2>
              
              <div style={{ fontSize: '14px', lineHeight: '1.9', color: '#56635a' }}>
                <span style={{
                  fontFamily: "'Cormorant Garamond', serif",
                  fontSize: '4.8rem',
                  fontWeight: '300',
                  float: 'left',
                  lineHeight: '0.8',
                  paddingRight: '12px',
                  color: '#1C3D2B',
                  marginTop: '4px'
                }}>
                  E
                </span>
                very design begins as a raw sketch in our studio before it is melted, rolled, and formed. By utilizing century-old metalworking techniques, we forge pieces that retain subtle traces of the maker’s hand.
              </div>
              <p style={{ fontSize: '14px', lineHeight: '1.9', color: '#56635a', marginTop: '20px' }}>
                Our commitment to quality means working strictly with recycled metals and ethically mined gems. We buy raw gold and silver granules from certified conflict-free recycling houses, melting them down directly to roll out custom sheet wire.
              </p>
              <p style={{ fontSize: '14px', lineHeight: '1.9', color: '#56635a', marginTop: '20px' }}>
                This slower, deliberate process results in pieces that are made to be worn every day—not tucked away in a box. We hope they become part of your narrative, collecting scratches and stories as time passes.
              </p>
            </div>

            {/* Overlapping collage of photos */}
            <div style={{ position: 'relative', width: '100%', height: '420px' }} className="jewelry-collage-container">
              {/* Bottom main photo */}
              <div style={{
                width: '75%',
                height: '320px',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 10px 30px rgba(0,0,0,0.03)',
                border: '1px solid #E2E8E5'
              }}>
                <img src="https://images.unsplash.com/photo-1617038260897-41a1f14a8ca0?q=80&w=800" alt="Workshop details" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
              {/* Top offset photo */}
              <div style={{
                position: 'absolute',
                top: '120px',
                right: 0,
                width: '55%',
                height: '240px',
                borderRadius: '8px',
                overflow: 'hidden',
                boxShadow: '0 15px 40px rgba(0,0,0,0.08)',
                border: '4px solid #FFFFFF'
              }}>
                <img src="https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=600" alt="Necklace close-up" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 3. MEDIA TAB */}
      {activeTab === 'media' && (
        <section style={{ padding: '40px 40px 120px 40px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '60px' }}>
              <span style={{ color: '#1C3D2B', fontSize: '10px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase' }}>Visual Journal</span>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '38px', fontWeight: '300', margin: '8px 0 0 0', color: '#111613' }}>Studio Records</h2>
              <div style={{ width: '30px', height: '1px', backgroundColor: '#1C3D2B', margin: '20px auto 0 auto' }} />
            </div>

            {/* Borderless Masonry grid with zero gaps */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '12px'
            }} className="jewelry-masonry-grid">
              {[
                { url: 'https://images.unsplash.com/photo-1601121141461-9d6647bca1ed?q=80&w=800', title: 'The workbench studies', caption: 'Forging custom wires' },
                { url: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?q=80&w=800', title: 'Solstice detailing', caption: 'Champagne link pendant' },
                { url: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=800', title: 'Recycled 18k Ring', caption: 'Ethically sourced diamonds' },
                { url: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?q=80&w=800', title: 'Terra bracelet study', caption: 'Traceable emerald settings' },
                { url: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?q=80&w=800', title: 'Luna pearls mount', caption: 'Selected freshwater beads' },
                { url: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200', title: 'Editorial story look', caption: 'Worn pieces collection' }
              ].map((item, idx) => (
                <div 
                  key={idx} 
                  style={{ 
                    position: 'relative', 
                    height: '320px', 
                    overflow: 'hidden',
                    borderRadius: '6px',
                    cursor: 'pointer'
                  }}
                  className="masonry-item"
                >
                  <img src={item.url} alt={item.title} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.6s ease' }} />
                  
                  {/* FADE-IN TEXT OVERLAY */}
                  <div style={{
                    position: 'absolute',
                    inset: 0,
                    backgroundColor: 'rgba(17, 22, 19, 0.75)',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'center',
                    alignItems: 'center',
                    padding: '30px',
                    opacity: 0,
                    transition: 'opacity 0.4s ease',
                    textAlign: 'center',
                    color: '#FFFFFF'
                  }} className="masonry-overlay">
                    <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '20px', fontWeight: '300', margin: '0 0 8px 0', letterSpacing: '1px' }}>{item.title}</h4>
                    <span style={{ fontSize: '11px', color: '#A8926F', letterSpacing: '1px', textTransform: 'uppercase' }}>{item.caption}</span>
                  </div>
                </div>
              ))}
            </div>

            <style>{`
              .masonry-item:hover img {
                transform: scale(1.05);
              }
              .masonry-item:hover .masonry-overlay {
                opacity: 1 !important;
              }
            `}</style>
          </div>
        </section>
      )}

      {/* 4. STORE TAB */}
      {activeTab === 'store' && (
        <section style={{ padding: '40px 40px 140px 40px' }}>
          <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '40px' }}>
              <span style={{ color: '#1C3D2B', fontSize: '10px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase' }}>Browse Catalog</span>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '38px', fontWeight: '300', margin: '8px 0 0 0', color: '#111613' }}>Our Pieces</h2>
              <div style={{ width: '30px', height: '1px', backgroundColor: '#1C3D2B', margin: '20px auto 0 auto' }} />
            </div>

            {/* Category quick filters */}
            <div style={{ display: 'flex', justifyContent: 'center', gap: '16px', marginBottom: '50px' }} className="jewelry-store-filters">
              {(['All', 'Rings', 'Necklaces', 'Earrings', 'Bracelets'] as const).map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  style={{
                    backgroundColor: selectedCategory === cat ? '#1C3D2B' : 'transparent',
                    color: selectedCategory === cat ? '#FFFFFF' : '#111613',
                    border: '1px solid',
                    borderColor: selectedCategory === cat ? '#1C3D2B' : '#E2E8E5',
                    padding: '8px 20px',
                    fontSize: '11px',
                    fontWeight: '600',
                    letterSpacing: '1px',
                    cursor: 'pointer',
                    borderRadius: '20px',
                    transition: 'all 0.3s ease'
                  }}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Dynamic Catalog Grid */}
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
              gap: '30px'
            }}>
              {filteredProducts.map((product) => (
                <div key={product.id} style={{ display: 'flex', flexDirection: 'column', border: '1px solid #E2E8E5', padding: '12px', backgroundColor: '#ffffff', borderRadius: '6px', position: 'relative' }}>
                  
                  {/* Wishlist Icon */}
                  <button
                    onClick={() => toggleWishlist(product.id)}
                    style={{
                      position: 'absolute',
                      top: '24px',
                      right: '24px',
                      background: 'rgba(255, 255, 255, 0.8)',
                      backdropFilter: 'blur(4px)',
                      border: 'none',
                      borderRadius: '50%',
                      width: '32px',
                      height: '32px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      cursor: 'pointer',
                      zIndex: 10
                    }}
                  >
                    <Heart size={14} fill={wishlist.includes(product.id) ? '#1C3D2B' : 'none'} stroke={wishlist.includes(product.id) ? '#1C3D2B' : '#111613'} />
                  </button>

                  <div style={{ overflow: 'hidden', height: '340px', borderRadius: '4px' }}>
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.04)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'none'} />
                  </div>
                  
                  <div style={{ marginTop: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
                      <h4 style={{ margin: 0, fontSize: '15px', fontWeight: '600' }}>{product.name}</h4>
                      <span style={{ fontSize: '13px', color: '#A8926F', fontWeight: '600' }}>${product.price}</span>
                    </div>
                    <p style={{ margin: '0 0 10px 0', fontSize: '12px', color: '#8e919a', lineHeight: '1.5', minHeight: '45px' }}>{product.desc}</p>
                    
                    <button
                      onClick={() => addToCart(product)}
                      style={{
                        backgroundColor: '#1C3D2B',
                        color: '#FFFFFF',
                        border: 'none',
                        padding: '12px 0',
                        fontSize: '11px',
                        fontWeight: '600',
                        letterSpacing: '1px',
                        textTransform: 'uppercase',
                        cursor: 'pointer',
                        borderRadius: '4px',
                        transition: 'all 0.2s ease'
                      }}
                      onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#A8926F'}
                      onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1C3D2B'}
                    >
                      Add to Shopping Bag
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 5. CONTACT & COMMISSIONS TAB */}
      {activeTab === 'contact' && (
        <section style={{ padding: '80px 40px 140px 40px' }}>
          <div style={{ maxWidth: '1100px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '60px' }} className="jewelry-about-flex">
            {/* Studio Visit Info & Commission Rules */}
            <div>
              <span style={{ color: '#A8926F', fontSize: '11px', fontWeight: '600', letterSpacing: '4px', textTransform: 'uppercase', display: 'block', marginBottom: '12px' }}>Consultations</span>
              <h2 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '40px', fontWeight: '300', margin: '0 0 24px 0', color: '#111613', lineHeight: '1.2' }}>Studio Visits & Bespoke Inquiries</h2>
              <p style={{ fontSize: '14px', lineHeight: '1.8', color: '#56635a', marginBottom: '30px' }}>
                We welcome clients to our workshop by appointment only. If you are interested in a customized ring resizing, a bespoke gemstone setting, or an alternative metal type, please request a consultation.
              </p>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px', borderTop: '1px solid #E2E8E5', paddingTop: '30px' }}>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <MapPin size={16} style={{ color: '#1C3D2B', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: '600' }}>Atelier Location</h4>
                    <p style={{ margin: 0, fontSize: '13px', color: '#56635a' }}>123 Studio Way, New York, NY</p>
                  </div>
                </div>
                <div style={{ display: 'flex', gap: '16px' }}>
                  <Clock size={16} style={{ color: '#1C3D2B', flexShrink: 0, marginTop: '2px' }} />
                  <div>
                    <h4 style={{ margin: '0 0 4px 0', fontSize: '13px', fontWeight: '600' }}>Operating Hours</h4>
                    <p style={{ margin: 0, fontSize: '13px', color: '#56635a' }}>Tues – Sat | 10:00 AM – 6:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Inquiry Form Card */}
            <div style={{ border: '1px solid #E2E8E5', padding: '40px 30px', borderRadius: '8px', backgroundColor: '#ffffff', boxShadow: '0 10px 30px rgba(0,0,0,0.02)' }}>
              {commissionSent ? (
                <div style={{ textAlign: 'center', padding: '30px 0' }}>
                  <CheckCircle size={40} style={{ color: '#1C3D2B', marginBottom: '20px' }} />
                  <h4 style={{ fontFamily: "'Cormorant Garamond', serif", fontSize: '24px', fontWeight: '300', margin: '0 0 8px 0' }}>Inquiry Sent</h4>
                  <p style={{ fontSize: '13px', color: '#56635a', margin: 0 }}>Thank you. The designer will follow up with you regarding your mock commission request shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleCommissionSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Your Name</label>
                    <input required type="text" placeholder="Jane Doe" value={commissionForm.name} onChange={(e) => setCommissionForm({ ...commissionForm, name: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none' }} />
                  </div>
                  <div>
                    <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Email Address</label>
                    <input required type="email" placeholder="jane@example.com" value={commissionForm.email} onChange={(e) => setCommissionForm({ ...commissionForm, email: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none' }} />
                  </div>
                  
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Precious Metal</label>
                      <select value={commissionForm.metal} onChange={(e) => setCommissionForm({ ...commissionForm, metal: e.target.value })} style={{ width: '100%', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }}>
                        <option>18k Yellow Gold</option>
                        <option>18k White Gold</option>
                        <option>Rose Gold</option>
                        <option>925 Sterling Silver</option>
                        <option>Platinum</option>
                      </select>
                    </div>
                    <div>
                      <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Est. Budget</label>
                      <select value={commissionForm.budget} onChange={(e) => setCommissionForm({ ...commissionForm, budget: e.target.value })} style={{ width: '100%', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', backgroundColor: '#ffffff' }}>
                        <option>$500 - $1,000</option>
                        <option>$1,000 - $2,500</option>
                        <option>$2,500 - $5,000</option>
                        <option>$5,000+</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={{ fontSize: '10px', fontWeight: '600', textTransform: 'uppercase', letterSpacing: '1px', display: 'block', marginBottom: '6px' }}>Idea Details & Notes</label>
                    <textarea required placeholder="Describe what you have in mind (e.g. ring sizing, gemstone type)..." rows={4} value={commissionForm.notes} onChange={(e) => setCommissionForm({ ...commissionForm, notes: e.target.value })} style={{ width: '100%', boxSizing: 'border-box', border: '1px solid #E2E8E5', padding: '10px 12px', fontSize: '14px', borderRadius: '4px', outline: 'none', resize: 'vertical' }} />
                  </div>

                  <button
                    type="submit"
                    style={{
                      width: '100%',
                      backgroundColor: '#1C3D2B',
                      color: '#FFFFFF',
                      border: 'none',
                      padding: '14px 0',
                      fontWeight: '600',
                      fontSize: '12px',
                      letterSpacing: '2px',
                      textTransform: 'uppercase',
                      cursor: 'pointer',
                      borderRadius: '4px',
                      marginTop: '10px',
                      transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#A8926F'}
                    onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#1C3D2B'}
                  >
                    Submit Commission Request
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      )}

      {/* FOOTER */}
      <footer style={{
        borderTop: '1px solid #E2E8E5',
        padding: '60px 40px',
        backgroundColor: '#F5F7F6', // Platinum Light Grey
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: '24px'
      }}>
        <div style={{ display: 'flex', gap: '40px' }} className="jewelry-footer-links">
          <button onClick={() => setActiveTab('home')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>Home</button>
          <button onClick={() => setActiveTab('store')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>Store</button>
          <button onClick={() => setActiveTab('about')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>About</button>
          <button onClick={() => setActiveTab('contact')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: '10px', fontWeight: '600', letterSpacing: '2px', textTransform: 'uppercase' }}>Contact</button>
        </div>
        <div style={{ fontSize: '11px', color: '#8e919a', letterSpacing: '1px', textTransform: 'uppercase', display: 'flex', gap: '20px', alignItems: 'center' }}>
          <span>&copy; {new Date().getFullYear()} AURELIA ATELIER</span>
          <span>•</span>
          <span>ESTABLISHED 2021</span>
        </div>
      </footer>

      {/* RESPONSIVE LAYOUT SCALING */}
      <style>{`
        .jewelry-desktop-nav { display: flex; }
        .jewelry-mobile-toggle { display: none; }
        @media (max-width: 900px) {
          .jewelry-desktop-nav { display: none !important; }
          .jewelry-mobile-toggle { display: block !important; }
          header { padding: 0 24px !important; }
          .jewelry-hero-grid { grid-template-columns: 1fr !important; gap: 40px !important; min-height: auto !important; }
          .jewelry-hero-carousel { height: 380px !important; }
          .jewelry-home-categories { grid-template-columns: 1fr 1fr !important; }
          .jewelry-masonry-grid { grid-template-columns: 1fr 1fr !important; }
        }
        @media (max-width: 768px) {
          .jewelry-about-flex { grid-template-columns: 1fr !important; gap: 40px !important; }
          .jewelry-collage-container { height: 380px !important; }
          .jewelry-home-categories { grid-template-columns: 1fr !important; }
          .jewelry-masonry-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
}
