import { useEffect, useState } from 'react'
import './App.css'

const profile = {
  name: 'Naufal Kadhafi',
  role: 'Android Developer',
  headline: "Hi, I'm Naufal Kadhafi.",
  subline:
    'Lulusan D4 Teknik Informatika yang fokus membangun aplikasi mobile Android dan multiplatform yang clean, responsif, dan mudah digunakan.',
  location: 'Indonesia',
  email: 'kadhafinaufal2@gmail.com',
  phone: '+62813-3379-3691',
}

const capabilities = [
  {
    title: 'Android Development',
    icon: 'AD',
    description: 'Kotlin, Jetpack Compose, XML, Java, camera feature, location-based attendance, dan integrasi API.',
  },
  {
    title: 'Multiplatform Apps',
    icon: 'MP',
    description: 'Flutter dan Dart untuk membangun aplikasi mobile dengan UI yang konsisten dan reusable.',
  },
  {
    title: 'UI/UX Design',
    icon: 'UX',
    description: 'Merancang user flow dan tampilan aplikasi mobile/website berbasis kebutuhan pengguna menggunakan Figma.',
  },
  {
    title: 'Backend Integration',
    icon: 'API',
    description: 'REST API PHP, MySQL, Python integration, SQL, dan dasar implementasi database terintegrasi.',
  },
]

const skills = ['Kotlin', 'Jetpack Compose', 'Flutter', 'Dart', 'Java', 'XML', 'Python', 'PHP', 'MySQL', 'Figma', 'GitHub', 'C++']

const projects = [
  {
    title: 'CaloryApp',
    subtitle: 'Aplikasi Deteksi Kalori',
    period: 'Feb 2025 - Jun 2025',
    description:
      'Aplikasi mobile untuk estimasi kalori makanan melalui fitur kamera dengan integrasi Python untuk proses deteksi makanan.',
    role: 'Mobile UI/UX & Android Implementation',
    tags: ['Kotlin', 'Jetpack Compose', 'Python', 'Figma', 'GitHub'],
  },
  {
    title: 'Siakad Polbangtan Malang',
    subtitle: 'Sistem Akademik Mobile (PT Arkatama Multi Solusindo)',
    period: '2025 - 2026',
    description:
      'Aplikasi mobile untuk manajemen akademik mahasiswa, mencakup nilai, jadwal, dan informasi akademik lainnya.',
    role: 'Android Implementation',
    tags: ['Flutter', 'Dart', 'GitLab', 'GitHub'],
  },
  {
    title: 'Agro Modern - BRMP',
    subtitle: 'Inovasi Digital untuk Pertanian Modern (PT Arkatama Multi Solusindo)',
    period: '2025 - 2026',
    description:
      'Aplikasi mobile untuk Pertanian Modern.',
    role: 'Android Implementation',
    tags: ['Flutter', 'Dart', 'GitLab', 'GitHub'],
  },
  {
    title: 'AttendRight',
    subtitle: 'Aplikasi Absensi Magang',
    period: 'Aug 2024 - Dec 2024',
    description:
      'Aplikasi absensi mobile yang memanfaatkan kamera dan lokasi untuk mendukung kebutuhan monitoring pengguna.',
    role: 'Mobile Frontend Developer',
    tags: ['Kotlin', 'Jetpack Compose', 'XML', 'Figma', 'GitHub'],
  },
  {
    title: 'IntravelEase',
    subtitle: 'Aplikasi Wisata KMIPN V',
    period: 'Jun 2023 - Aug 2023',
    description:
      'Aplikasi wisata dengan fitur itinerary dan pencarian wisata terdekat, dibangun berdasarkan survey kebutuhan pengguna.',
    role: 'Frontend & Backend Mobile Developer',
    tags: ['Flutter', 'Dart', 'REST API PHP', 'MySQL', 'Figma'],
  },
  {
    title: 'E-Clinic',
    subtitle: 'Aplikasi Antrian Klinik',
    period: 'Feb 2023 - Sep 2023',
    description:
      'Aplikasi mobile untuk membantu proses antrian klinik secara online melalui implementasi frontend dan backend.',
    role: 'Mobile & Backend Developer',
    tags: ['Flutter', 'Dart', 'REST API PHP', 'MySQL'],
  },
  {
    title: 'Acompstore',
    subtitle: 'Aplikasi Toko Elektronik UMKM',
    period: 'Aug 2022 - Nov 2022',
    description:
      'Aplikasi mobile untuk UMKM toko komputer dan elektronik di Kabupaten Nganjuk berdasarkan survey kebutuhan pengguna.',
    role: 'Mobile Developer',
    tags: ['Java', 'REST API PHP', 'MySQL', 'GitHub'],
  },
]

const journey = [
  {
    role: 'Mobile Flutter',
    company: 'Arkatama Multi Solusindo',
    period: '2025 - 2026',
    icon: '📱',
    type: 'Experience',
    detail: 'Mengembangkan dan memelihara aplikasi mobile menggunakan Flutter untuk kebutuhan klien PT Arkatama Multi Solusindo.',
  },
  {
    role: 'Sarjana Terapan Teknik Informatika',
    company: 'Politeknik Negeri Jember',
    period: '2021 - 2025',
    icon: '🎓',
    type: 'Education',
    detail: 'IPK 3.81/4.00. Fokus pada algoritma, struktur data, HCI, dan mobile application workshop.',
  },
  {
    role: 'Mobile Developer Intern',
    company: 'PT Otak Kanan',
    period: 'Aug 2024 - Dec 2024',
    icon: 'AD',
    type: 'Experience',
    detail: 'Mengimplementasikan frontend aplikasi absensi mobile dengan fitur kamera dan lokasi.',
  },
  {
    role: 'Cipta Inovasi Finalist',
    company: 'KMIPN V - IntravelEase',
    period: 'Jun 2023 - Aug 2023',
    icon: '🏆',
    type: 'Achievement',
    detail: 'Merancang solusi wisata berbasis mobile dan meraih Juara Harapan kategori Cipta Inovasi.',
  },
  {
    role: 'MIPA Student',
    company: 'SMAN 1 Kertosono',
    period: '2018 - 2021',
    icon: 'S',
    type: 'Education',
    detail: 'Membangun dasar logika, sains, dan problem solving sebelum melanjutkan ke Teknik Informatika.',
  },
]

const highlights = [
  'Juara III Kategori Aplikasi Terbaik — TIF Exhibition Politeknik Negeri Jember',
  'Juara Harapan KMIPN V Kategori Cipta Inovasi',
  'Sertifikasi Web Developer — Politeknik Negeri Jember',
  'Dicoding: Pemrograman dengan Dart dan Membuat Aplikasi Flutter',
]

const socials = [
  { name: 'GitHub', href: 'https://github.com/kadhafi', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'GitLab', href: 'https://gitlab.com/kadhafi', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg' },
  { name: 'LinkedIn', href: 'https://linkedin.com/in/kadhafi', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' },
  { name: 'Email', href: `mailto:${profile.email}`, icon: 'https://www.gstatic.com/images/icons/material/product/2x/gmail_48dp.png' },
]

const typeLabels = {
  id: { Experience: 'PENGALAMAN', Education: 'PENDIDIKAN', Achievement: 'PENCAPAIAN' },
  en: { Experience: 'EXPERIENCE', Education: 'EDUCATION', Achievement: 'ACHIEVEMENT' },
}

const projectText = {
  en: {
    CaloryApp: {
      subtitle: 'Calorie Detection App',
      description: 'A mobile app for estimating food calories through a camera feature integrated with Python-based food detection.',
      role: 'Mobile UI/UX & Android Implementation',
    },
    'Siakad Polbangtan Malang': {
      subtitle: 'Mobile Academic System (PT Arkatama Multi Solusindo)',
      description: 'A mobile app for student academic management, including grades, schedules, and academic information.',
      role: 'Android Implementation',
    },
    'Agro Modern - BRMP': {
      subtitle: 'Digital Innovation for Modern Agriculture (PT Arkatama Multi Solusindo)',
      description: 'A mobile application designed to support modern agriculture needs.',
      role: 'Android Implementation',
    },
    AttendRight: {
      subtitle: 'Internship Attendance App',
      description: 'A mobile attendance app using camera and location features to support user monitoring needs.',
      role: 'Mobile Frontend Developer',
    },
    IntravelEase: {
      subtitle: 'KMIPN V Tourism App',
      description: 'A tourism app with itinerary and nearby destination search features, built from user needs research.',
      role: 'Frontend & Backend Mobile Developer',
    },
    'E-Clinic': {
      subtitle: 'Clinic Queue App',
      description: 'A mobile app that helps clinics manage online queue processes through frontend and backend implementation.',
      role: 'Mobile & Backend Developer',
    },
    Acompstore: {
      subtitle: 'MSME Electronics Store App',
      description: 'A mobile app for a computer and electronics MSME in Nganjuk Regency, developed from user needs research.',
      role: 'Mobile Developer',
    },
  },
}

const journeyText = {
  en: {
    'Mobile Flutter': 'Developed and maintained mobile applications using Flutter for PT Arkatama Multi Solusindo client needs.',
    'Sarjana Terapan Teknik Informatika': 'GPA 3.81/4.00. Focused on algorithms, data structures, HCI, and mobile application workshops.',
    'Mobile Developer Intern': 'Implemented the frontend of a mobile attendance app with camera and location features.',
    'Cipta Inovasi Finalist': 'Designed a mobile tourism solution and received an honorable mention in the Innovation Creation category.',
    'MIPA Student': 'Built a foundation in logic, science, and problem solving before continuing to Informatics Engineering.',
  },
}

const copy = {
  id: {
    nav: ['Beranda', 'Perkenalan', 'Perjalanan', 'Proyek', 'Kontak'],
    flag: '🇮🇩 ID',
    heroSubline:
      'Lulusan D4 Teknik Informatika yang fokus membangun aplikasi mobile Android dan multiplatform yang clean, responsif, dan mudah digunakan.',
    heroCta: 'Lihat Proyek',
    contactCta: 'Hubungi Saya',
    introEyebrow: 'PERKENALAN',
    introTitle: 'Overview.',
    intro:
      'Saya memiliki pengalaman mengerjakan aplikasi mobile dari tahap survey kebutuhan, UI/UX design, implementasi frontend, integrasi backend, hingga penyelesaian proyek. Fokus utama saya adalah Android Development, mobile UI, dan solusi aplikasi yang praktis untuk pengguna.',
    journeyEyebrow: 'PENDIDIKAN • PENGALAMAN • PENCAPAIAN',
    journeyTitle: 'Journey.',
    journeyIntro:
      'Pendidikan, pengalaman proyek, dan pencapaian saya disusun dalam satu alur agar perkembangan saya sebagai Android Developer terlihat utuh.',
    projectsEyebrow: 'KARYA TERPILIH',
    projectsTitle: 'Projects.',
    projectsIntro: 'Project utama dari CV saya, lengkap dengan konteks singkat, peran, periode, dan teknologi yang digunakan.',
    highlightsEyebrow: 'REKOGNISI',
    highlightsTitle: 'Awards & Certifications.',
    contactEyebrow: 'KONTAK',
    contactTitle: 'Mari Bangun Sesuatu yang Berguna.',
    contactIntro:
      'Tertarik berdiskusi tentang aplikasi mobile, UI/UX, atau peluang kerja sama? Saya terbuka untuk project baru dan kolaborasi pengembangan aplikasi Android.',
    footer: 'Android Developer berbasis di Nganjuk, Indonesia.',
  },
  en: {
    nav: ['Home', 'Introduction', 'Journey', 'Projects', 'Contact'],
    flag: '🇬🇧 EN',
    heroSubline:
      'A Bachelor of Applied Informatics graduate focused on building clean, responsive, and user-friendly Android and multiplatform mobile applications.',
    heroCta: 'View Projects',
    contactCta: 'Contact Me',
    introEyebrow: 'INTRODUCTION',
    introTitle: 'Overview.',
    intro:
      'I have experience building mobile applications from user research, UI/UX design, frontend implementation, backend integration, to project completion. My main focus is Android Development, mobile UI, and practical app solutions for users.',
    journeyEyebrow: 'EDUCATION • EXPERIENCE • ACHIEVEMENT',
    journeyTitle: 'Journey.',
    journeyIntro:
      'My education, project experience, and achievements are arranged in one timeline to show my growth as an Android Developer.',
    projectsEyebrow: 'SELECTED WORKS',
    projectsTitle: 'Projects.',
    projectsIntro: 'Main projects from my CV, including brief context, role, period, and technologies used.',
    highlightsEyebrow: 'RECOGNITION',
    highlightsTitle: 'Awards & Certifications.',
    contactEyebrow: 'CONNECT',
    contactTitle: 'Let’s Build Something Useful.',
    contactIntro:
      'Interested in discussing mobile apps, UI/UX, or collaboration opportunities? I am open to new projects and Android app development collaborations.',
    footer: 'Android Developer based in Nganjuk, Indonesia.',
  },
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark')
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'id')
  const [isSwitching, setIsSwitching] = useState(false)
  const t = copy[language]

  const switchView = (callback) => {
    setIsSwitching(true)
    window.setTimeout(() => {
      callback()
      window.setTimeout(() => setIsSwitching(false), 120)
    }, 120)
  }

  useEffect(() => {
    localStorage.setItem('theme', theme)
  }, [theme])

  useEffect(() => {
    localStorage.setItem('language', language)
  }, [language])

  useEffect(() => {
    const items = document.querySelectorAll('.timeline-item')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.32 },
    )

    items.forEach((item) => observer.observe(item))

    return () => observer.disconnect()
  }, [])

  return (
    <div className={`page ${isSwitching ? 'is-switching' : ''}`} data-theme={theme}>
      <header className="site-header">
        <div className="brand">Kadhafi</div>
        <nav className="site-nav" aria-label="Primary">
          <a href="#hero">{t.nav[0]}</a>
          <a href="#introduction">{t.nav[1]}</a>
          <a href="#experience">{t.nav[2]}</a>
          <a href="#projects">{t.nav[3]}</a>
          <a href="#contact">{t.nav[4]}</a>
        </nav>
        <div className="site-controls" aria-label="Display controls">
          <button type="button" onClick={() => switchView(() => setLanguage(language === 'id' ? 'en' : 'id'))}>
            {t.flag}
          </button>
          <button type="button" onClick={() => switchView(() => setTheme(theme === 'dark' ? 'light' : 'dark'))}>
            {theme === 'dark' ? '☾' : '☀'}
          </button>
        </div>
      </header>

      <main>
        <section id="hero" className="section hero">
          <div className="hero-content">
            <p className="eyebrow">{profile.role}</p>
            <h1>{profile.headline}</h1>
            <p className="subline">{t.heroSubline}</p>
            <div className="hero-meta" aria-label="Profile details">
              <span>{profile.location}</span>
              <span>{profile.email}</span>
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                {t.heroCta}
              </a>
              <a className="button ghost" href={`mailto:${profile.email}`}>
                {t.contactCta}
              </a>
            </div>
          </div>
          <div className="hero-visual" aria-hidden="true">
            <div className="phone-mark">
              <span></span>
            </div>
          </div>
        </section>

        <section id="introduction" className="section introduction">
          <div className="section-heading">
            <p className="eyebrow">{t.introEyebrow}</p>
            <h2>{t.introTitle}</h2>
            <p>{t.intro}</p>
          </div>
          <div className="stack-grid capability-grid">
            {capabilities.map((item) => (
              <article key={item.title} className="stack-item capability-card">
                <span className="stack-icon" aria-hidden="true">{item.icon}</span>
                <span className="stack-name">{item.title}</span>
                <span className="stack-category">{item.description}</span>
              </article>
            ))}
          </div>
          <div className="skill-strip" aria-label="Technical skills">
            {skills.map((skill) => (
              <span key={skill}>{skill}</span>
            ))}
          </div>
        </section>

        <section id="experience" className="section experience">
          <div className="section-heading centered">
            <p className="eyebrow">{t.journeyEyebrow}</p>
            <h2>{t.journeyTitle}</h2>
            <p>{t.journeyIntro}</p>
          </div>
          <div className="timeline">
            <div className="timeline-line"></div>
            {journey.map((item, index) => (
              <div key={item.role} className={`timeline-item ${index % 2 === 0 ? 'left' : 'right'}`}>
                <div className="timeline-card">
                  <span className="journey-type">{typeLabels[language][item.type]}</span>
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                  <p className="journey-detail">{language === 'en' ? journeyText.en[item.role] : item.detail}</p>
                </div>
                <div className="timeline-dot" aria-hidden="true">
                  <span>{item.icon}</span>
                </div>
                <div className="timeline-content">
                  <span className="period">{item.period}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="section projects-section">
          <div className="section-heading centered">
            <p className="eyebrow">{t.projectsEyebrow}</p>
            <h2>{t.projectsTitle}</h2>
            <p>{t.projectsIntro}</p>
          </div>
          <div className="project-showcase">
            {projects.map((project, index) => (
              <article key={project.title} className={`project-feature-card ${index === 0 ? 'featured' : ''}`}>
                <div className="project-thumbnail" aria-hidden="true">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                </div>
                <div className="project-copy">
                  <p className="project-period">{project.period}</p>
                  <h3>{project.title}</h3>
                  <p className="project-subtitle">{language === 'en' ? projectText.en[project.title].subtitle : project.subtitle}</p>
                  <p>{language === 'en' ? projectText.en[project.title].description : project.description}</p>
                  <strong>{language === 'en' ? projectText.en[project.title].role : project.role}</strong>
                  <div className="tag-list">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag">{tag}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="section highlights-section">
          <div className="section-heading centered">
            <p className="eyebrow">{t.highlightsEyebrow}</p>
            <h2>{t.highlightsTitle}</h2>
          </div>
          <div className="highlight-list">
            {highlights.map((item) => (
              <div key={item} className="highlight-item">{item}</div>
            ))}
          </div>
        </section>

        <section id="contact" className="section contact">
          <div className="section-heading">
            <p className="eyebrow">{t.contactEyebrow}</p>
            <h2>{t.contactTitle}</h2>
            <p>{t.contactIntro}</p>
          </div>
          <div className="contact-actions">
            <a className="button primary" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            <div className="social-card-grid compact-socials">
              {socials.map((social) => (
                <a key={social.name} className="social-card" href={social.href} target="_blank" rel="noreferrer">
                  <span className="social-icon">
                    <img src={social.icon} alt="" />
                  </span>
                  <strong>{social.name}</strong>
                </a>
              ))}
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <p>© 2026 Naufal Kadhafi. {t.footer}</p>
      </footer>
    </div>
  )
}

export default App
