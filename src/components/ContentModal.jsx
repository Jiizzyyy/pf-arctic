import { useEffect } from 'react'
import { capabilities, journey, highlights, profile } from '../data/portfolio'

export default function ContentModal({ item, language, t, onClose }) {
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  const renderContent = () => {
    if (item.type === 'project') {
      const project = item.data
      const detail = project[language]
      return (
        <>
          <div className="modal-header">
            <p className="eyebrow">{t.modalEyebrow}</p>
            <h3 id="modal-title">{project.title}</h3>
            <p className="modal-subtitle">{detail.subtitle}</p>
            <p className="modal-meta">{project.period} • {detail.role}</p>
          </div>
          <div className="modal-body">
            {project.gallery && project.gallery.length > 0 && (
              <div className="modal-gallery">
                {project.gallery.map((img, i) => (
                  <img key={img} src={img} alt={`Screenshot ${i + 1}`} loading="lazy" />
                ))}
              </div>
            )}
            <div className="modal-section">
              <h4>{t.modalOverview}</h4>
              <p>{detail.description}</p>
            </div>
            <div className="modal-two-col">
              <div className="modal-section">
                <h4>{t.modalProblem}</h4>
                <p>{detail.problem}</p>
              </div>
              <div className="modal-section">
                <h4>{t.modalSolution}</h4>
                <p>{detail.solution}</p>
              </div>
            </div>
            <div className="modal-section">
              <h4>{t.modalRole}</h4>
              <ul className="modal-list">
                {detail.contribution.map((item) => <li key={item}>{item}</li>)}
              </ul>
            </div>
            <div className="modal-section">
              <h4>{t.modalFeatures}</h4>
              <ul className="modal-list">
                {detail.features.map((f) => <li key={f}>{f}</li>)}
              </ul>
            </div>
            <div className="modal-section">
              <h4>{t.modalTech}</h4>
              <div className="modal-tags">
                {project.tags.map((tag) => <span key={tag} className="modal-tag">{tag}</span>)}
              </div>
            </div>
            <div className="modal-section">
              <h4>{t.modalLinks}</h4>
              <div className="modal-links">
                {project.links.map((link) =>
                  link.href ? (
                    <a key={link.label} href={link.href} target="_blank" rel="noreferrer" className="modal-link-btn">
                      {link.label} ↗
                    </a>
                  ) : (
                    <span key={link.label} className="modal-link-disabled">{link.label}: {t.linkUnavailable}</span>
                  )
                )}
              </div>
            </div>
          </div>
        </>
      )
    }

    if (item.type === 'about') {
      return (
        <>
          <div className="modal-header">
            <p className="eyebrow">{t.introEyebrow}</p>
            <h3 id="modal-title">{t.nav[1]}</h3>
          </div>
          <div className="modal-body">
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
          </div>
        </>
      )
    }

    if (item.type === 'journey') {
      return (
        <>
          <div className="modal-header">
            <p className="eyebrow">{t.journeyEyebrow}</p>
            <h3 id="modal-title">{t.nav[2]}</h3>
            <p className="modal-subtitle">{t.journeyIntro}</p>
          </div>
          <div className="modal-body">
            <ol className="journey-list">
              {journey.map((j) => (
                <li key={j.role} className="journey-item">
                  <div className="journey-meta">
                    <span className="journey-type">{t.typeLabels[j.type]}</span>
                    <span className="journey-period">{j.period}</span>
                  </div>
                  <div className="journey-detail">
                    <strong>{j.role}</strong>
                    <span className="journey-company">{j.company}</span>
                    <p>{j.detail[language]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </>
      )
    }

    if (item.type === 'highlights') {
      return (
        <>
          <div className="modal-header">
            <p className="eyebrow">{t.highlightsEyebrow}</p>
            <h3 id="modal-title">{t.highlightsTitle.replace('.', '')}</h3>
          </div>
          <div className="modal-body">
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
          </div>
        </>
      )
    }

    if (item.type === 'contact') {
      return (
        <>
          <div className="modal-header">
            <p className="eyebrow">{t.contactEyebrow}</p>
            <h3 id="modal-title">{t.contactTitle}</h3>
          </div>
          <div className="modal-body">
            <div className="contact-inner">
              <p className="contact-intro">{t.contactIntro}</p>
              <a className="contact-email" href={`mailto:${profile.email}`}>{profile.email}</a>
              <p className="contact-intro" style={{ marginTop: '24px' }}>{t.contactCv}</p>
              <div className="contact-actions">
                <a className="btn-primary" href={profile.cvUrl} download>{t.cvCta}</a>
              </div>
            </div>
          </div>
        </>
      )
    }

    return null
  }

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-panel">
        <button className="modal-close" type="button" onClick={onClose} aria-label={t.modalClose}>
          ✕
        </button>
        {renderContent()}
      </div>
    </div>
  )
}
