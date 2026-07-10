import { useState, useEffect } from 'react'
import {
  Sun,
  Moon,
  Check,
  ChevronDown,
  ChevronRight,
  FileText,
  Braces,
  Files,
  Search,
  GitBranch,
  Settings,
  X,
  ArrowUpRight
} from 'lucide-react'
import './App.css'

// Typings for our interactive file viewer explorer
type CodeFile = 'README.md' | 'projects.json' | 'contact.json' | 'socials.json'

function App() {
  // Theme state: default matches VS Code dark preference
  const [theme, setTheme] = useState<'dark' | 'light'>('dark')
  
  // Toast notifications state: used for clipboard copy feedback
  const [toastVisible, setToastVisible] = useState(false)
  const [toastMessage, setToastMessage] = useState('')
  
  // Contact Form state: inputs binding
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  
  // Submission request state: triggers button text changes and response banners
  const [formState, setFormState] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')

  // VS Code Interactive workspace states
  const [activeFile, setActiveFile] = useState<CodeFile>('README.md')
  const [openTabs, setOpenTabs] = useState<CodeFile[]>([
    'README.md',
    'projects.json',
    'contact.json',
    'socials.json'
  ])
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeActivityBarIcon, setActiveActivityBarIcon] = useState<'explorer' | 'search' | 'git' | 'settings'>('explorer')

  /**
   * Submits the contact form data via AJAX to FormSubmit's serverless endpoint.
   * Prevents standard HTML post redirect to achieve an inline SPA submission flow.
   */
  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setFormState('submitting')
    try {
      const res = await fetch('https://formsubmit.co/ajax/tveinteractive@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: JSON.stringify(formData)
      })
      if (res.ok) {
        setFormState('success')
        // Flush fields upon successful receipt of user input
        setFormData({ name: '', email: '', message: '' })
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

  /**
   * Toggles system display state between Light and Dark mode.
   */
  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))
  }

  /**
   * Copies email address string to operating system clipboard with user notifications.
   */
  const copyEmailToClipboard = () => {
    const email = 'tony@tonyvevans.com'
    navigator.clipboard.writeText(email)
      .then(() => {
        setToastMessage('Email address copied to clipboard!')
        setToastVisible(true)
        setTimeout(() => {
          setToastVisible(false)
        }, 3000)
      })
      .catch(() => {
        setToastMessage('Failed to copy. Feel free to mail tony@tonyvevans.com')
        setToastVisible(true)
        setTimeout(() => {
          setToastVisible(false)
        }, 3500)
      })
  }

  // Handle open tab triggers
  const openFile = (file: CodeFile) => {
    if (!openTabs.includes(file)) {
      setOpenTabs((prev) => [...prev, file])
    }
    setActiveFile(file)
  }

  // Handle close tab triggers
  const closeFile = (file: CodeFile, e: React.MouseEvent) => {
    e.stopPropagation()
    const updatedTabs = openTabs.filter((t) => t !== file)
    setOpenTabs(updatedTabs)
    
    // Shift focus if closed tab was active
    if (activeFile === file && updatedTabs.length > 0) {
      setActiveFile(updatedTabs[updatedTabs.length - 1])
    }
  }

  // Active Explorer file list render details
  const getFileIcon = (file: CodeFile) => {
    return file.endsWith('.md') ? (
      <FileText size={16} style={{ color: '#519aba' }} />
    ) : (
      <Braces size={16} style={{ color: '#cbd5e1' }} />
    )
  }

  return (
    <div className="vscode-window">
      {/* VS Code Titlebar (Window Top Header) */}
      <header className="vscode-titlebar">
        <div className="titlebar-left">
          <div className="window-controls">
            <span className="window-control close" />
            <span className="window-control minimize" />
            <span className="window-control maximize" />
          </div>
          <span style={{ marginLeft: '0.5rem', fontWeight: 500 }}>File</span>
          <span>Edit</span>
          <span>Selection</span>
          <span>View</span>
          <span>Go</span>
        </div>
        <div className="titlebar-center">
          tony-v-evans - Visual Studio Code - {activeFile}
        </div>
        <div className="titlebar-right">
          <button 
            onClick={toggleTheme} 
            className="titlebar-btn"
            title={`Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode`}
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <Sun size={15} /> : <Moon size={15} />}
          </button>
          <span>1.91.0</span>
        </div>
      </header>

      {/* VS Code Main Workspace Container */}
      <div className="vscode-layout">
        {/* Far-Left Activitybar */}
        <aside className="vscode-activitybar" aria-label="Activity Bar">
          <div className="activitybar-icons">
            <div 
              className={`activitybar-icon ${activeActivityBarIcon === 'explorer' && sidebarOpen ? 'active' : ''}`}
              onClick={() => {
                if (activeActivityBarIcon === 'explorer') {
                  setSidebarOpen(!sidebarOpen)
                } else {
                  setActiveActivityBarIcon('explorer')
                  setSidebarOpen(true)
                }
              }}
              title="Explorer"
            >
              <Files size={24} />
            </div>
            <div 
              className={`activitybar-icon ${activeActivityBarIcon === 'search' ? 'active' : ''}`}
              onClick={() => {
                setActiveActivityBarIcon('search')
                setSidebarOpen(true)
              }}
              title="Search"
            >
              <Search size={24} />
            </div>
            <div 
              className={`activitybar-icon ${activeActivityBarIcon === 'git' ? 'active' : ''}`}
              onClick={() => {
                setActiveActivityBarIcon('git')
                setSidebarOpen(true)
              }}
              title="Source Control"
            >
              <GitBranch size={24} />
            </div>
          </div>
          <div className="activitybar-bottom">
            <div className="activitybar-icon" title="Settings">
              <Settings size={24} />
            </div>
          </div>
        </aside>

        {/* Sidebar Panel (File Tree Listing) */}
        {sidebarOpen && (
          <aside className="vscode-sidebar" aria-label="Sidebar">
            <div className="sidebar-title">Explorer</div>
            
            {activeActivityBarIcon === 'explorer' ? (
              <div className="explorer-section">
                <div className="explorer-header">
                  <ChevronDown size={14} />
                  <span>tony-v-evans</span>
                </div>
                <div className="explorer-files">
                  {(['README.md', 'projects.json', 'contact.json', 'socials.json'] as CodeFile[]).map((file) => (
                    <div 
                      key={file} 
                      className={`vscode-file-item ${activeFile === file ? 'active' : ''}`}
                      onClick={() => openFile(file)}
                    >
                      {getFileIcon(file)}
                      <span>{file}</span>
                    </div>
                  ))}
                </div>
              </div>
            ) : activeActivityBarIcon === 'search' ? (
              <div style={{ padding: '1rem', color: 'var(--vscode-text-muted)' }}>
                Search indexing offline. Feel free to navigate files using explorer.
              </div>
            ) : (
              <div style={{ padding: '1rem', color: 'var(--vscode-text-muted)' }}>
                Branch: master
                <div style={{ marginTop: '0.5rem', fontSize: '0.75rem' }}>
                  Changes: 0 staging commits pending.
                </div>
              </div>
            )}
          </aside>
        )}

        {/* Primary Editor workspace */}
        <main className="vscode-editor-area" aria-label="Editor Workspace">
          {/* Active Tab Managers */}
          <div className="vscode-tabs">
            {openTabs.map((tab) => (
              <div 
                key={tab} 
                className={`vscode-tab ${activeFile === tab ? 'active' : ''}`}
                onClick={() => setActiveFile(tab)}
              >
                {getFileIcon(tab)}
                <span>{tab}</span>
                <span 
                  className="tab-close" 
                  onClick={(e) => closeFile(tab, e)}
                  title="Close Tab"
                >
                  <X size={10} />
                </span>
              </div>
            ))}
          </div>

          {openTabs.length > 0 ? (
            <>
              {/* File breadcrumb indicator bar */}
              <div className="vscode-breadcrumbs">
                <span>tony-v-evans</span>
                <ChevronRight size={10} />
                <span>src</span>
                <ChevronRight size={10} />
                <span>{activeFile}</span>
              </div>

              {/* Dynamic preview content viewer styled to look entirely like code */}
              <div className="editor-code-pane">
                
                {activeFile === 'README.md' && (
                  <>
                    <div className="code-editor-line">
                      <span className="line-number">1</span>
                      <span className="line-content code-kw"># Tony V Evans</span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">2</span>
                      <span className="line-content code-cmt">**Full Stack Engineer &amp; Technical Designer**</span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">3</span>
                      <span className="line-content"></span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">4</span>
                      <span className="line-content">
                        I build modern websites and full-stack applications under my development
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">5</span>
                      <span className="line-content">
                        company, <a href="https://tveinteractive.com" target="_blank" rel="noopener noreferrer" className="code-link">TVE Interactive <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>. I specialize in engineering systems
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">6</span>
                      <span className="line-content">
                        using <span className="code-var">React</span>, <span className="code-var">Vite</span>, <span className="code-var">JavaScript / TypeScript</span>, <span className="code-var">Node.js</span>, and <span className="code-var">Firebase NoSQL</span>.
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">7</span>
                      <span className="line-content"></span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">8</span>
                      <span className="line-content">
                        From custom tools for content creators to automated CSV parsing pipelines
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">9</span>
                      <span className="line-content">
                        for restaurant owners and persistent stock market simulators, my focus
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">10</span>
                      <span className="line-content">
                        is on engineering refined, high-performance, and reliable digital products.
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">11</span>
                      <span className="line-content"></span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">12</span>
                      <span className="line-content code-fn">## Focus</span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">13</span>
                      <span className="line-content">- Web Development &amp; Software Design</span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">14</span>
                      <span className="line-content">- CSV Operations Automation (86csv.com)</span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">15</span>
                      <span className="line-content">- Live Gaming Simulation Architectures</span>
                    </div>
                  </>
                )}

                {activeFile === 'projects.json' && (
                  <>
                    <div className="code-editor-line"><span className="line-number">1</span><span className="line-content">[</span></div>
                    <div className="code-editor-line"><span className="line-number">2</span><span className="line-content">  {"{"}</span></div>
                    <div className="code-editor-line"><span className="line-number">3</span><span className="line-content">    <span className="code-var">"title"</span>: <span className="code-str">"BitLinky"</span>,</span></div>
                    <div className="code-editor-line"><span className="line-number">4</span><span className="line-content">    <span className="code-var">"desc"</span>: <span className="code-str">"Custom link-in-bio tool for content creators."</span>,</span></div>
                    <div className="code-editor-line"><span className="line-number">5</span><span className="line-content">    <span className="code-var">"url"</span>: <span className="code-str">"<a href="https://bitlinky.me" target="_blank" rel="noopener noreferrer" className="code-link">https://bitlinky.me <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>"</span></span></div>
                    <div className="code-editor-line"><span className="line-number">6</span><span className="line-content">  {"}"},</span></div>
                    <div className="code-editor-line"><span className="line-number">7</span><span className="line-content">  {"{"}</span></div>
                    <div className="code-editor-line"><span className="line-number">8</span><span className="line-content">    <span className="code-var">"title"</span>: <span className="code-str">"86csv"</span>,</span></div>
                    <div className="code-editor-line"><span className="line-number">9</span><span className="line-content">    <span className="code-var">"desc"</span>: <span className="code-str">"CSV parser tool for restaurant operations."</span>,</span></div>
                    <div className="code-editor-line"><span className="line-number">10</span><span className="line-content">    <span className="code-var">"url"</span>: <span className="code-str">"<a href="https://86csv.com" target="_blank" rel="noopener noreferrer" className="code-link">https://86csv.com <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>"</span></span></div>
                    <div className="code-editor-line"><span className="line-number">11</span><span className="line-content">  {"}"},</span></div>
                    <div className="code-editor-line"><span className="line-number">12</span><span className="line-content">  {"{"}</span></div>
                    <div className="code-editor-line"><span className="line-number">13</span><span className="line-content">    <span className="code-var">"title"</span>: <span className="code-str">"OutTrade Online"</span>,</span></div>
                    <div className="code-editor-line"><span className="line-number">14</span><span className="line-content">    <span className="code-var">"desc"</span>: <span className="code-str">"Persistent virtual stock market video game."</span>,</span></div>
                    <div className="code-editor-line"><span className="line-number">15</span><span className="line-content">    <span className="code-var">"url"</span>: <span className="code-str">"<a href="https://outtradeonline.com" target="_blank" rel="noopener noreferrer" className="code-link">https://outtradeonline.com <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>"</span></span></div>
                    <div className="code-editor-line"><span className="line-number">16</span><span className="line-content">  {"}"}</span></div>
                    <div className="code-editor-line"><span className="line-number">17</span><span className="line-content">]</span></div>
                  </>
                )}

                {activeFile === 'contact.json' && (
                  <form onSubmit={handleFormSubmit}>
                    <div className="code-editor-line"><span className="line-number">1</span><span className="line-content">{"{"}</span></div>
                    <div className="code-editor-line">
                      <span className="line-number">2</span>
                      <span className="line-content">
                        <span className="code-var">"action"</span>: <span className="code-str">"https://formsubmit.co/ajax/tveinteractive@gmail.com"</span>,
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">3</span>
                      <span className="line-content">
                        <span className="code-var">"payload"</span>: {"{"}
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">4</span>
                      <span className="line-content">
                        <span className="code-var">"name"</span>: <span className="code-str">"</span>
                        <input
                          type="text"
                          required
                          className="code-input"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        />
                        <span className="code-str">"</span>,
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">5</span>
                      <span className="line-content">
                        <span className="code-var">"email"</span>: <span className="code-str">"</span>
                        <input
                          type="email"
                          required
                          className="code-input"
                          placeholder="your.email@example.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        />
                        <span className="code-str">"</span>,
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">6</span>
                      <span className="line-content">
                        <span className="code-var">"message"</span>: <span className="code-str">"</span><textarea required className="code-textarea" placeholder="Write your message here..." value={formData.message} onChange={(e) => setFormData({ ...formData, message: e.target.value })} /><span className="code-str">"</span>
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">7</span>
                      <span className="line-content">
                        {"}"},
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">8</span>
                      <span className="line-content">
                        <span className="code-var">"submit"</span>: <span className="code-kw">{"("}</span>
                        <button
                          type="submit"
                          disabled={formState === 'submitting'}
                          className="titlebar-btn"
                          style={{
                            display: 'inline-flex',
                            fontFamily: 'inherit',
                            fontSize: '0.8rem',
                            fontWeight: 700,
                            padding: '1px 8px',
                            color: 'var(--accent-color)',
                            backgroundColor: 'var(--vscode-tab-inactive)',
                            border: '1px solid var(--vscode-border)',
                            borderRadius: '4px',
                            cursor: 'pointer',
                            verticalAlign: 'middle',
                            margin: '0 4px'
                          }}
                        >
                          {formState === 'submitting' ? 'Submitting...' : 'node send.js'}
                        </button>
                        <span className="code-kw">{")"}</span>
                      </span>
                    </div>
                    <div className="code-editor-line"><span className="line-number">9</span><span className="line-content">{"}"}</span></div>
                    
                    <div className="code-editor-line"><span className="line-number">10</span><span className="line-content"></span></div>
                    
                    {formState === 'success' && (
                      <div className="code-editor-line">
                        <span className="line-number">11</span>
                        <span className="line-content code-cmt">
                          // Status 200: OK. Message delivered successfully.
                        </span>
                      </div>
                    )}
                    {formState === 'error' && (
                      <div className="code-editor-line">
                        <span className="line-number">11</span>
                        <span className="line-content" style={{ color: '#ef4444' }}>
                          // Error 500: Server Error. Delivery failed. Please try again.
                        </span>
                      </div>
                    )}
                  </form>
                )}

                {activeFile === 'socials.json' && (
                  <>
                    <div className="code-editor-line"><span className="line-number">1</span><span className="line-content">{"{"}</span></div>
                    <div className="code-editor-line">
                      <span className="line-number">2</span>
                      <span className="line-content">
                        <span className="code-var">"profiles"</span>: {"{"}
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">3</span>
                      <span className="line-content">
                        <span className="code-var">"github"</span>: <span className="code-str">"<a href="https://github.com/TVE-Interactive" target="_blank" rel="noopener noreferrer" className="code-link">@TVE-Interactive <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>"</span>,
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">4</span>
                      <span className="line-content">
                        <span className="code-var">"threads"</span>: <span className="code-str">"<a href="https://threads.net/@tonyvevans" target="_blank" rel="noopener noreferrer" className="code-link">@tonyvevans <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>"</span>,
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">5</span>
                      <span className="line-content">
                        <span className="code-var">"instagram"</span>: <span className="code-str">"<a href="https://instagram.com/tonyvevans" target="_blank" rel="noopener noreferrer" className="code-link">@tonyvevans <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>"</span>,
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">6</span>
                      <span className="line-content">
                        <span className="code-var">"discord"</span>: <span className="code-str">"<a href="https://discord.gg/n8HDH5fmUJ" target="_blank" rel="noopener noreferrer" className="code-link">discord.gg/n8HDH5fmUJ <ArrowUpRight size={12} style={{ display: 'inline' }} /></a>"</span>
                      </span>
                    </div>
                    <div className="code-editor-line">
                      <span className="line-number">7</span>
                      <span className="line-content">
                        {"}"}
                      </span>
                    </div>
                    <div className="code-editor-line"><span className="line-number">8</span><span className="line-content">{"}"}</span></div>
                  </>
                )}

              </div>
            </>
          ) : (
            <div style={{ 
              flex: 1, 
              display: 'flex', 
              flexDirection: 'column',
              alignItems: 'center', 
              justifyContent: 'center', 
              color: 'var(--vscode-text-muted)',
              fontSize: '0.95rem',
              gap: '0.5rem'
            }}>
              <span>No tabs are currently open.</span>
              <span style={{ fontSize: '0.8rem' }}>Select a file in the explorer tree on the left to inspect.</span>
            </div>
          )}
        </main>
      </div>

      {/* Bottom Status Bar */}
      <footer className="vscode-statusbar" aria-label="Status Bar">
        <div className="statusbar-left">
          <div className="statusbar-item" title="Git Branch">
            <GitBranch size={12} />
            <span>master*</span>
          </div>
          <div className="statusbar-item" onClick={copyEmailToClipboard} title="Click to copy email">
            <Check size={12} />
            <span>tony@tonyvevans.com</span>
          </div>
        </div>
        <div className="statusbar-right">
          <div className="statusbar-item">
            <span>UTF-8</span>
          </div>
          <div className="statusbar-item">
            <span>TypeScript JSX</span>
          </div>
          <div className="statusbar-item">
            <span>Ln 1, Col 1</span>
          </div>
        </div>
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
