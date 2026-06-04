import { useState } from 'react'
import './App.css'
import { copy } from './data/i18n'
import { profile, capabilities, projects, journey, highlights, socials } from './data/portfolio'
import { useTheme } from './hooks/useTheme'
import { useLanguage } from './hooks/useLanguage'

// ─── Accordion Row Component ──────────────────────────────────────────────────
function SectionRow({ number, title, isOpen, onToggle, children }) {
  return (
    <div className={`index-row ${isOpen ? 'is-open' : ''}`}>
      <button className="index-trigger" onClick={onToggle} aria-expanded={isOpen}>
        <div className="index-trigger-left">
          <span className="index-number">{number}</span>
          <span className="index-title">{title}</span>
        </div>
        <span className="index-icon" aria-hidden="true">
          {isOpen ? '−' : '+'}
        </span>
      </button>
      <div className="index-content-wrapper">
        <div className="index-content-inner">
          <div className="index-content-padder">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default function App() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { language, toggle: toggleLang } = useLanguage()
  const t = copy[language]
  
  // Start with 'intro' open so it's not completely blank on load
  const [openSection, setOpenSection] = useState('intro')

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id))
  }

  return (
    <div className="layout-split">
      
      {/* ── Left Pane (Sticky Sidebar) ── */}
      <aside className="split-sidebar fixed-pane">
        <div className="sidebar-inner">
          
          <div className="sidebar-top">
            <div className="brand">Kadhafi.</div>
            <div className="controls">
              <button type="button" onClick={toggleLang}>{t.flag}</button>
              <button type="button" onClick={toggleTheme}>{theme === 'dark' ? '☾' : '☀'}</button>
            </div>
          </div>

          <div className="sidebar-identity">
            <h1>{profile.name}</h1>
            <h2>{profile.role}</h2>
            <p className="hero-tagline">{t.heroTagline}</p>
            <p className="availability" style={{marginTop: '16px', display: 'flex', alignItems: 'center', gap: '12px', fontSize: '13px', color: 'var(--text-muted)'}}>
              <span className="dot" aria-hidden="true" />
              {t.availability}
            </p>
          </div>

          <nav className="sidebar-nav">
            <ul className="nav-list">
              {[
                { id: 'intro', label: t.nav[1] },
                { id: 'journey', label: t.nav[2] },
                { id: 'projects', label: t.nav[3] },
                { id: 'highlights', label: t.highlightsTitle.replace('.', '') },
                { id: 'contact', label: t.nav[4] }
              ].map((sec) => (
                <li key={sec.id}>
                  <button 
                    type="button"
                    onClick={() => setOpenSection(sec.id)}
                    className={`nav-link ${openSection === sec.id ? 'active' : ''}`}
                  >
                    <span className="nav-indicator"></span>
                    <span className="nav-text">{sec.label}</span>
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="sidebar-bottom">
            <div className="social-links">
              {socials.map((s) => (
                <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                  <img src={s.icon} alt={s.name} width={24} height={24} />
                </a>
              ))}
            </div>
            <p className="copyright" style={{marginTop: '24px', fontSize: '13px', color: 'var(--text-muted)'}}>{t.footer}</p>
          </div>

        </div>
      </aside>

      {/* ── Right Pane (Scrolling Accordion) ── */}
      <main className="split-content scrollable-pane">
        <div className="index-list">
          
          {/* Section 01: Perkenalan */}
          <SectionRow 
            number="01" 
            title={t.nav[1]} 
            isOpen={openSection === 'intro'} 
            onToggle={() => toggleSection('intro')}
          >
            <p className="intro-bio">{t.intro}</p>
            <div className="capability-list">
              {capabilities.map((cap) => (
                <div key={cap.title} className="capability-row">
                  <div className="cap-icon">{cap.icon}</div>
                  <div>
                    <strong>{cap.title}</strong>
                    <p>{cap.description[language]}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionRow>

          {/* Section 02: Perjalanan */}
          <SectionRow 
            number="02" 
            title={t.nav[2]} 
            isOpen={openSection === 'journey'} 
            onToggle={() => toggleSection('journey')}
          >
            <ol className="journey-list">
              {journey.map((j) => (
                <li key={j.role} className="journey-item">
                  <div className="journey-meta">
                    <span className="journey-period">{j.period}</span>
                    <span className="journey-type">{t.typeLabels[j.type]}</span>
                  </div>
                  <div className="journey-detail">
                    <strong>{j.role}</strong>
                    <span className="journey-company">{j.company}</span>
                    <p>{j.detail[language]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </SectionRow>

          {/* Section 03: Proyek */}
          <SectionRow 
            number="03" 
            title={t.nav[3]} 
            isOpen={openSection === 'projects'} 
            onToggle={() => toggleSection('projects')}
          >
            <div className="projects-feed">
              {projects.map((project) => (
                <article key={project.title} className="project-article">
                  <div className="project-head">
                    <h4>{project.title}</h4>
                    <p className="project-period">{project.period}</p>
                  </div>
                  <p className="project-subtitle">{project[language].subtitle}</p>
                  
                  {project.gallery && project.gallery.length > 0 && (
                    <div className="project-gallery-feed">
                      {project.gallery.map((img, i) => (
                        <img key={img} src={img} alt={`Screenshot ${i + 1}`} loading="lazy" />
                      ))}
                    </div>
                  )}
                  
                  <div className="project-desc">
                    <p>{project[language].description}</p>
                    <ul className="project-features">
                      {project[language].features.map(f => <li key={f}>{f}</li>)}
                    </ul>
                  </div>

                  <div className="project-tags">
                    {project.tags.map(tag => <span key={tag} className="skill-chip">{tag}</span>)}
                  </div>

                  <div className="project-links">
                    {project.links.map(link => link.href && (
                      <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="btn-secondary">
                        {link.label} ↗
                      </a>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </SectionRow>

          {/* Section 04: Highlights */}
          <SectionRow 
            number="04" 
            title={t.highlightsTitle.replace('.', '')} 
            isOpen={openSection === 'highlights'} 
            onToggle={() => toggleSection('highlights')}
          >
            <ul className="highlight-list">
              {highlights.map((h) => (
                <li key={h.title} className="highlight-row">
                  <span className="highlight-type">{h.type}</span>
                  <div className="highlight-info">
                    <strong>{h.title}</strong>
                    <p>{h.issuer}</p>
                  </div>
                  <p className="highlight-detail">{h.detail}</p>
                </li>
              ))}
            </ul>
          </SectionRow>

          {/* Section 05: Contact */}
          <SectionRow 
            number="05" 
            title={t.nav[4]} 
            isOpen={openSection === 'contact'} 
            onToggle={() => toggleSection('contact')}
          >
            <div className="contact-feed">
              <p className="contact-intro">{t.contactIntro}</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
              <p className="contact-intro" style={{marginTop: '32px'}}>{t.contactCv}</p>
              <a className="btn-primary" href={profile.cvUrl} download>{t.cvCta}</a>
            </div>
          </SectionRow>

        </div>
      </main>
    </div>
  )
}
