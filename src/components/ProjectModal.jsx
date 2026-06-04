import { useEffect } from 'react'

export default function ProjectModal({ project, language, t, onClose }) {
  const detail = project[language]

  useEffect(() => {
    document.body.style.overflow = 'hidden'

    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose])

  return (
    <div className="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-title">
      <div className="modal-panel">
        <button className="modal-close" type="button" onClick={onClose} aria-label={t.modalClose}>
          ✕
        </button>

        <div className="modal-header">
          <p className="eyebrow">{t.modalEyebrow}</p>
          <h3 id="modal-title">{project.title}</h3>
          <p className="modal-subtitle">{detail.subtitle}</p>
          <p className="modal-meta">
            {project.period} • {detail.role}
          </p>
        </div>

        <div className="modal-body">
          {/* Gallery */}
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
          </div>-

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
      </div>
    </div>
  )
}
