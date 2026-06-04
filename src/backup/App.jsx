import { useState } from 'react'
import './App.css'
import { copy } from './data/i18n'
import { profile, skills, capabilities, projects, journey, highlights, socials } from './data/portfolio'
import { useTheme } from './hooks/useTheme'
import { useLanguage } from './hooks/useLanguage'
import ProjectModal from './components/ProjectModal'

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

// ─── App Root ─────────────────────────────────────────────────────────────────
export default function App() {
  const { theme, toggle: toggleTheme } = useTheme()
  const { language, toggle: toggleLang } = useLanguage()
  const [openSection, setOpenSection] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)
  const t = copy[language]

  const toggleSection = (id) => {
    setOpenSection((prev) => (prev === id ? null : id))
  }

  return (
    <div className="layout-index">
      
      <header className="site-header">
        <div className="ambient-glow" aria-hidden="true"></div>
        <div className="header-top">
          <div className="brand">Kadhafi.</div>
          <div className="controls">
            <button type="button" onClick={toggleLang}>{t.flag}</button>
            <button type="button" onClick={toggleTheme}>{theme === 'dark' ? '☾' : '☀'}</button>
          </div>
        </div>

        <div className="header-identity">
          <p className="eyebrow">{profile.role}</p>
          <h1>{profile.name}</h1>
          <p className="hero-tagline">{t.heroTagline}</p>
          <p className="availability">
            <span className="dot" aria-hidden="true" />
            {t.availability}
          </p>
        </div>
      </header>

      {/* ── Main (Expandable Index) ── */}
      <main className="site-main">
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
              {journey.map((item) => (
                <li key={item.role} className="journey-item">
                  <div className="journey-meta">
                    <span className="journey-type">{t.typeLabels[item.type]}</span>
                    <span className="journey-period">{item.period}</span>
                  </div>
                  <div className="journey-detail">
                    <strong>{item.role}</strong>
                    <span className="journey-company">{item.company}</span>
                    <p>{item.detail[language]}</p>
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
            <ul className="project-list">
              {projects.map((project) => (
                <li key={project.title}>
                  <button
                    className="project-row"
                    type="button"
                    onClick={() => setSelectedProject(project)}
                  >
                    <div className="project-info">
                      <strong>{project.title}</strong>
                      <p>{project[language].subtitle}</p>
                    </div>
                    <span className="project-period">{project.period}</span>
                    <span className="project-arrow">→</span>
                  </button>
                </li>
              ))}
            </ul>
          </SectionRow>

          {/* Section 04: Penghargaan (Highlights) */}
          <SectionRow 
            number="04" 
            title={t.highlightsTitle.replace('.', '')} 
            isOpen={openSection === 'highlights'} 
            onToggle={() => toggleSection('highlights')}
          >
            <ul className="highlight-list">
              {highlights.map((item) => (
                <li key={item.title} className="highlight-row">
                  <span className="highlight-type">{item.type}</span>
                  <div className="highlight-info">
                    <strong>{item.title}</strong>
                    <p>{item.issuer}</p>
                  </div>
                  <p className="highlight-detail">{item.detail}</p>
                </li>
              ))}
            </ul>
          </SectionRow>

          {/* Section 05: Kontak */}
          <SectionRow 
            number="05" 
            title={t.nav[4]} 
            isOpen={openSection === 'contact'} 
            onToggle={() => toggleSection('contact')}
          >
            <div className="contact-inner">
              <p className="contact-intro">{t.contactIntro}</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
              <div className="contact-actions">
                <a className="btn-primary" href={profile.cvUrl} download>{t.cvCta}</a>
              </div>
            </div>
          </SectionRow>

        </div>
      </main>

      {/* ── Footer ── */}
      <footer className="site-footer">
        <div className="footer-skills">
          {skills.map((s) => (
            <span key={s} className="skill-chip">{s}</span>
          ))}
        </div>
        <div className="footer-bottom">
          <div className="social-links">
            {socials.map((s) => (
              <a key={s.name} href={s.href} target="_blank" rel="noreferrer" aria-label={s.name}>
                <img src={s.icon} alt={s.name} width={20} height={20} />
              </a>
            ))}
          </div>
          <p className="copyright">{t.footer}</p>
        </div>
      </footer>

      {/* Project Modal */}
      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          language={language}
          t={t}
          onClose={() => setSelectedProject(null)}
        />
      )}

    </div>
  )
}
