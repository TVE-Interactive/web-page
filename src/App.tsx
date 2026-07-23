import { useState, useEffect } from 'react'
import {
  Sun,
  Moon,
  Check,
  ArrowUpRight,
  Layout,
  Cloud,
  Database,
  User,
  Mail,
  Globe,
  Briefcase,
  MessageSquare,
  BookOpen
} from 'lucide-react'
import './App.css'
import RestaurantTemplate from './RestaurantTemplate'
import JewelryStoreTemplate from './JewelryStoreTemplate'
import CrmPlayground from './CrmPlayground'
import BlogTemplate from './BlogTemplate'
import PersonalBlog from './PersonalBlog'
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBiMuGo-qih_AyobRuiabkN6BgqKKuGAB0",
  authDomain: "tony-v-evans.firebaseapp.com",
  projectId: "tony-v-evans",
  storageBucket: "tony-v-evans.firebasestorage.app",
  messagingSenderId: "376023207759",
  appId: "1:376023207759:web:d2954d8f416c58a977bf3a",
  measurementId: "G-60CJSXYWV3"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const analytics = getAnalytics(app);

function App() {
  const [currentView, setCurrentView] = useState<'portfolio' | 'restaurant' | 'jewelry' | 'crm' | 'blog' | 'personal-blog' | 'og-preview' | '404'>(() => {
    const hash = window.location.hash;
    if (hash === '' || hash === '#') return 'portfolio';
    if (hash === '#/restaurant') return 'restaurant';
    if (hash === '#/jewelry') return 'jewelry';
    if (hash === '#/crm') return 'crm';
    if (hash === '#/blog') return 'blog';
    if (hash.startsWith('#/articles') || hash.startsWith('#/my-blog')) return 'personal-blog';
    if (hash === '#/og-preview') return 'og-preview';
    return '404';
  });

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash === '' || hash === '#') {
        setCurrentView('portfolio');
      } else if (hash === '#/restaurant') {
        setCurrentView('restaurant');
      } else if (hash === '#/jewelry') {
        setCurrentView('jewelry');
      } else if (hash === '#/crm') {
        setCurrentView('crm');
      } else if (hash === '#/blog') {
        setCurrentView('blog');
      } else if (hash.startsWith('#/articles') || hash.startsWith('#/my-blog')) {
        setCurrentView('personal-blog');
      } else if (hash === '#/og-preview') {
        setCurrentView('og-preview');
      } else {
        setCurrentView('404');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: 'portfolio' | 'restaurant' | 'jewelry' | 'crm' | 'blog' | 'personal-blog' | 'og-preview' | '404') => {
    if (view === 'restaurant') {
      window.location.hash = '#/restaurant';
    } else if (view === 'jewelry') {
      window.location.hash = '#/jewelry';
    } else if (view === 'crm') {
      window.location.hash = '#/crm';
    } else if (view === 'blog') {
      window.location.hash = '#/blog';
    } else if (view === 'personal-blog') {
      window.location.hash = '#/articles';
    } else if (view === 'og-preview') {
      window.location.hash = '#/og-preview';
    } else if (view === 'portfolio') {
      window.location.hash = '';
    }
    setCurrentView(view);
  };

  // Theme state: default matches dark preference
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')

  // Custom toast popup notification state variables
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')

  // Contact Form state: inputs binding
  const [formData, setFormData] = useState({ name: '', email: '', website: '', businessName: '', message: 'I would like to request a free website audit.' })

  // Active project preview state
  interface Project {
    id: string;
    title: string;
    desc: string;
    url: string;
    image: string;
  }
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  // Listen for Escape key to close the modal overlay
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveProject(null);
      }
    };
    if (activeProject) {
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeProject]);

  // Submission request state
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  // Rate limiting state: max 3 successful submissions per 24 hours
  const [rateLimited, setRateLimited] = useState(false)

  // Check rate limit on component mount
  useEffect(() => {
    try {
      const submissionsStr = localStorage.getItem('tve_submissions')
      if (submissionsStr) {
        const timestamps: number[] = JSON.parse(submissionsStr)
        const now = Date.now()
        const oneDay = 24 * 60 * 60 * 1000
        const activeTimestamps = timestamps.filter(t => (now - t) < oneDay)
        if (activeTimestamps.length >= 3) {
          setRateLimited(true)
        }
      }
    } catch (e) {
      // Ignore localStorage issues
    }
  }, [])

  // Helper to record successful submission timestamp
  const recordSubmission = () => {
    try {
      const submissionsStr = localStorage.getItem('tve_submissions')
      const now = Date.now()
      const timestamps: number[] = submissionsStr ? JSON.parse(submissionsStr) : []
      timestamps.push(now)
      localStorage.setItem('tve_submissions', JSON.stringify(timestamps))

      const oneDay = 24 * 60 * 60 * 1000
      const activeTimestamps = timestamps.filter(t => (now - t) < oneDay)
      if (activeTimestamps.length >= 3) {
        setRateLimited(true)
      }
    } catch (e) {
      // Ignore localStorage issues
    }
  }

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (rateLimited) {
      setFormState('error')
      return
    }
    setFormState('submitting')
    try {
      const res = await fetch('https://formsubmit.co/ajax/tonyvictorevans@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      })
      if (res.ok) {
        setFormState('success')
        recordSubmission()
        setFormData({ name: '', email: '', website: '', businessName: '', message: 'I would like to request a free website audit.' })
      } else {
        setFormState('error')
      }
    } catch (err) {
      setFormState('error')
    }
  }

  // Sync state selection to HTML attribute to trigger corresponding data-theme CSS variables
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  // Intersection Observer for scroll-driven fade/pop transitions
  useEffect(() => {
    const observerOptions = {
      root: null,
      rootMargin: '0px 0px -60px 0px',
      threshold: 0.05
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    const observeElements = () => {
      const animElements = document.querySelectorAll('.scroll-appear-text:not(.animate-in), .scroll-pop-box:not(.animate-in)');
      animElements.forEach(el => observer.observe(el));
    };

    observeElements();

    const mutationObserver = new MutationObserver(() => {
      observeElements();
    });

    mutationObserver.observe(document.body, {
      childList: true,
      subtree: true
    });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const copyEmailToClipboard = () => {
    const email = 'tonyvictorevans@gmail.com'
    navigator.clipboard.writeText(email)
      .then(() => {
        setToastMessage('Email address copied!')
        setToastVisible(true)
        setTimeout(() => {
          setToastVisible(false)
        }, 3000)
      })
      .catch(() => {
        setToastMessage('Failed to copy. Mail tonyvictorevans@gmail.com')
        setToastVisible(true)
        setTimeout(() => {
          setToastVisible(false)
        }, 3500)
      })
  }

  const skills = [
    'Web Development & Design',
    'Business Software & SaaS Solutions',
    'Secure Online Payments & Billing',
    'Modern Web Technologies (React, TypeScript, Node.js)',
    'Secure Database Design & Integration',
    'API Integration & Automation',
    'User Interface & Experience (UI/UX) Design',
    'Speed & Performance Optimization',
    'Cloud Hosting & Support'
  ]

  const services = [
    {
      title: 'Web Design & Development',
      desc: 'Building responsive websites and high-performance web applications designed to load quickly, look great on all devices, and support secure online payments.',
      icon: Layout
    },
    {
      title: 'Hosting & Upkeep',
      desc: 'Setting up secure hosting, managing domains and SSL certificates (for that secure padlock in the browser), monitoring website speed and health, and providing ongoing support and updates.',
      icon: Cloud
    },
    {
      title: 'Database & Server Administration',
      desc: 'Designing secure databases, configuring safe access rules, managing cloud servers, and building automated tools to streamline your business operations.',
      icon: Database
    }
  ]

  const projects: Project[] = [
    {
      id: 'restaurant',
      title: "Tier I: L'Ambroisie",
      desc: "A high-end digital dining experience. Features fluid micro-interactions, responsive seasonal menus, and a seamless Resy booking reservation integration.",
      url: '#/restaurant',
      image: '/screen-02.png'
    },
    {
      id: 'blog',
      title: 'Tier II: Chronicle Reader',
      desc: "An elegant, minimalist editorial blog template. Features beautiful serif typography, light and dark parchment modes, and a markdown editor with a live preview pane.",
      url: '#/blog',
      image: '/screen-06.png'
    },
    {
      id: 'jewelry',
      title: 'Tier III: Aurelia Atelier',
      desc: "An immersive luxury e-commerce boutique. Features dynamic product filtering, persistent carts, Stripe checkout, and an editorial gallery showcasing handcrafted jewelry.",
      url: '#/jewelry',
      image: '/screen-05.png'
    },
    {
      id: 'crm',
      title: 'Tier IV: Haven Portal',
      desc: "A premium real estate agent console. Includes an interactive live-syncing Firebase database feed that updates properties, leads, and document vaults in real-time.",
      url: '#/crm',
      image: '/screen-01.png'
    }
  ]

  if (currentView === 'restaurant') {
    return <RestaurantTemplate onBack={() => navigateTo('portfolio')} />;
  }

  if (currentView === 'jewelry') {
    return <JewelryStoreTemplate onBack={() => navigateTo('portfolio')} />;
  }

  if (currentView === 'crm') {
    return <CrmPlayground onBack={() => navigateTo('portfolio')} />;
  }

  if (currentView === 'blog') {
    return <BlogTemplate onBack={() => navigateTo('portfolio')} />;
  }

  if (currentView === 'personal-blog') {
    return <PersonalBlog onBack={() => navigateTo('portfolio')} theme={theme} onToggleTheme={toggleTheme} />;
  }

  if (currentView === 'og-preview') {
    return (
      <div style={{
        backgroundColor: '#0b0f0c', // Dark Forest Green Background
        backgroundImage: `
          radial-gradient(circle at 20% 30%, rgba(167, 243, 208, 0.05) 0%, transparent 40%),
          radial-gradient(circle at 80% 70%, rgba(167, 243, 208, 0.03) 0%, transparent 40%),
          radial-gradient(rgba(167, 243, 208, 0.15) 1px, transparent 1px)
        `,
        backgroundSize: '100% 100%, 100% 100%, 24px 24px',
        width: '100vw',
        height: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxSizing: 'border-box',
        overflow: 'hidden',
        position: 'relative'
      }}>
        {/* Card wrapper representing the 1.91:1 ratio (approx 800x420) */}
        <div style={{
          width: '800px',
          height: '420px',
          background: 'rgba(19, 25, 21, 0.75)',
          backdropFilter: 'blur(20px)',
          border: '1px solid rgba(167, 243, 208, 0.18)',
          borderRadius: '16px',
          boxShadow: '0 30px 80px rgba(0, 0, 0, 0.6), inset 0 1px 0 rgba(255, 255, 255, 0.05)',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          padding: '40px',
          boxSizing: 'border-box',
          position: 'relative'
        }}>
          {/* Tech/Design Crosshairs decoration in card corners */}
          <span style={{ position: 'absolute', top: '16px', left: '16px', color: 'rgba(167, 243, 208, 0.35)', fontSize: '12px', fontFamily: 'monospace' }}>+</span>
          <span style={{ position: 'absolute', top: '16px', right: '16px', color: 'rgba(167, 243, 208, 0.35)', fontSize: '12px', fontFamily: 'monospace' }}>+</span>
          <span style={{ position: 'absolute', bottom: '16px', left: '16px', color: 'rgba(167, 243, 208, 0.35)', fontSize: '12px', fontFamily: 'monospace' }}>+</span>
          <span style={{ position: 'absolute', bottom: '16px', right: '16px', color: 'rgba(167, 243, 208, 0.35)', fontSize: '12px', fontFamily: 'monospace' }}>+</span>

          {/* Inner content wrapper */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '36px',
            maxWidth: '100%'
          }}>
            {/* Logo */}
            <img
              src="/logo.png"
              alt="Tony V Evans Logo"
              style={{
                width: '120px',
                height: '120px',
                objectFit: 'contain',
                filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.3))'
              }}
            />
            {/* Typography */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h1 style={{
                fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
                fontSize: '48px',
                fontWeight: '700',
                letterSpacing: '6px',
                color: '#ffffff',
                margin: 0,
                lineHeight: '1.1',
                textTransform: 'uppercase'
              }}>
                Tony V Evans
              </h1>
              <div style={{
                height: '1px',
                backgroundColor: 'rgba(167, 243, 208, 0.25)',
                width: '100%',
                margin: '8px 0'
              }} />
              <p style={{
                fontFamily: "'Space Grotesk', 'Plus Jakarta Sans', sans-serif",
                fontSize: '13px',
                fontWeight: '600',
                letterSpacing: '5px',
                color: '#a7f3d0', // Sage-mint color
                margin: 0,
                textTransform: 'uppercase'
              }}>
                Website Developer &amp; Digital Designer
              </p>
            </div>
          </div>

          {/* Subtle URL mark at the bottom */}
          <div style={{
            position: 'absolute',
            bottom: '24px',
            fontFamily: 'monospace',
            fontSize: '9px',
            letterSpacing: '2px',
            color: 'rgba(167, 243, 208, 0.45)'
          }}>
            TONYVEVANS.COM
          </div>
        </div>
      </div>
    );
  }

  if (currentView === '404') {
    return (
      <div className="portfolio-container" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '60vh', textAlign: 'center' }}>
        <header className="hero-section" style={{ textAlign: 'center', marginBottom: '2rem' }}>
          <h1 className="hero-title" style={{ fontSize: '5rem', marginBottom: '0.5rem' }}>404</h1>
          <p className="hero-subtitle" style={{ fontSize: '1.25rem' }}>PAGE NOT FOUND</p>
        </header>
        <section className="section-block" style={{ marginBottom: '2rem' }}>
          <p className="bio-paragraph" style={{ fontSize: '1.1rem', color: 'var(--text-muted)' }}>
            The resource you are looking for has been moved, deleted, or doesn't exist.
          </p>
        </section>
        <div>
          <button
            onClick={() => navigateTo('portfolio')}
            className="primary-submit-btn"
            style={{ padding: '0.6rem 2rem' }}
          >
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="portfolio-container">
      {/* Floating Settings/Theme controls */}
      <div className="floating-controls">
        <button
          onClick={copyEmailToClipboard}
          className="floating-btn"
          title="Copy email to clipboard"
        >
          {toastVisible ? <Check size={12} style={{ color: 'var(--accent-cyan)' }} /> : null}
          <span>{toastVisible ? 'Copied!' : 'CONNECT WITH ME'}</span>
        </button>
        <button
          onClick={toggleTheme}
          className="floating-btn"
          title={`Toggle display theme to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
        </button>
      </div>

      {/* Header Profile Title */}
      <header className="hero-section-container">
        <div className="hero-text-block">
          <h1 className="hero-title scroll-appear-text">Tony V Evans</h1>
          <p className="hero-subtitle scroll-appear-text" style={{ transitionDelay: '100ms' }}>Website Developer &amp; Digital Designer</p>
        </div>
        <img src="/logo.png" alt="Tony V Evans Logo" className="hero-accent-graphic scroll-pop-box" style={{ transitionDelay: '200ms' }} />
      </header>

      {/* Contact / Capture Section */}
      <section className="contact-section-frame scroll-pop-box" aria-labelledby="contact-label">
        <h2 id="contact-label" className="section-title scroll-appear-text">Get a Free Website Audit</h2>
        <form onSubmit={handleFormSubmit} className="contact-form">
          <div className="form-group-row">
            <div className="form-group scroll-appear-text" style={{ transitionDelay: '100ms' }}>
              <label htmlFor="form-name" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <User size={12} style={{ color: 'var(--text-muted)' }} />
                <span>Name</span>
              </label>
              <input
                id="form-name"
                type="text"
                required
                className="form-text-input"
                placeholder="Your Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              />
            </div>

            <div className="form-group scroll-appear-text" style={{ transitionDelay: '150ms' }}>
              <label htmlFor="form-email" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Mail size={12} style={{ color: 'var(--text-muted)' }} />
                <span>Email</span>
              </label>
              <input
                id="form-email"
                type="email"
                required
                className="form-text-input"
                placeholder="your.email@example.com"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group-row">
            <div className="form-group scroll-appear-text" style={{ transitionDelay: '200ms' }}>
              <label htmlFor="form-website" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Globe size={12} style={{ color: 'var(--text-muted)' }} />
                <span>Website URL</span>
              </label>
              <input
                id="form-website"
                type="url"
                required
                className="form-text-input"
                placeholder="https://yourwebsite.com"
                value={formData.website}
                onChange={(e) => setFormData({ ...formData, website: e.target.value })}
              />
            </div>

            <div className="form-group scroll-appear-text" style={{ transitionDelay: '225ms' }}>
              <label htmlFor="form-business" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Briefcase size={12} style={{ color: 'var(--text-muted)' }} />
                <span>Business Name</span>
              </label>
              <input
                id="form-business"
                type="text"
                className="form-text-input"
                placeholder="Your Business Name (Optional)"
                value={formData.businessName}
                onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
              />
            </div>
          </div>

          <div className="form-group scroll-appear-text" style={{ transitionDelay: '250ms' }}>
            <label htmlFor="form-message" className="form-label" style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <MessageSquare size={12} style={{ color: 'var(--text-muted)' }} />
              <span>Message</span>
            </label>
            <textarea
              id="form-message"
              required
              className="form-text-input"
              rows={4}
              style={{ minHeight: '100px', resize: 'vertical' }}
              placeholder="Tell me a bit about your website or specific areas you'd like audited..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          <div className="submit-button-row scroll-appear-text" style={{ transitionDelay: '300ms' }}>
            <button
              type="submit"
              disabled={formState === 'submitting' || rateLimited}
              className="primary-submit-btn"
            >
              <span>{rateLimited ? 'Send Limit Reached' : formState === 'submitting' ? 'Submitting...' : 'Request Free Audit'}</span>
              <ArrowUpRight size={14} />
            </button>
          </div>

          {formState === 'success' && (
            <p className="status-message success" role="status">
              Message sent successfully! I will follow up with you shortly.
            </p>
          )}
          {formState === 'error' && !rateLimited && (
            <p className="status-message error" role="alert">
              Failed to send. Please try again.
            </p>
          )}
          {rateLimited && (
            <p className="status-message error" role="alert">
              Submission limit exceeded (Max 3 submissions / 24h).
            </p>
          )}
        </form>
      </section>

      <section className="section-block" aria-label="About Me">
        <h2 className="section-title scroll-appear-text">About Me</h2>
        <div className="about-me-container">
          <p className="bio-paragraph scroll-appear-text" style={{ transitionDelay: '100ms' }}>
            Based in Corvallis, Oregon, I build high-performance websites and digital tools that help businesses grow and run smoothly. Under <a href="https://tveinteractive.com" target="_blank" rel="noopener noreferrer" className="code-keyword" style={{ textDecoration: 'none' }}>TVE Interactive <ArrowUpRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /></a>, I design and develop secure web applications from the ground up using modern, reliable technologies (like <span className="code-variable">React</span>, <span className="code-variable">TypeScript</span>, and <span className="code-variable">Node.js</span>), focusing on clean user interfaces, fast load times, and simple, beautiful user experiences. I specialize in launching business applications and setting up secure online payment &amp; billing systems so you can focus on running your business.
          </p>
          <img src="/me.png" alt="Tony V Evans" className="about-me-avatar scroll-pop-box" style={{ transitionDelay: '200ms' }} />
        </div>
      </section>

      {/* Core Skills Section */}
      <section className="section-block" aria-label="Core Skills">
        <h2 className="section-title scroll-appear-text">Core Skills</h2>
        <div className="skills-list">
          {skills.map((skill, index) => (
            <div
              className="skill-row scroll-pop-box"
              key={skill}
              style={{ transitionDelay: `${index * 50}ms` }}
            >
              <span className="skill-bullet">◆</span>
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Offered Services Section */}
      <section className="section-block" aria-labelledby="services-label">
        <h2 id="services-label" className="section-title scroll-appear-text">Services Offered</h2>
        <div className="services-list">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div
                key={service.title}
                className="service-item scroll-pop-box"
                style={{ transitionDelay: `${index * 100}ms` }}
              >
                <h3 className="service-title" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <IconComponent size={18} style={{ color: 'var(--accent-yellow)', flexShrink: 0 }} />
                  <span>{service.title}</span>
                </h3>
                <p className="service-desc">{service.desc}</p>
              </div>
            );
          })}
        </div>
      </section>

      {/* Visual Showcase Section */}
      <section className="section-block" aria-labelledby="showcase-label">
        <h2 id="showcase-label" className="section-title scroll-appear-text">Design, Hosting &amp; Support</h2>
        <div className="image-showcase-grid">
          <div className="showcase-card scroll-pop-box" style={{ transitionDelay: '100ms' }}>
            <div className="showcase-img-container">
              <img
                src="https://images.unsplash.com/photo-1586717791821-3f44a563fa4c?q=80&w=800&auto=format&fit=crop"
                alt="Aesthetic UI/UX wireframing and mobile layout design process"
                className="showcase-img"
              />
            </div>
            <div className="showcase-caption">
              <span className="showcase-tag">DESIGN</span>
              <p className="showcase-text">Custom digital design built around clean typography, structured layout grids, and subtle, interactive micro-animations that elevate your brand's presence.</p>
            </div>
          </div>

          <div className="showcase-card scroll-pop-box" style={{ transitionDelay: '200ms' }}>
            <div className="showcase-img-container">
              <img
                src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop"
                alt="Abstract cloud server network visualization"
                className="showcase-img"
              />
            </div>
            <div className="showcase-caption">
              <span className="showcase-tag">HOSTING</span>
              <p className="showcase-text">Configured on global content networks with automated SSL, custom domain mapping, and clean server setup. Fast page load speeds, secure lock icons, and zero maintenance headaches.</p>
            </div>
          </div>

          <div className="showcase-card scroll-pop-box" style={{ transitionDelay: '300ms' }}>
            <div className="showcase-img-container">
              <img
                src="https://images.unsplash.com/photo-1531538606174-0f90ff5dce83?q=80&w=800&auto=format&fit=crop"
                alt="Minimalist desk workspace with warm morning sunlight"
                className="showcase-img"
              />
            </div>
            <div className="showcase-caption">
              <span className="showcase-tag">SUPPORT</span>
              <p className="showcase-text">Direct developer support for quick content updates, security monitoring, and ongoing technical revisions when you need them.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section className="section-block" aria-labelledby="projects-label">
        <h2 id="projects-label" className="section-title scroll-appear-text">Examples</h2>

        <div className="projects-list">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="project-item-interactive scroll-pop-box"
              onClick={() => setActiveProject(project)}
              style={{ cursor: 'pointer', transitionDelay: `${index * 100}ms` }}
            >
              <div className="project-header-row">
                <span className="project-name-trigger">
                  {project.title}
                </span>
                <span className="project-click-hint">&rarr;</span>
              </div>
              <p className="project-desc">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Projects Modal Overlay */}
      {activeProject && (
        <div
          className="preview-modal-overlay"
          onClick={() => setActiveProject(null)}
          role="dialog"
          aria-modal="true"
        >
          <div
            className="preview-modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close-corner-btn"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
            >
              &times;
            </button>
            <div className="modal-image-wrapper">
              <img
                src={activeProject.image}
                alt={`Screenshot of ${activeProject.title}`}
                className="modal-image"
              />
            </div>
            <div className="modal-info-block">
              <h3 className="modal-project-title">{activeProject.title}</h3>
              <p className="modal-project-desc">{activeProject.desc}</p>

              <div className="preview-actions-row">
                <a
                  href={activeProject.url}
                  target={activeProject.url.startsWith('#') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="preview-btn primary"
                >
                  <span>Visit Website</span>
                  <ArrowUpRight size={14} />
                </a>
                <button
                  onClick={() => setActiveProject(null)}
                  className="preview-btn secondary"
                >
                  Close Preview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Footer Area */}
      <footer className="footer-area">
        <div className="footer-blog-block scroll-appear-text">
          <a
            href="#/articles"
            onClick={(e) => {
              e.preventDefault();
              navigateTo('personal-blog');
            }}
            className="footer-blog-link"
          >
            <BookOpen size={16} style={{ color: 'var(--accent-orange)' }} />
            <span>Read My Blog</span>
            <ArrowUpRight size={14} />
          </a>
        </div>

        <h3 className="section-title scroll-appear-text" style={{ fontSize: '1.15rem' }}>Social Profiles</h3>
        <div className="socials-list-row">
          <a href="https://github.com/TVE-Interactive" target="_blank" rel="noopener noreferrer" className="social-badge-link scroll-pop-box" title="GitHub" style={{ transitionDelay: '0ms' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a href="https://instagram.com/tonyvevans" target="_blank" rel="noopener noreferrer" className="social-badge-link scroll-pop-box" title="Instagram" style={{ transitionDelay: '75ms' }}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a href="https://discord.gg/n8HDH5fmUJ" target="_blank" rel="noopener noreferrer" className="social-badge-link scroll-pop-box" title="Discord" style={{ transitionDelay: '150ms' }}>
            <svg width="20" height="20" viewBox="0 0 127.14 96.36" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.4-5c.87-.64,1.71-1.32,2.51-2a75.7,75.7,0,0,0,72.76,0c.8,0.71,1.64,1.39,2.51,2a68.43,68.43,0,0,1-10.4,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.07,48.49,122.9,25.66,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.88,46,53.88,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.12,46,96.12,53,91,65.69,84.69,65.69Z" />
            </svg>
          </a>
        </div>
        <p className="copyright-text-line scroll-appear-text" style={{ transitionDelay: '225ms' }}>
          &copy; {new Date().getFullYear()} Tony V Evans. All rights reserved.
        </p>
        <p className="made-in-oregon-line scroll-appear-text" style={{ transitionDelay: '300ms' }}>
          MADE IN OREGON
        </p>
      </footer>

      {/* Copy Toast notifications */}
      <div className={`toast-container ${toastVisible ? 'show' : ''}`} role="alert" aria-live="polite">
        <div className="toast">
          <Check size={18} />
          <span>{toastMessage}</span>
        </div>
      </div>
    </div>
  )
}

export default App
