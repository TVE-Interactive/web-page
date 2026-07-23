import { useState, useEffect } from 'react';
import { ArrowLeft, Sun, Moon, Calendar, Clock, Search, User } from 'lucide-react';
import personalPostsData from './data/blogPosts.json';

interface PersonalBlogProps {
  onBack: () => void;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
}

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  tags: string[];
  content: string[];
}

const PERSONAL_POSTS: BlogPost[] = personalPostsData as BlogPost[];

const parseInlineMarkdown = (text: string) => {
  const escaped = text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;');
  const html = escaped.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
};

export default function PersonalBlog({ onBack, theme, onToggleTheme }: PersonalBlogProps) {
  const [activePost, setActivePost] = useState<BlogPost | null>(() => {
    const hash = window.location.hash;
    const parts = hash.split('/');
    if (parts.length > 2) {
      const postId = parts[2];
      return PERSONAL_POSTS.find(p => p.id === postId) || null;
    }
    return null;
  });
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const handleHash = () => {
      const hash = window.location.hash;
      const parts = hash.split('/');
      if (parts.length > 2) {
        const postId = parts[2];
        const post = PERSONAL_POSTS.find(p => p.id === postId);
        if (post) {
          setActivePost(post);
          return;
        }
      }
      setActivePost(null);
    };
    window.addEventListener('hashchange', handleHash);
    return () => window.removeEventListener('hashchange', handleHash);
  }, []);

  const filteredPosts = PERSONAL_POSTS.filter(post => {
    const query = searchQuery.toLowerCase();
    return searchQuery === '' || 
      post.title.toLowerCase().includes(query) ||
      post.excerpt.toLowerCase().includes(query) ||
      post.tags.some(t => t.toLowerCase().includes(query)) ||
      post.content.some(c => c.toLowerCase().includes(query));
  });

  return (
    <div className="portfolio-container" style={{ position: 'relative' }}>
      {/* Floating Theme / Controls */}
      <div className="floating-controls">
        <button
          onClick={onBack}
          className="floating-btn"
          title="Return to main portfolio"
        >
          <ArrowLeft size={12} />
          <span>PORTFOLIO</span>
        </button>
        <button
          onClick={onToggleTheme}
          className="floating-btn"
          title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} mode`}
        >
          {theme === 'dark' ? <Sun size={12} /> : <Moon size={12} />}
        </button>
      </div>

      {/* Blog Header */}
      <header className="hero-section-container" style={{ marginBottom: '3rem' }}>
        <div className="hero-text-block">
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <span style={{ fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--accent-orange)', textTransform: 'uppercase', letterSpacing: '0.15em', fontWeight: 600 }}>
              Tony V Evans
            </span>
          </div>
          <h1 className="hero-title" style={{ fontSize: '3rem' }}>Blog &amp; Insights</h1>
          <p className="hero-subtitle">Articles on Web Development, Software Architecture &amp; Digital Design in Corvallis, Oregon</p>
        </div>
      </header>

      {/* Reader View when a post is open */}
      {activePost ? (
        <article className="section-block animate-in" style={{ animation: 'fadeIn 0.3s ease-out' }}>
          <button
            onClick={() => {
              window.location.hash = '#/articles';
              setActivePost(null);
            }}
            style={{
              background: 'none',
              border: 'none',
              color: 'var(--accent-pink)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.85rem',
              fontWeight: 600,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.4rem',
              marginBottom: '2rem',
              padding: 0
            }}
          >
            <ArrowLeft size={14} />
            <span>Back to all articles</span>
          </button>

          <div style={{ marginBottom: '2rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1.5rem' }}>
            <span style={{
              display: 'inline-block',
              backgroundColor: 'var(--badge-bg)',
              color: 'var(--accent-pink)',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.75rem',
              fontWeight: 600,
              padding: '0.25rem 0.75rem',
              borderRadius: '20px',
              textTransform: 'uppercase',
              letterSpacing: '0.05em',
              marginBottom: '1rem'
            }}>
              {activePost.category}
            </span>

            <h2 style={{
              fontSize: '2.2rem',
              fontFamily: 'var(--font-header)',
              color: 'var(--text-main)',
              lineHeight: 1.25,
              marginBottom: '1rem',
              letterSpacing: '-0.01em'
            }}>
              {activePost.title}
            </h2>

            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1.5rem',
              fontFamily: 'var(--font-mono)',
              fontSize: '0.8rem',
              color: 'var(--text-muted)'
            }}>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <User size={12} />
                <span>Tony V Evans</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Calendar size={12} />
                <span>{activePost.date}</span>
              </span>
              <span style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                <Clock size={12} />
                <span>{activePost.readTime}</span>
              </span>
            </div>
          </div>

          <div className="bio-paragraph" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {activePost.content.map((paragraph, idx) => {
              if (paragraph.startsWith('## ')) {
                return (
                  <h3 key={idx} style={{
                    fontFamily: 'var(--font-header)',
                    fontSize: '1.4rem',
                    color: 'var(--text-main)',
                    marginTop: '1.5rem',
                    marginBottom: '0.25rem'
                  }}>
                    {paragraph.replace('## ', '')}
                  </h3>
                );
              }
              if (paragraph.startsWith('* ') || paragraph.startsWith('1. ')) {
                const items = paragraph.split('\n');
                return (
                  <ul key={idx} style={{ paddingLeft: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                    {items.map((item, itemIdx) => (
                      <li key={itemIdx} style={{ color: 'var(--text-main)', fontSize: '1rem' }}>
                        {parseInlineMarkdown(item.replace(/^\* |\d+\.\s*/, ''))}
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={idx} style={{ fontSize: '1.05rem', lineHeight: 1.8, color: 'var(--text-main)' }}>
                  {parseInlineMarkdown(paragraph)}
                </p>
              );
            })}
          </div>

          <div style={{ marginTop: '3rem', paddingTop: '1.5rem', borderTop: '1px solid var(--border-color)', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
            {activePost.tags.map(tag => (
              <span key={tag} style={{
                fontFamily: 'var(--font-mono)',
                fontSize: '0.75rem',
                color: 'var(--text-muted)',
                backgroundColor: 'var(--bg-card)',
                border: '1px solid var(--border-color)',
                padding: '0.2rem 0.6rem',
                borderRadius: '4px'
              }}>
                #{tag}
              </span>
            ))}
          </div>
        </article>
      ) : (
        <>
          {/* Search controls */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            gap: '0.75rem',
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--border-color)',
            borderRadius: '8px',
            padding: '0.6rem 1rem',
            marginBottom: '2.5rem'
          }}>
            <Search size={14} style={{ color: 'var(--text-muted)' }} />
            <input
              type="text"
              placeholder="Search articles by title or keyword..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                background: 'none',
                border: 'none',
                outline: 'none',
                color: 'var(--text-main)',
                fontFamily: 'var(--font-body)',
                fontSize: '0.9rem',
                width: '100%'
              }}
            />
          </div>

          {/* Posts List */}
          <div className="section-block" style={{ marginBottom: '2rem' }}>
            <h2 className="section-title">Articles ({filteredPosts.length})</h2>
            
            {filteredPosts.length === 0 ? (
              <p style={{ color: 'var(--text-muted)', fontFamily: 'var(--font-mono)', padding: '2rem 0' }}>
                No articles found matching your criteria.
              </p>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {filteredPosts.map((post) => (
                  <div
                    key={post.id}
                    className="project-item-interactive scroll-pop-box animate-in"
                    onClick={() => {
                      window.location.hash = `#/articles/${post.id}`;
                      setActivePost(post);
                    }}
                    style={{ cursor: 'pointer', padding: '1.5rem 1rem', borderRadius: '8px' }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                      <span style={{
                        fontSize: '0.72rem',
                        fontFamily: 'var(--font-mono)',
                        color: 'var(--accent-orange)',
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        fontWeight: 600
                      }}>
                        {post.category}
                      </span>
                      <span style={{ fontSize: '0.78rem', fontFamily: 'var(--font-mono)', color: 'var(--text-muted)' }}>
                        {post.date} &bull; {post.readTime}
                      </span>
                    </div>

                    <div className="project-header-row">
                      <h3 className="project-name-trigger" style={{ fontSize: '1.35rem' }}>
                        {post.title}
                      </h3>
                      <span className="project-click-hint">&rarr;</span>
                    </div>

                    <p className="project-desc" style={{ marginTop: '0.5rem', lineHeight: 1.7 }}>
                      {post.excerpt}
                    </p>

                    <div style={{ display: 'flex', gap: '0.4rem', marginTop: '1rem', flexWrap: 'wrap' }}>
                      {post.tags.map(t => (
                        <span key={t} style={{
                          fontSize: '0.7rem',
                          fontFamily: 'var(--font-mono)',
                          color: 'var(--text-muted)',
                          backgroundColor: 'var(--badge-bg)',
                          padding: '0.15rem 0.5rem',
                          borderRadius: '4px'
                        }}>
                          #{t}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </>
      )}

      {/* Footer Back link */}
      <footer className="footer-area" style={{ marginTop: '4rem' }}>
        <button
          onClick={onBack}
          className="footer-blog-link"
          style={{ cursor: 'pointer' }}
        >
          <ArrowLeft size={14} />
          <span>Return to Portfolio</span>
        </button>
        <p className="copyright-text-line" style={{ marginTop: '1rem' }}>
          &copy; {new Date().getFullYear()} Tony V Evans. All rights reserved.
        </p>
        <p className="made-in-oregon-line">
          MADE IN OREGON
        </p>
      </footer>
    </div>
  );
}
