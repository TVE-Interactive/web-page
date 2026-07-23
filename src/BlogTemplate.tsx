import React, { useState, useEffect } from 'react';
import {
  ArrowLeft,
  Sun,
  Moon,
  BookOpen,
  Edit3,
  Calendar,
  User,
  Clock,
  Search,
  X,
  ChevronRight,
  Sparkles,
  Eye,
  Check
} from 'lucide-react';

interface BlogTemplateProps {
  onBack: () => void;
}

interface Post {
  id: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: string;
  keywords: string[];
  content: string;
  image?: string;
}

const PRE_SEEDED_POSTS: Post[] = [
  {
    id: 'quiet-ritual-reading',
    title: 'The Quiet Ritual of Reading',
    subtitle: 'How minimalist digital spaces restore our capacity for deep attention.',
    author: 'Evelyn Thorne',
    date: 'July 10, 2026',
    readTime: '4 min read',
    keywords: ['Minimalism', 'Reading', 'Attention', 'Design'],
    image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=800&q=80',
    content: `In a digital landscape defined by relentless notifications and flashing visual noise, the simple act of reading has become a quiet act of resistance. The design of online spaces dictates how we think, how long we stay, and how deeply we engage.

## The Architecture of Space

Modern interfaces are optimized for the click—the quick transaction, the rapid scroll. In contrast, editorial design values the *pause*. Large margins, deliberate vertical rhythm, and generous whitespace are not empty space; they are the breathing room necessary for comprehension.

> "Whitespace is like the silence between notes in music. Without it, there is only noise."

![An open book resting on a warm wooden sill in a quiet study.](https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=800&q=80)

## Typography as Voice

Choosing a typeface is akin to choosing a physical room to speak in. Serif typefaces like **Cormorant Garamond** invite the eye to slow down. The details of the letters—their calligraphic stems and delicate serifs—lead the reader from word to word with a quiet gravity.

When we build reader-focused templates, we aim for:
- **Vertical Rhythm**: Lining up headers and body lines consistently.
- **Optimal Line Widths**: Keeping content between \`60-70\` characters per line for maximum readability.
- **Muted Contrast**: Avoiding harsh pure-black text on pure-white backgrounds.

By stripping away the sidebars, the floating social buttons, and the blinking banners, we invite the reader back to a singular focus: the text itself.`
  },
  {
    id: 'digital-sanctuary',
    title: 'Crafting a Digital Sanctuary',
    subtitle: 'A case for web spaces that prioritize human peace over infinite scroll.',
    author: 'Julian Bell',
    date: 'June 28, 2026',
    readTime: '3 min read',
    keywords: ['Sanctuary', 'Philosophy', 'Web Dev', 'UX'],
    image: 'https://images.unsplash.com/photo-1518156677180-95a2893f3e9f?auto=format&fit=crop&w=800&q=80',
    content: `What if our web applications were designed to feel like libraries instead of theme parks? 

## Designing for the Mind

The concept of the *Digital Sanctuary* is built on three simple principles:
1. **Consent-Driven Interaction**: No auto-playing media, no invasive alerts.
2. **Aesthetic Serenity**: A color palette that mimics natural elements—warm linen, soft charcoal slate, and organic ochres.
3. **Finiteness**: A structured beginning and a clear end.

![A serene workstation with soft natural light streaming through blinds.](https://images.unsplash.com/photo-1527689368864-3a821dbccc34?auto=format&fit=crop&w=800&q=80)

Let's look at this simple code snippet representing a mindful session:
\`\`\`js
function createSanctuary() {
  const connection = establishFocus();
  while (connection.isDeep) {
    silenceNotifications();
    renderSerifText();
  }
}
\`\`\`

When we respect the user's cognitive limits, we build trust. A minimal reader blog is an exercise in this philosophy. It does not demand. It simply sits, waits, and welcomes.`
  },
  {
    id: 'return-of-serif',
    title: 'The Eternal Return of the Serif',
    subtitle: 'Why literature, fashion, and modern editorial projects are returning to calligraphic roots.',
    author: 'Clara Mercer',
    date: 'May 15, 2026',
    readTime: '5 min read',
    keywords: ['Typography', 'Serif', 'History', 'Fashion'],
    image: 'https://images.unsplash.com/photo-1509281373149-e957c6296406?auto=format&fit=crop&w=800&q=80',
    content: `For the past two decades, the web has been dominated by geometric, clean sans-serifs. From startup logos to operating system interfaces, everything was flattened into uniform line widths. But the serif is making an elegant return.

## Why We Need Details

Sans-serif fonts are designed for clarity at tiny resolutions. But as screens become high-density retina displays, the technical constraints of the early web have vanished. 

![Elegant letterpress layouts showing the ink depth of classic fonts.](https://images.unsplash.com/photo-1526304640581-d334cdbbf45e?auto=format&fit=crop&w=800&q=80)

Serif typefaces carry *history*. They connect us to print:
- **The Roman Letterform**: Carved in stone, designed to catch shadows.
- **The Gutenberg Press**: The weight of ink pressing into damp paper.
- **The Editorial Grid**: The layout that made newspapers the primary archive of human thought.

As we transition into a post-information age, readers are seeking texture. The return of the serif is not nostalgia; it is a search for meaning.`
  }
];

export default function BlogTemplate({ onBack }: BlogTemplateProps) {
  // Theme state (local toggler)
  const [blogTheme, setBlogTheme] = useState<'light' | 'dark'>('light');

  // Navigation states: 'feed' | 'read' | 'new-post'
  const [view, setView] = useState<'feed' | 'read' | 'new-post'>('feed');
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);

  // Search & filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedKeyword, setSelectedKeyword] = useState<string | null>(null);

  // Post List state (persisted in localStorage)
  const [posts, setPosts] = useState<Post[]>(() => {
    const saved = localStorage.getItem('tve_blog_posts');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Check if default pre-seeded posts in cache are outdated (missing images or markdown inline images)
        const isOutdated = parsed.some((post: any) =>
          PRE_SEEDED_POSTS.some(seed => seed.id === post.id && (!post.image || !post.content.includes('![')))
        );
        if (isOutdated) {
          localStorage.setItem('tve_blog_posts', JSON.stringify(PRE_SEEDED_POSTS));
          return PRE_SEEDED_POSTS;
        }
        return parsed;
      } catch (e) {
        return PRE_SEEDED_POSTS;
      }
    }
    return PRE_SEEDED_POSTS;
  });

  // Editor Form States
  const [newTitle, setNewTitle] = useState('');
  const [newSubtitle, setNewSubtitle] = useState('');
  const [newAuthor, setNewAuthor] = useState('');
  const [newKeywords, setNewKeywords] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newImage, setNewImage] = useState('');
  const [editorTab, setEditorTab] = useState<'write' | 'preview'>('write');
  const [publishedSuccess, setPublishedSuccess] = useState(false);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setNewImage(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  // Sync theme changes to data attribute on local template wrapper
  const toggleTheme = () => {
    setBlogTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Persist posts
  useEffect(() => {
    localStorage.setItem('tve_blog_posts', JSON.stringify(posts));
  }, [posts]);

  // Handle viewing a post
  const handleReadPost = (post: Post) => {
    setSelectedPost(post);
    setView('read');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Handle Keyword badge clicks
  const handleKeywordClick = (e: React.MouseEvent, keyword: string) => {
    e.stopPropagation();
    setSelectedKeyword(keyword === selectedKeyword ? null : keyword);
    setView('feed');
  };

  // Submit / Publish New Post
  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle || !newSubtitle || !newAuthor || !newContent) {
      return;
    }

    const keywordArray = newKeywords
      .split(',')
      .map(k => k.trim())
      .filter(k => k.length > 0);

    // Calculate reading time roughly: ~200 words per minute
    const wordCount = newContent.split(/\s+/).filter(w => w.length > 0).length;
    const calcReadTime = Math.max(1, Math.round(wordCount / 200));

    const newPost: Post = {
      id: `post-${Date.now()}`,
      title: newTitle,
      subtitle: newSubtitle,
      author: newAuthor,
      date: new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      }),
      readTime: `${calcReadTime} min read`,
      keywords: keywordArray.length > 0 ? keywordArray : ['General'],
      content: newContent,
      image: newImage || undefined
    };

    setPosts([newPost, ...posts]);
    setPublishedSuccess(true);

    // Clear forms
    setNewTitle('');
    setNewSubtitle('');
    setNewAuthor('');
    setNewKeywords('');
    setNewContent('');
    setNewImage('');

    setTimeout(() => {
      setPublishedSuccess(false);
      setView('feed');
    }, 1500);
  };

  // Custom regex markdown parser function
  const parseMarkdownToHtml = (md: string): string => {
    if (!md) return '';

    // 1. Escape HTML entities first to avoid security injection
    let html = md
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');

    // 2. Fenced code blocks: ```lang\ncode\n```
    html = html.replace(/```(?:[a-zA-Z0-9]+)?\n([\s\S]*?)\n```/g, (_, code) => {
      return `<pre class="editor-code-block"><code>${code}</code></pre>`;
    });

    // 3. Inline code: `code`
    html = html.replace(/`([^`\n]+)`/g, '<code>$1</code>');

    // 4. Headers: #, ##, ###
    html = html.replace(/^### (.*?)$/gm, '<h3>$1</h3>');
    html = html.replace(/^## (.*?)$/gm, '<h2>$1</h2>');
    html = html.replace(/^# (.*?)$/gm, '<h1>$1</h1>');

    // 5. Blockquotes: > quote
    html = html.replace(/^> (.*?)$/gm, '<blockquote>$1</blockquote>');

    // 6. Horizontal lines: ---
    html = html.replace(/^---$/gm, '<hr />');

    // 7. Bullet lists: - item or * item
    html = html.replace(/^\s*[-*]\s+(.*?)$/gm, '<li>$1</li>');
    html = html.replace(/(<li>[\s\S]*?<\/li>)/g, '<ul>$1</ul>');
    html = html.replace(/<\/ul>\s*<ul>/g, ''); // Flatten consecutive groups

    // 8. Numbered lists: 1. item
    html = html.replace(/^\s*\d+\.\s+(.*?)$/gm, '<li-num>$1</li-num>');
    html = html.replace(/(<li-num>[\s\S]*?<\/li-num>)/g, '<ol>$1</ol>');
    html = html.replace(/<\/ol>\s*<ol>/g, '');
    html = html.replace(/<li-num>/g, '<li>').replace(/<\/li-num>/g, '</li>');

    // 9. Bold: **text** or __text__
    html = html.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    html = html.replace(/__([^_]+)__/g, '<strong>$1</strong>');

    // 10. Italic: *text* or _text_
    html = html.replace(/\*([^*]+)\*/g, '<em>$1</em>');
    html = html.replace(/_([^_]+)_/g, '<em>$1</em>');

    // 10.5. Markdown Images: ![alt](url)
    html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, (_, alt, url) => {
      return `<div class="blog-image-block"><img src="${url}" alt="${alt}" class="blog-in-article-image"/>${alt ? `<span class="blog-image-caption">${alt}</span>` : ''}</div>`;
    });

    // 11. Links: [text](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>');

    // 12. Paragraph separation
    const blocks = html.split(/\n{2,}/);
    html = blocks.map(block => {
      const trimmed = block.trim();
      if (!trimmed) return '';
      // Check if it's already a structural tag block
      if (/^(<h1>|<h2>|<h3>|<pre>|<blockquote>|<ul>|<ol>|<hr|<div)/.test(trimmed)) {
        return trimmed;
      }
      return `<p>${trimmed}</p>`;
    }).filter(Boolean).join('\n');

    return html;
  };

  // Filter posts based on keyword and search queries
  const filteredPosts = posts.filter(post => {
    const matchesKeyword = selectedKeyword
      ? post.keywords.some(k => k.toLowerCase() === selectedKeyword.toLowerCase())
      : true;

    const searchLower = searchQuery.toLowerCase();
    const matchesSearch = searchLower
      ? post.title.toLowerCase().includes(searchLower) ||
      post.subtitle.toLowerCase().includes(searchLower) ||
      post.author.toLowerCase().includes(searchLower) ||
      post.content.toLowerCase().includes(searchLower)
      : true;

    return matchesKeyword && matchesSearch;
  });

  return (
    <div
      className="blog-template-wrapper"
      data-theme={blogTheme}
      style={{
        minHeight: '100vh',
        width: '100vw',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        position: 'relative',
        transition: 'background-color 0.4s ease, color 0.4s ease',
        boxSizing: 'border-box'
      }}
    >
      {/* SCOPED CUSTOM CSS BLOCK */}
      <style>{`
        .blog-template-wrapper {
          --blog-bg: #fdfbf7;
          --blog-card-bg: #ffffff;
          --blog-text: #1d1c1a;
          --blog-muted: #4e4b42; /* Much higher contrast for reader elements */
          --blog-border: #d2cec4; /* Slightly stronger, cleaner borders */
          --blog-accent: #b25838; /* Editorial brick red */
          --blog-accent-hover: #c46848;
          --blog-badge-bg: #edeae1; /* Richer warm parchment badge background */
          --blog-code-bg: #f4f1ea;
          --blog-focus-shadow: rgba(178, 88, 56, 0.15);
        }

        .blog-template-wrapper[data-theme="dark"] {
          --blog-bg: #0e0e0d;
          --blog-card-bg: #141413;
          --blog-text: #e6e3da;
          --blog-muted: #a5a39a; /* Higher contrast dark theme text */
          --blog-border: #3a3936; /* Visible borders */
          --blog-accent: #df7356; /* Soft Terracotta */
          --blog-accent-hover: #e8866d;
          --blog-badge-bg: #242321;
          --blog-code-bg: #1b1b1a;
          --blog-focus-shadow: rgba(223, 115, 86, 0.15);
        }

        .blog-template-wrapper {
          background-color: var(--blog-bg);
          color: var(--blog-text);
          font-family: 'Plus Jakarta Sans', system-ui, -apple-system, sans-serif;
          line-height: 1.62;
        }

        /* Top control bar */
        .blog-control-bar {
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          height: 44px;
          background-color: var(--blog-card-bg);
          border-bottom: 1px solid var(--blog-border);
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0 24px;
          z-index: 1000;
          font-size: 11px;
          font-weight: 700;
          letter-spacing: 1.5px;
          box-shadow: 0 1px 3px rgba(0, 0, 0, 0.02);
        }

        /* Serif elements */
        .blog-serif {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        /* Main Container layout */
        .blog-main-container {
          width: 100%;
          max-width: 820px;
          margin-top: 100px;
          padding: 0 24px 80px 24px;
          box-sizing: border-box;
          display: flex;
          flex-direction: column;
        }

        .blog-header {
          text-align: center;
          margin-bottom: 48px;
          border-bottom: 1px solid var(--blog-border);
          padding-bottom: 40px;
        }

        .blog-title-link {
          font-size: 3rem;
          font-weight: 400;
          color: var(--blog-text);
          text-decoration: none;
          letter-spacing: -0.02em;
          transition: color 0.3s;
        }

        .blog-title-link:hover {
          color: var(--blog-accent);
        }

        .blog-tagline {
          font-size: 14px;
          color: var(--blog-muted);
          margin-top: 8px;
          font-family: var(--font-body);
          letter-spacing: 0.5px;
        }

        /* Subtle borders to delineate articles from each other */
        .blog-post-card {
          border-bottom: 1.5px solid var(--blog-border); /* Slightly stronger border separator */
          padding: 48px 0;
          display: flex;
          flex-direction: column;
          gap: 16px;
          transition: transform 0.3s ease;
        }

        .blog-post-card:last-of-type {
          border-bottom: none;
        }

        .blog-post-card-body {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 32px;
        }
        
        .blog-post-card-text {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 12px;
        }
        
        .blog-post-card-image-wrapper {
          width: 180px;
          aspect-ratio: 16/10;
          border-radius: 6px;
          overflow: hidden;
          border: 1px solid var(--blog-border);
          cursor: pointer;
          flex-shrink: 0;
          transition: border-color 0.3s;
        }
        
        .blog-post-card-image-wrapper:hover {
          border-color: var(--blog-accent);
        }
        
        .blog-post-card-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .blog-post-card-image-wrapper:hover .blog-post-card-image {
          transform: scale(1.04);
        }

        .blog-article-cover-wrapper {
          width: 100%;
          max-height: 400px;
          aspect-ratio: 16/9;
          border-radius: 8px;
          overflow: hidden;
          border: 1px solid var(--blog-border);
          margin-bottom: 40px;
        }
        
        .blog-article-cover-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        .blog-image-block {
          margin: 40px 0;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
        }

        .blog-in-article-image {
          width: 100%;
          max-height: 480px;
          object-fit: cover;
          border-radius: 6px;
          border: 1px solid var(--blog-border);
        }

        .blog-image-caption {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          color: var(--blog-muted);
          font-style: italic;
          text-align: center;
        }

        @media (max-width: 640px) {
          .blog-post-card-body {
            flex-direction: column-reverse;
            gap: 20px;
          }
          .blog-post-card-image-wrapper {
            width: 100%;
            aspect-ratio: 16/9;
          }
        }

        .blog-post-title {
          font-size: 2.3rem; /* Slightly larger heading */
          font-weight: 500;  /* Higher font weight for better definition */
          line-height: 1.15;
          margin: 0;
          color: var(--blog-text);
          cursor: pointer;
          transition: color 0.3s;
        }

        .blog-post-title:hover {
          color: var(--blog-accent);
        }

        .blog-post-subtitle {
          font-size: 1.18rem;
          color: var(--blog-muted);
          line-height: 1.5;
          margin: 0;
          font-weight: 400; /* Bolder weight for improved readability */
        }

        .blog-meta {
          display: flex;
          flex-wrap: wrap;
          align-items: center;
          gap: 16px;
          font-size: 13px; /* Slightly larger meta size */
          color: var(--blog-muted);
          font-family: 'Plus Jakarta Sans', sans-serif;
          margin-top: 4px;
        }

        .blog-meta-item {
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .blog-keywords-container {
          display: flex;
          flex-wrap: wrap;
          gap: 8px;
          margin-top: 8px;
        }

        .blog-keyword-badge {
          background-color: var(--blog-badge-bg);
          color: var(--blog-muted);
          font-size: 11px;
          padding: 4px 12px;
          border-radius: 12px;
          cursor: pointer;
          transition: all 0.2s ease;
          border: 1px solid var(--blog-border); /* Visible outlines */
        }

        .blog-keyword-badge:hover, .blog-keyword-badge.active {
          background-color: var(--blog-accent);
          color: #ffffff;
        }

        /* Full Reader Article View styling */
        .blog-read-view {
          display: flex;
          flex-direction: column;
          animation: fadeIn 0.4s ease-out;
        }

        .blog-read-back-btn {
          align-self: flex-start;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--blog-muted);
          background: none;
          border: none;
          padding: 8px 0;
          cursor: pointer;
          margin-bottom: 24px;
          transition: color 0.2s;
        }

        .blog-read-back-btn:hover {
          color: var(--blog-accent);
        }

        .blog-article-header {
          border-bottom: 1px solid var(--blog-border);
          padding-bottom: 32px;
          margin-bottom: 40px;
          display: flex;
          flex-direction: column;
          gap: 16px;
        }

        .blog-article-title {
          font-size: 3.4rem; /* Larger title */
          font-weight: 500;  /* Better weight */
          line-height: 1.1;
          margin: 0;
          color: var(--blog-text);
          letter-spacing: -0.02em;
        }

        .blog-article-subtitle {
          font-size: 1.4rem;
          line-height: 1.5;
          color: var(--blog-muted);
          font-weight: 400; /* Raised from 300 */
          margin: 0;
        }

        /* Editorial Rich Content Rendering */
        .blog-article-content {
          font-size: 1.32rem; /* Substantially raised for readability */
          line-height: 1.85; /* Increased spacing */
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 400;   /* Grounded serif weight */
          color: var(--blog-text);
        }

        .blog-article-content p {
          margin-bottom: 28px;
        }

        /* Editorial drop-cap on first letter of first paragraph */
        .blog-article-content > p:first-of-type::first-letter {
          font-size: 5.2rem;
          float: left;
          line-height: 0.82;
          margin-top: 0.12em;
          margin-right: 0.12em;
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 400; /* Slightly heavier for clean rendering */
          color: var(--blog-accent);
        }

        .blog-article-content h1, 
        .blog-article-content h2, 
        .blog-article-content h3 {
          font-family: 'Cormorant Garamond', Georgia, serif;
          font-weight: 400;
          color: var(--blog-text);
          margin-top: 48px;
          margin-bottom: 20px;
          line-height: 1.2;
        }

        .blog-article-content h1 { font-size: 2.2rem; }
        .blog-article-content h2 { font-size: 1.85rem; border-bottom: 1px solid var(--blog-border); padding-bottom: 8px; }
        .blog-article-content h3 { font-size: 1.5rem; }

        .blog-article-content blockquote {
          font-style: italic;
          font-size: 1.45rem;
          border-left: 3px solid var(--blog-accent);
          padding-left: 24px;
          margin: 40px 0;
          color: var(--blog-muted);
          line-height: 1.6;
        }

        .blog-article-content code {
          font-family: 'Fira Code', monospace;
          font-size: 14px;
          background-color: var(--blog-code-bg);
          padding: 2px 6px;
          border-radius: 4px;
        }

        .blog-article-content pre.editor-code-block {
          background-color: var(--blog-code-bg);
          padding: 24px;
          border-radius: 6px;
          overflow-x: auto;
          margin: 32px 0;
          border: 1px solid var(--blog-border);
        }

        .blog-article-content pre.editor-code-block code {
          padding: 0;
          font-size: 13px;
          background: none;
          border-radius: 0;
          display: block;
          line-height: 1.6;
          color: var(--blog-text);
        }

        .blog-article-content ul, 
        .blog-article-content ol {
          margin-bottom: 32px;
          padding-left: 24px;
        }

        .blog-article-content li {
          margin-bottom: 12px;
        }

        .blog-article-content hr {
          border: none;
          border-top: 1px solid var(--blog-border);
          margin: 48px 0;
        }

        .blog-article-content a {
          color: var(--blog-accent);
          text-decoration: underline;
          text-underline-offset: 4px;
          transition: color 0.2s;
        }

        .blog-article-content a:hover {
          color: var(--blog-accent-hover);
        }

        /* Search input bar */
        .blog-search-bar {
          display: flex;
          align-items: center;
          gap: 12px;
          background-color: var(--blog-card-bg);
          border: 1.5px solid var(--blog-border); /* Visible borders */
          border-radius: 20px;
          padding: 8px 16px;
          margin-bottom: 24px;
        }

        .blog-search-input {
          background: none;
          border: none;
          outline: none;
          color: var(--blog-text);
          font-family: inherit;
          font-size: 14px;
          width: 100%;
        }

        /* Editor Layout */
        .blog-editor-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 40px;
          width: 100%;
          min-height: 500px;
        }

        .blog-editor-form {
          display: flex;
          flex-direction: column;
          gap: 20px;
        }

        .blog-input-group {
          display: flex;
          flex-direction: column;
          gap: 6px;
        }

        .blog-input-label {
          font-size: 11px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--blog-muted);
        }

        .blog-text-input {
          background-color: var(--blog-card-bg);
          border: 1px solid var(--blog-border);
          color: var(--blog-text);
          padding: 10px 14px;
          border-radius: 6px;
          font-family: inherit;
          font-size: 14px;
          outline: none;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .blog-text-input:focus {
          border-color: var(--blog-accent);
          box-shadow: 0 0 0 3px var(--blog-focus-shadow);
        }

        .blog-textarea-input {
          background-color: var(--blog-card-bg);
          border: 1px solid var(--blog-border);
          color: var(--blog-text);
          padding: 14px;
          border-radius: 6px;
          font-family: 'Fira Code', monospace;
          font-size: 13px;
          outline: none;
          min-height: 380px;
          resize: vertical;
          line-height: 1.6;
          transition: border-color 0.2s, box-shadow 0.2s;
        }

        .blog-textarea-input:focus {
          border-color: var(--blog-accent);
          box-shadow: 0 0 0 3px var(--blog-focus-shadow);
        }

        /* Editor Action row */
        .blog-editor-actions {
          display: flex;
          justify-content: flex-end;
          gap: 16px;
          margin-top: 12px;
        }

        .blog-btn {
          font-family: 'Plus Jakarta Sans', sans-serif;
          font-size: 12px;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          padding: 12px 28px;
          border-radius: 6px;
          cursor: pointer;
          transition: all 0.2s;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }

        .blog-btn.primary {
          background-color: var(--blog-accent);
          color: #ffffff;
          border: 1px solid var(--blog-accent);
        }

        .blog-btn.primary:hover:not(:disabled) {
          background-color: var(--blog-accent-hover);
          border-color: var(--blog-accent-hover);
          transform: translateY(-1px);
        }

        .blog-btn.primary:disabled {
          opacity: 0.5;
          cursor: not-allowed;
        }

        .blog-btn.secondary {
          background-color: transparent;
          color: var(--blog-text);
          border: 1px solid var(--blog-border);
        }

        .blog-btn.secondary:hover {
          border-color: var(--blog-text);
        }

        /* Preview pane in Editor */
        .blog-editor-preview {
          border: 1px solid var(--blog-border);
          background-color: var(--blog-card-bg);
          border-radius: 8px;
          padding: 32px;
          overflow-y: auto;
          max-height: 640px;
        }

        /* Tab toggler for mobile editor screen */
        .blog-tab-switcher {
          display: none;
          border-bottom: 1px solid var(--blog-border);
          margin-bottom: 24px;
        }

        .blog-tab-btn {
          flex: 1;
          text-align: center;
          padding: 12px;
          background: none;
          border: none;
          color: var(--blog-muted);
          font-weight: 600;
          font-size: 12px;
          text-transform: uppercase;
          letter-spacing: 1px;
          border-bottom: 2px solid transparent;
          cursor: pointer;
        }

        .blog-tab-btn.active {
          color: var(--blog-accent);
          border-bottom-color: var(--blog-accent);
        }

        /* Feed header utility row */
        .blog-feed-header-row {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 24px;
          border-bottom: 1px solid var(--blog-border);
          padding-bottom: 16px;
        }

        .blog-feed-subtitle {
          font-size: 12px;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 1px;
          color: var(--blog-muted);
          display: flex;
          align-items: center;
          gap: 6px;
        }

        .blog-write-trigger {
          font-size: 12px;
          font-weight: 600;
          color: var(--blog-accent);
          background: none;
          border: none;
          display: flex;
          align-items: center;
          gap: 6px;
          cursor: pointer;
          padding: 6px 12px;
          border-radius: 16px;
          background-color: var(--blog-badge-bg);
          transition: all 0.2s;
        }

        .blog-write-trigger:hover {
          background-color: var(--blog-accent);
          color: #ffffff;
        }

        /* Filter header alert */
        .blog-filter-indicator {
          display: flex;
          align-items: center;
          justify-content: space-between;
          background-color: var(--blog-badge-bg);
          padding: 8px 16px;
          border-radius: 8px;
          font-size: 12px;
          color: var(--blog-muted);
          margin-bottom: 24px;
        }

        .blog-clear-filter {
          background: none;
          border: none;
          color: var(--blog-accent);
          cursor: pointer;
          font-weight: 600;
          display: flex;
          align-items: center;
          gap: 4px;
        }

        /* Animations */
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }

        /* Responsiveness */
        @media (max-width: 900px) {
          .blog-editor-grid {
            grid-template-columns: 1fr;
            gap: 24px;
          }
          .blog-tab-switcher {
            display: flex;
          }
          .blog-editor-pane {
            display: ${editorTab === 'write' ? 'block' : 'none'};
          }
          .blog-editor-preview {
            display: ${editorTab === 'preview' ? 'block' : 'none'};
            max-height: 500px;
          }
        }

        @media (max-width: 640px) {
          .blog-main-container {
            margin-top: 80px;
            padding-bottom: 40px;
          }
          .blog-title-link {
            font-size: 2.2rem;
          }
          .blog-post-title {
            font-size: 1.7rem;
          }
          .blog-article-title {
            font-size: 2.3rem;
          }
          .blog-article-subtitle {
            font-size: 1.15rem;
          }
          .blog-article-content {
            font-size: 1.12rem;
          }
        }
      `}</style>

      {/* FLOATING TOP DEMO CONTROL BAR */}
      <div className="blog-control-bar">
        <span className="blog-serif" style={{ fontSize: '12px', letterSpacing: '2px', fontWeight: '400' }}>
          DESIGN PREVIEW • CHRONICLE READER TEMPLATE
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <button
            onClick={toggleTheme}
            style={{
              background: 'none',
              border: 'none',
              cursor: 'pointer',
              color: 'var(--blog-text)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '6px',
              borderRadius: '50%',
              backgroundColor: 'var(--blog-badge-bg)',
              transition: 'opacity 0.2s'
            }}
            title={`Switch to ${blogTheme === 'light' ? 'Dark' : 'Light'} Mode`}
          >
            {blogTheme === 'light' ? <Moon size={13} /> : <Sun size={13} />}
          </button>
          <button
            onClick={onBack}
            style={{
              background: 'var(--blog-text)',
              color: 'var(--blog-bg)',
              border: 'none',
              padding: '6px 14px',
              cursor: 'pointer',
              fontSize: '10px',
              fontWeight: '700',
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
            <span>PORTFOLIO</span>
          </button>
        </div>
      </div>

      {/* MAIN CONTAINER */}
      <main className="blog-main-container">
        {/* BLOG BRAND HEADER */}
        <header className="blog-header">
          <a
            href="#/blog"
            className="blog-serif blog-title-link"
            onClick={(e) => {
              e.preventDefault();
              setSelectedKeyword(null);
              setSearchQuery('');
              setView('feed');
            }}
          >
            Chronicle
          </a>
          <p className="blog-tagline">
            An open journal exploring typography, digital sanctuaries, and minimalist interfaces.
          </p>
        </header>

        {/* VIEW RENDER SYSTEM */}

        {/* FEED VIEW */}
        {view === 'feed' && (
          <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
            {/* Feed controls header */}
            <div className="blog-feed-header-row">
              <span className="blog-feed-subtitle">
                <BookOpen size={13} style={{ color: 'var(--blog-accent)' }} />
                <span>Essays &amp; Musings</span>
              </span>
              <button
                className="blog-write-trigger"
                onClick={() => setView('new-post')}
              >
                <Edit3 size={12} />
                <span>New Post</span>
              </button>
            </div>

            {/* Search Input */}
            <div className="blog-search-bar">
              <Search size={16} style={{ color: 'var(--blog-muted)' }} />
              <input
                type="text"
                placeholder="Search essays by keyword, title, or content..."
                className="blog-search-input"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blog-muted)' }}
                >
                  <X size={14} />
                </button>
              )}
            </div>

            {/* Active filters display */}
            {(selectedKeyword || searchQuery) && (
              <div className="blog-filter-indicator">
                <span>
                  Showing posts {selectedKeyword ? `tagged with "${selectedKeyword}"` : ''}
                  {searchQuery ? ` matching "${searchQuery}"` : ''}
                  {` (${filteredPosts.length} found)`}
                </span>
                <button
                  className="blog-clear-filter"
                  onClick={() => {
                    setSelectedKeyword(null);
                    setSearchQuery('');
                  }}
                >
                  Clear filter <X size={10} />
                </button>
              </div>
            )}

            {/* Posts Cards list */}
            {filteredPosts.length > 0 ? (
              filteredPosts.map((post) => (
                <article key={post.id} className="blog-post-card">
                  <div className="blog-post-card-body">
                    <div className="blog-post-card-text">
                      <h3
                        className="blog-serif blog-post-title"
                        onClick={() => handleReadPost(post)}
                      >
                        {post.title}
                      </h3>
                      <p className="blog-post-subtitle">
                        {post.subtitle}
                      </p>

                      <div className="blog-meta">
                        <span className="blog-meta-item">
                          <User size={12} />
                          <span>{post.author}</span>
                        </span>
                        <span>•</span>
                        <span className="blog-meta-item">
                          <Calendar size={12} />
                          <span>{post.date}</span>
                        </span>
                        <span>•</span>
                        <span className="blog-meta-item">
                          <Clock size={12} />
                          <span>{post.readTime}</span>
                        </span>
                      </div>
                    </div>

                    {post.image && (
                      <div className="blog-post-card-image-wrapper" onClick={() => handleReadPost(post)}>
                        <img src={post.image} alt={post.title} className="blog-post-card-image" />
                      </div>
                    )}
                  </div>

                  <div className="blog-keywords-container">
                    {post.keywords.map((kw) => (
                      <span
                        key={kw}
                        className={`blog-keyword-badge ${selectedKeyword === kw ? 'active' : ''}`}
                        onClick={(e) => handleKeywordClick(e, kw)}
                      >
                        #{kw}
                      </span>
                    ))}
                  </div>
                </article>
              ))
            ) : (
              <div style={{ textAlign: 'center', padding: '64px 0', border: '1px dashed var(--blog-border)', borderRadius: '8px' }}>
                <p className="blog-serif" style={{ fontSize: '20px', color: 'var(--blog-muted)' }}>No articles found matching your criteria.</p>
                <button
                  className="blog-btn secondary"
                  style={{ marginTop: '16px' }}
                  onClick={() => {
                    setSelectedKeyword(null);
                    setSearchQuery('');
                  }}
                >
                  Show All Essays
                </button>
              </div>
            )}
          </div>
        )}

        {/* READ POST VIEW */}
        {view === 'read' && selectedPost && (
          <div className="blog-read-view">
            <button
              className="blog-read-back-btn"
              onClick={() => setView('feed')}
            >
              <ArrowLeft size={12} />
              <span>Back to essays</span>
            </button>

            <article>
              <header className="blog-article-header">
                <h1 className="blog-serif blog-article-title">
                  {selectedPost.title}
                </h1>
                <p className="blog-article-subtitle">
                  {selectedPost.subtitle}
                </p>

                <div className="blog-meta">
                  <span className="blog-meta-item">
                    <User size={12} style={{ color: 'var(--blog-accent)' }} />
                    <span style={{ fontWeight: 600, color: 'var(--blog-text)' }}>{selectedPost.author}</span>
                  </span>
                  <span>•</span>
                  <span className="blog-meta-item">
                    <Calendar size={12} />
                    <span>{selectedPost.date}</span>
                  </span>
                  <span>•</span>
                  <span className="blog-meta-item">
                    <Clock size={12} />
                    <span>{selectedPost.readTime}</span>
                  </span>
                </div>

                <div className="blog-keywords-container">
                  {selectedPost.keywords.map((kw) => (
                    <span
                      key={kw}
                      className={`blog-keyword-badge ${selectedKeyword === kw ? 'active' : ''}`}
                      onClick={(e) => handleKeywordClick(e, kw)}
                    >
                      #{kw}
                    </span>
                  ))}
                </div>
              </header>

              {selectedPost.image && (
                <div className="blog-article-cover-wrapper">
                  <img
                    src={selectedPost.image}
                    alt={`Cover for ${selectedPost.title}`}
                    className="blog-article-cover-image"
                  />
                </div>
              )}

              {/* RENDER CONTENT */}
              <div
                className="blog-article-content"
                dangerouslySetInnerHTML={{ __html: parseMarkdownToHtml(selectedPost.content) }}
              />
            </article>

            {/* Subtle Footer divider */}
            <div
              style={{
                marginTop: '64px',
                paddingTop: '32px',
                borderTop: '1px solid var(--blog-border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}
            >
              <button
                className="blog-btn secondary"
                onClick={() => setView('feed')}
              >
                Return to Feed
              </button>
              <span className="blog-serif" style={{ fontStyle: 'italic', color: 'var(--blog-muted)', fontSize: '15px' }}>
                Chronicle Editorial Board
              </span>
            </div>
          </div>
        )}

        {/* NEW POST / WRITING WINDOW */}
        {view === 'new-post' && (
          <div style={{ animation: 'fadeIn 0.3s ease-out' }}>
            <button
              className="blog-read-back-btn"
              onClick={() => setView('feed')}
            >
              <ArrowLeft size={12} />
              <span>Back to essays</span>
            </button>

            <div style={{ marginBottom: '32px' }}>
              <h2 className="blog-serif" style={{ fontSize: '2.5rem', fontWeight: '400', margin: 0 }}>
                Write an Essay
              </h2>
              <p style={{ color: 'var(--blog-muted)', fontSize: '14px', marginTop: '6px' }}>
                Draft your article in Markdown. Standard headers, code blocks, links, lists, and typography styles will render immediately in the editorial pane.
              </p>
            </div>

            {/* Published Success Alert */}
            {publishedSuccess && (
              <div
                style={{
                  backgroundColor: 'var(--blog-badge-bg)',
                  border: '1px solid var(--blog-accent)',
                  color: 'var(--blog-text)',
                  padding: '16px',
                  borderRadius: '6px',
                  marginBottom: '24px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '12px',
                  animation: 'fadeIn 0.2s ease-out'
                }}
              >
                <Check size={18} style={{ color: 'var(--blog-accent)' }} />
                <span className="blog-serif" style={{ fontSize: '18px' }}>Your essay has been published to the feed. Redirecting...</span>
              </div>
            )}

            {/* Tab switcher for smaller screens */}
            <div className="blog-tab-switcher">
              <button
                className={`blog-tab-btn ${editorTab === 'write' ? 'active' : ''}`}
                onClick={() => setEditorTab('write')}
              >
                <Edit3 size={11} style={{ marginRight: '6px', display: 'inline', verticalAlign: 'middle' }} />
                Write
              </button>
              <button
                className={`blog-tab-btn ${editorTab === 'preview' ? 'active' : ''}`}
                onClick={() => setEditorTab('preview')}
              >
                <Eye size={11} style={{ marginRight: '6px', display: 'inline', verticalAlign: 'middle' }} />
                Preview
              </button>
            </div>

            {/* Split Screen Writing Grid */}
            <form onSubmit={handlePublish}>
              <div className="blog-editor-grid">

                {/* WRITE PANE */}
                <div className="blog-editor-pane">
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                    <div className="blog-input-group">
                      <label className="blog-input-label">Title</label>
                      <input
                        type="text"
                        required
                        className="blog-text-input"
                        placeholder="The Call of the Wild..."
                        value={newTitle}
                        onChange={(e) => setNewTitle(e.target.value)}
                      />
                    </div>

                    <div className="blog-input-group">
                      <label className="blog-input-label">Subtitle</label>
                      <input
                        type="text"
                        required
                        className="blog-text-input"
                        placeholder="A brief reflection on sensory design..."
                        value={newSubtitle}
                        onChange={(e) => setNewSubtitle(e.target.value)}
                      />
                    </div>

                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                      <div className="blog-input-group">
                        <label className="blog-input-label">Author</label>
                        <input
                          type="text"
                          required
                          className="blog-text-input"
                          placeholder="Your Name"
                          value={newAuthor}
                          onChange={(e) => setNewAuthor(e.target.value)}
                        />
                      </div>

                      <div className="blog-input-group">
                        <label className="blog-input-label">Keywords (comma-separated)</label>
                        <input
                          type="text"
                          className="blog-text-input"
                          placeholder="Design, Tech, Type"
                          value={newKeywords}
                          onChange={(e) => setNewKeywords(e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="blog-input-group">
                      <label className="blog-input-label">Cover Image (Upload file or paste URL)</label>
                      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                        <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                          <input
                            type="file"
                            id="blog-image-upload"
                            accept="image/*"
                            onChange={handleImageUpload}
                            style={{ display: 'none' }}
                          />
                          <label
                            htmlFor="blog-image-upload"
                            className="blog-btn secondary"
                            style={{ padding: '8px 16px', fontSize: '11px', margin: 0 }}
                          >
                            Choose Image File
                          </label>
                          <span style={{ fontSize: '12px', color: 'var(--blog-muted)' }}>
                            {newImage ? 'Image uploaded!' : 'No file chosen'}
                          </span>
                        </div>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                          <span style={{ fontSize: '11px', color: 'var(--blog-muted)' }}>OR</span>
                          <input
                            type="text"
                            className="blog-text-input"
                            style={{ flex: 1, padding: '8px 12px', fontSize: '12px' }}
                            placeholder="Paste cover image URL..."
                            value={newImage.startsWith('data:') ? '' : newImage}
                            onChange={(e) => setNewImage(e.target.value)}
                          />
                        </div>

                        {newImage && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '4px', backgroundColor: 'var(--blog-badge-bg)', padding: '8px 12px', borderRadius: '6px' }}>
                            <img
                              src={newImage}
                              alt="Upload Preview"
                              style={{ width: '48px', height: '32px', objectFit: 'cover', borderRadius: '4px', border: '1px solid var(--blog-border)' }}
                            />
                            <span style={{ fontSize: '12px', color: 'var(--blog-muted)', flex: 1, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                              Preview loaded
                            </span>
                            <button
                              type="button"
                              style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--blog-accent)', fontSize: '11px', fontWeight: 600 }}
                              onClick={() => setNewImage('')}
                            >
                              Remove
                            </button>
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="blog-input-group">
                      <label className="blog-input-label">Content (Markdown supported)</label>
                      <textarea
                        required
                        className="blog-textarea-input"
                        placeholder="# Heading 1&#10;Write your thoughts here. You can use **bold** text, *italic* text, and code blocks:&#10;&#10;\`\`\`js&#10;console.log('hello');&#10;\`\`\`&#10;&#10;Use > for blockquotes."
                        value={newContent}
                        onChange={(e) => setNewContent(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                {/* PREVIEW PANE */}
                <div className="blog-editor-preview">
                  <span className="blog-input-label" style={{ display: 'block', marginBottom: '16px', borderBottom: '1px solid var(--blog-border)', paddingBottom: '8px' }}>
                    <Eye size={12} style={{ display: 'inline', verticalAlign: 'middle', marginRight: '6px' }} />
                    Live Editorial Preview
                  </span>

                  {newTitle || newSubtitle || newAuthor || newContent ? (
                    <article>
                      <header className="blog-article-header" style={{ marginBottom: '24px', paddingBottom: '20px' }}>
                        <h1 className="blog-serif blog-article-title" style={{ fontSize: '2.5rem' }}>
                          {newTitle || 'Untitled Draft'}
                        </h1>
                        {newSubtitle && (
                          <p className="blog-article-subtitle" style={{ fontSize: '1.15rem' }}>
                            {newSubtitle}
                          </p>
                        )}
                        <div className="blog-meta" style={{ fontSize: '11px' }}>
                          <span className="blog-meta-item">
                            <User size={10} />
                            <span>{newAuthor || 'Unknown Author'}</span>
                          </span>
                          <span>•</span>
                          <span className="blog-meta-item">
                            <Calendar size={10} />
                            <span>{new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                          </span>
                        </div>
                      </header>

                      {newImage && (
                        <div className="blog-article-cover-wrapper" style={{ maxHeight: '240px', marginBottom: '24px', marginTop: '16px' }}>
                          <img
                            src={newImage}
                            alt="Cover Draft"
                            className="blog-article-cover-image"
                          />
                        </div>
                      )}

                      {/* Content Preview */}
                      <div
                        className="blog-article-content"
                        style={{ fontSize: '1.12rem' }}
                        dangerouslySetInnerHTML={{ __html: parseMarkdownToHtml(newContent) }}
                      />
                    </article>
                  ) : (
                    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '80%', color: 'var(--blog-muted)', textAlign: 'center' }}>
                      <Sparkles size={24} style={{ marginBottom: '12px', opacity: 0.5 }} />
                      <p className="blog-serif" style={{ fontSize: '16px' }}>Start typing on the left to see the editorial preview here.</p>
                    </div>
                  )}
                </div>

              </div>

              {/* ACTION ROW */}
              <div className="blog-editor-actions">
                <button
                  type="button"
                  className="blog-btn secondary"
                  onClick={() => setView('feed')}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="blog-btn primary"
                  disabled={!newTitle || !newSubtitle || !newAuthor || !newContent || publishedSuccess}
                >
                  <span>Publish Essay</span>
                  <ChevronRight size={14} />
                </button>
              </div>
            </form>
          </div>
        )}
      </main>
    </div>
  );
}
