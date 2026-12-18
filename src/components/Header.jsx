import { useEffect, useState } from 'react'
import { css } from '../css.js'
import './ResumeDownload.css'

const resumeUrl = 'images/arjunimages/resume.pdf'

export default function Header() {
  const [resumeOpen, setResumeOpen] = useState(false)
  const [progress, setProgress] = useState(0)
  const [downloaded, setDownloaded] = useState(false)

  useEffect(() => {
    if (!resumeOpen) return
    setProgress(0)
    setDownloaded(false)
    const start = Date.now()
    const timer = window.setInterval(() => {
      const next = Math.min(100, Math.round(((Date.now() - start) / 1700) * 100))
      setProgress(next)
      if (next >= 100) {
        window.clearInterval(timer)
        setDownloaded(true)
        const link = document.createElement('a')
        link.href = resumeUrl
        link.download = 'Arjun_S_Resume.pdf'
        document.body.appendChild(link)
        link.click()
        link.remove()
      }
    }, 35)
    return () => window.clearInterval(timer)
  }, [resumeOpen])

  return <>
    <header>
      <nav className="navbar navbar-expand-lg header-light header-transparent bg-transparent disable-fixed">
        <div className="container-fluid">
          <div className="col-auto col-lg-2 me-lg-0 me-auto">
            <a className="navbar-brand" href="index.html" aria-label="Home" />
          </div>
          <div className="col-auto col-lg-8 menu-order position-static">
            <button className="navbar-toggler float-start" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-label="Toggle navigation">
              <span className="navbar-toggler-line" /><span className="navbar-toggler-line" /><span className="navbar-toggler-line" /><span className="navbar-toggler-line" />
            </button>
            <div className="collapse navbar-collapse justify-content-center" id="navbarNav">
              <ul className="navbar-nav">
                <li className="nav-item"><a href="index.html" className="nav-link">Home</a></li>
                <li className="nav-item"><a href="about.html" className="nav-link">About Me</a></li>
                <li className="nav-item"><a href="project.html" className="nav-link">Projects</a></li>
                <li className="nav-item"><a href="awardshonors.html" className="nav-link">Awards</a></li>
                <li className="nav-item"><a href="certificate.html" className="nav-link">Certificate</a></li>
                <li className="nav-item"><button type="button" className="nav-link resume-nav-trigger" onClick={() => setResumeOpen(true)}>Resume <span aria-hidden="true">↗</span></button></li>
                <li className="nav-item"><a href="contact.html" className="nav-link">Contact Me</a></li>
              </ul>
            </div>
          </div>
          <div className="col-auto col-lg-2 text-end">
            <div className="header-icon" ref={css('margin-right: 51px !important')}>
              <div className="header-button">
                <a href="https://wa.me/918848613225?text=Hello, I am interested in hiring you!" className="btn btn-rounded btn-dark-gray btn-medium btn-switch-text btn-box-shadow text-transform-none" target="_blank" rel="noreferrer">
                  <span><span className="btn-double-text" data-text="Hire Me">Hire Me</span><span><i className="fa-solid fa-arrow-right" /></span></span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </header>

    {resumeOpen && <div className="resume-modal-backdrop" role="presentation" onMouseDown={(event) => { if (event.target === event.currentTarget) setResumeOpen(false) }}>
      <section className="resume-download-modal" role="dialog" aria-modal="true" aria-labelledby="resume-modal-title">
        <button className="resume-modal-close" onClick={() => setResumeOpen(false)} aria-label="Close">×</button>
        <div className="resume-orbit" aria-hidden="true"><div className="resume-orbit-core"><span>CV</span></div><i /><b /></div>
        <div className="resume-modal-kicker"><span className="resume-live-dot" /> PORTFOLIO RESOURCE</div>
        <h2 id="resume-modal-title">Preparing your <em>next connection.</em></h2>
        <p className="resume-modal-description">Arjun S. · HR &amp; People Analytics</p>
        <div className="resume-file-row"><div className="resume-pdf-icon">PDF</div><div className="resume-file-meta"><strong>Arjun_S_Resume.pdf</strong><span>Professional profile · PDF document</span></div><span className="resume-file-size">RESUME</span></div>
        <div className="resume-progress-heading"><span>{downloaded ? 'DOWNLOAD INITIATED' : 'SECURE DOWNLOAD'}</span><strong>{progress}%</strong></div>
        <div className="resume-progress-track"><div className="resume-progress-fill" style={{ width: `${progress}%` }} /></div>
        <div className="resume-progress-foot"><span>{downloaded ? 'Your resume is ready.' : 'Establishing connection…'}</span><span>{downloaded ? '✓ COMPLETE' : 'PLEASE WAIT'}</span></div>
        {downloaded && <a className="resume-download-again" href={resumeUrl} download="Arjun_S_Resume.pdf">Download again <span>↗</span></a>}
        <div className="resume-modal-footer"><span>✦</span> THANK YOU FOR YOUR INTEREST</div>
      </section>
    </div>}
  </>
}
