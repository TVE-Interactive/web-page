import { useState, useEffect } from 'react'
import {
  Sun,
  Moon,
  Check,
  ArrowUpRight
} from 'lucide-react'
import './App.css'
import RestaurantTemplate from './RestaurantTemplate'

function App() {
  const [currentView, setCurrentView] = useState<'portfolio' | 'restaurant'>(() => {
    return window.location.hash === '#/restaurant' ? 'restaurant' : 'portfolio';
  });

  useEffect(() => {
    const handleHashChange = () => {
      if (window.location.hash === '#/restaurant') {
        setCurrentView('restaurant');
      } else {
        setCurrentView('portfolio');
      }
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateTo = (view: 'portfolio' | 'restaurant') => {
    if (view === 'restaurant') {
      window.location.hash = '#/restaurant';
    } else {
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
  const [formData, setFormData] = useState({ name: '', email: '', businessName: '', message: 'I would like to request a quote.' })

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
      const res = await fetch('https://formsubmit.co/ajax/tony@tonyvevans.com', {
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
        setFormData({ name: '', email: '', businessName: '', message: 'I would like to request a quote.' })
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

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  const copyEmailToClipboard = () => {
    const email = 'tony@tonyvevans.com'
    navigator.clipboard.writeText(email)
      .then(() => {
        setToastMessage('Email address copied!')
        setToastVisible(true)
        setTimeout(() => {
          setToastVisible(false)
        }, 3000)
      })
      .catch(() => {
        setToastMessage('Failed to copy. Mail tony@tonyvevans.com')
        setToastVisible(true)
        setTimeout(() => {
          setToastVisible(false)
        }, 3500)
      })
  }

  const skills = [
    'Full Stack Web Development',
    'SaaS Product Development & Architecture',
    'Stripe Store & Billing Integrations',
    'React & Vite',
    'TypeScript',
    'Node.js & Express',
    'Firebase NoSQL',
    'Database Security',
    'RESTful API Design',
    'UI/UX Engineering',
    'Performance Optimization',
    'Cloud Deployments & CI/CD'
  ]

  const services = [
    {
      title: 'Web Design & Development',
      desc: 'Building custom websites and performant web applications with a focus on modern layouts, responsive UI, and Stripe billing integrations.'
    },
    {
      title: 'Hosting & Upkeep',
      desc: 'Deploying to secure cloud environments, configuring domain DNS/SSL, monitoring uptime, and providing regular upkeep and edits.'
    },
    {
      title: 'Database & Server Administration',
      desc: 'Designing SQL & NoSQL database architectures, configuring secure access rules, Linux VPS management, containerization, and custom automation scripts.'
    }
  ]

  const projects = [
    {
      title: "L'Ambroisie",
      desc: "Fine dining restaurant template.",
      url: '#/restaurant'
    },
    {
      title: 'BitLinky',
      desc: 'Custom link-in-bio tool for content creators.',
      url: 'https://bitlinky.me'
    },
    {
      title: '86csv',
      desc: 'CSV parser tool for restaurant operations.',
      url: 'https://86csv.com'
    },
    {
      title: 'OutTrade Online',
      desc: 'Persistent virtual stock market video game.',
      url: 'https://outtradeonline.com'
    }
  ]

  if (currentView === 'restaurant') {
    return <RestaurantTemplate onBack={() => navigateTo('portfolio')} />;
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
          <span>{toastVisible ? 'Copied!' : 'tony@tonyvevans.com'}</span>
        </button>
        <button
          onClick={toggleTheme}
          className="floating-btn"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
        >
          {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
        </button>
      </div>

      {/* Contact / Capture Section */}
      <section className="contact-section-frame" aria-labelledby="contact-label">
        <h2 id="contact-label" className="section-title">Get a Custom Design Quote</h2>
        <form onSubmit={handleFormSubmit} className="contact-form">
          <div className="form-group-row">
            <div className="form-group">
              <label htmlFor="form-name" className="form-label">Name</label>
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

            <div className="form-group">
              <label htmlFor="form-email" className="form-label">Email</label>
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

          <div className="form-group">
            <label htmlFor="form-business" className="form-label">Business Name</label>
            <input
              id="form-business"
              type="text"
              className="form-text-input"
              placeholder="Your Business Name (Optional)"
              value={formData.businessName}
              onChange={(e) => setFormData({ ...formData, businessName: e.target.value })}
            />
          </div>

          <div className="form-group">
            <label htmlFor="form-message" className="form-label">Message</label>
            <textarea
              id="form-message"
              required
              className="form-text-input"
              rows={4}
              style={{ minHeight: '100px', resize: 'vertical' }}
              placeholder="Tell me a bit about what you need..."
              value={formData.message}
              onChange={(e) => setFormData({ ...formData, message: e.target.value })}
            />
          </div>

          <div className="submit-button-row">
            <button
              type="submit"
              disabled={formState === 'submitting' || rateLimited}
              className="primary-submit-btn"
            >
              <span>{rateLimited ? 'Send Limit Reached' : formState === 'submitting' ? 'Sending...' : 'Send Request'}</span>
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

      {/* Header Profile Title */}
      <header className="hero-section">
        <h1 className="hero-title">Tony V Evans</h1>
        <p className="hero-subtitle">Full Stack Engineer &amp; Technical Designer</p>
      </header>

      <section className="section-block" aria-label="About Me">
        <h2 className="section-title">About Me</h2>
        <div className="about-me-container">
          <p className="bio-paragraph">
            Results-driven Full Stack Engineer with a strong foundation in modern web technologies, building fast and reliable applications from the UI down to the database. Under <a href="https://tveinteractive.com" target="_blank" rel="noopener noreferrer" className="code-keyword" style={{ textDecoration: 'none' }}>TVE Interactive <ArrowUpRight size={12} style={{ display: 'inline', verticalAlign: 'middle' }} /></a>, I design and engineer digital products using <span className="code-variable">React</span>, <span className="code-variable">Vite</span>, <span className="code-variable">TypeScript</span>, <span className="code-variable">Node.js</span>, and <span className="code-variable">Firebase</span>, with a focus on performance, security, and clean user experiences. I specialize in launching scalable <span className="code-keyword">SaaS applications</span> and implementing robust, secure <span className="code-keyword">Stripe storefront &amp; billing integrations</span>.
          </p>
          <img src="/me.png" alt="Tony V Evans" className="about-me-avatar" />
        </div>
      </section>

      {/* Core Skills Section */}
      <section className="section-block" aria-label="Core Skills">
        <h2 className="section-title">Core Skills</h2>
        <div className="skills-list">
          {skills.map((skill) => (
            <div className="skill-row" key={skill}>
              <span className="skill-bullet">*</span>
              <span>{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Offered Services Section */}
      <section className="section-block" aria-labelledby="services-label">
        <h2 id="services-label" className="section-title">Services Offered</h2>
        <div className="services-list">
          {services.map((service) => (
            <div key={service.title} className="service-item">
              <h3 className="service-title">{service.title}</h3>
              <p className="service-desc">{service.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Featured Projects Section */}
      <section className="section-block" aria-labelledby="projects-label">
        <h2 id="projects-label" className="section-title">Featured Projects</h2>
        <div className="projects-list">
          {projects.map((project) => (
            <div key={project.title} className="project-item">
              <div className="project-header-row">
                <a
                  href={project.url}
                  target={project.url.startsWith('#') ? '_self' : '_blank'}
                  rel="noopener noreferrer"
                  className="project-name-link"
                >
                  <span>{project.title}</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
              <p className="project-desc">{project.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer Social profiles */}
      <footer className="footer-area">
        <h3 className="section-title" style={{ fontSize: '1.15rem' }}>Social Profiles</h3>
        <div className="socials-list-row">
          <a href="https://github.com/TVE-Interactive" target="_blank" rel="noopener noreferrer" className="social-badge-link" title="GitHub">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
              <path d="M9 18c-4.51 2-5-2-7-2" />
            </svg>
          </a>
          <a href="https://threads.net/@tonyvevans" target="_blank" rel="noopener noreferrer" className="social-badge-link" title="Threads">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10c2.81 0 5.376-1.16 7.234-3.033L16.5 16.2c-1.1.8-2.6 1.3-4.5 1.3-3.6 0-6.5-2.9-6.5-6.5S8.4 4.5 12 4.5c3.2 0 5.8 2.3 6.4 5.3.3 1.5-.1 3-.9 4.2-.6.9-1.6 1.5-2.7 1.5-1.1 0-2-.8-2-2.1V9.5c0-.8-.7-1.5-1.5-1.5S9.8 8.7 9.8 9.5v3c0 .8.7 1.5 1.5 1.5.5 0 .9-.2 1.2-.6.5.9 1.5 1.6 2.8 1.6 1.8 0 3.4-1 4.2-2.7.9-1.7 1.2-3.8.8-5.8C19.2 6.1 16 4 12.3 4" />
            </svg>
          </a>
          <a href="https://instagram.com/tonyvevans" target="_blank" rel="noopener noreferrer" className="social-badge-link" title="Instagram">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
            </svg>
          </a>
          <a href="https://discord.gg/n8HDH5fmUJ" target="_blank" rel="noopener noreferrer" className="social-badge-link" title="Discord">
            <svg width="20" height="20" viewBox="0 0 127.14 96.36" fill="currentColor" style={{ display: 'inline-block', verticalAlign: 'middle' }}>
              <path d="M107.7,8.07A105.15,105.15,0,0,0,77.26,0a77.19,77.19,0,0,0-3.3,6.83A96.67,96.67,0,0,0,53.22,6.83,77.19,77.19,0,0,0,49.88,0,105.15,105.15,0,0,0,19.44,8.07C3.66,31.58-1.86,54.65,1,77.53A105.73,105.73,0,0,0,32,96.36a77.7,77.7,0,0,0,6.63-10.85,68.43,68.43,0,0,1-10.4-5c.87-.64,1.71-1.32,2.51-2a75.7,75.7,0,0,0,72.76,0c.8,0.71,1.64,1.39,2.51,2a68.43,68.43,0,0,1-10.4,5,77.7,77.7,0,0,0,6.63,10.85,105.73,105.73,0,0,0,31-18.83C129.07,48.49,122.9,25.66,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53S36.18,40.36,42.45,40.36,53.88,46,53.88,53,48.72,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.24,60,73.24,53S78.41,40.36,84.69,40.36,96.12,46,96.12,53,91,65.69,84.69,65.69Z" />
            </svg>
          </a>
        </div>
        <p className="copyright-text-line">
          &copy; {new Date().getFullYear()} Tony V Evans. All rights reserved.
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
