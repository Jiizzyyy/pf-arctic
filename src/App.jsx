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
  cvUrl: '/cv-naufal-kadhafi.pdf',
}

const capabilities = [
  {
    title: 'Android Development',
    icon: 'AD',
    description: {
      id: 'Kotlin, Jetpack Compose, XML, Java, fitur kamera, absensi berbasis lokasi, dan integrasi API.',
      en: 'Kotlin, Jetpack Compose, XML, Java, camera features, location-based attendance, and API integration.',
    },
  },
  {
    title: 'Multiplatform Apps',
    icon: 'MP',
    description: {
      id: 'Flutter dan Dart untuk membangun aplikasi mobile dengan UI yang konsisten dan reusable.',
      en: 'Flutter and Dart for building mobile apps with consistent and reusable UI components.',
    },
  },
  {
    title: 'UI/UX Design',
    icon: 'UX',
    description: {
      id: 'Merancang user flow dan tampilan aplikasi mobile/website berbasis kebutuhan pengguna menggunakan Figma.',
      en: 'Designing user flows and mobile/website interfaces based on user needs using Figma.',
    },
  },
  {
    title: 'Backend Integration',
    icon: 'API',
    description: {
      id: 'REST API PHP, MySQL, integrasi Python, SQL, dan dasar implementasi database terintegrasi.',
      en: 'REST API PHP, MySQL, Python integration, SQL, and basic integrated database implementation.',
    },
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
    accent: 'AI calorie detection',
    image: '',
    links: [{ label: 'GitHub', href: '' }, { label: 'Proof', href: '' }],
    problem: 'Pengguna sering kesulitan memperkirakan kalori makanan secara praktis dari porsi yang dikonsumsi sehari-hari.',
    solution: 'Membangun aplikasi Android dengan alur kamera untuk menangkap makanan, lalu mengintegrasikan proses deteksi berbasis Python agar estimasi kalori bisa ditampilkan ke pengguna.',
    contribution: ['Merancang UI/UX aplikasi mobile di Figma', 'Mengimplementasikan antarmuka Android dengan Kotlin dan Jetpack Compose', 'Mengintegrasikan fitur kamera dengan proses deteksi makanan', 'Menyusun pengalaman pengguna agar proses capture sampai hasil tetap sederhana'],
    features: ['Camera-based food capture', 'Food recognition flow', 'Calorie estimation result', 'Clean mobile interface'],
  },
  {
    title: 'Siakad Polbangtan Malang',
    subtitle: 'Sistem Akademik Mobile (PT Arkatama Multi Solusindo)',
    period: '2025 - 2026',
    description:
      'Aplikasi mobile untuk manajemen akademik mahasiswa, mencakup nilai, jadwal, dan informasi akademik lainnya.',
    role: 'Android Implementation',
    tags: ['Flutter', 'Dart', 'GitLab', 'GitHub'],
    accent: 'Academic mobile system',
    image: '',
    links: [{ label: 'Private Project', href: '' }],
    problem: 'Mahasiswa membutuhkan akses akademik yang lebih mudah melalui perangkat mobile untuk melihat informasi penting secara cepat.',
    solution: 'Mengembangkan aplikasi mobile sistem akademik yang menyajikan informasi perkuliahan, nilai, jadwal, dan kebutuhan akademik lain dalam tampilan yang ringkas.',
    contribution: ['Mengimplementasikan tampilan mobile dengan Flutter', 'Menyusun komponen UI untuk data akademik', 'Menyesuaikan flow aplikasi dengan kebutuhan client', 'Berkoordinasi menggunakan GitLab/GitHub'],
    features: ['Academic information', 'Student data access', 'Schedule overview', 'Mobile-first layout'],
  },
  {
    title: 'Agro Modern - BRMP',
    subtitle: 'Inovasi Digital untuk Pertanian Modern (PT Arkatama Multi Solusindo)',
    period: '2025 - 2026',
    description:
      'Aplikasi mobile untuk Pertanian Modern.',
    role: 'Android Implementation',
    tags: ['Flutter', 'Dart', 'GitLab', 'GitHub'],
    accent: 'Modern agriculture app',
    image: '',
    links: [{ label: 'Private Project', href: '' }],
    problem: 'Kebutuhan digitalisasi pertanian modern membutuhkan aplikasi mobile yang mudah digunakan oleh pengguna lapangan.',
    solution: 'Membangun antarmuka aplikasi mobile untuk mendukung kebutuhan informasi dan aktivitas pertanian modern.',
    contribution: ['Mengimplementasikan UI mobile dengan Flutter', 'Membuat struktur tampilan yang clean dan responsif', 'Menyesuaikan kebutuhan fitur dengan arahan project', 'Mengelola perubahan kode melalui Git'],
    features: ['Agriculture information flow', 'Mobile dashboard', 'Simple data presentation', 'Responsive screen layout'],
  },
  {
    title: 'AttendRight',
    subtitle: 'Aplikasi Absensi Magang',
    period: 'Aug 2024 - Dec 2024',
    description:
      'Aplikasi absensi mobile yang memanfaatkan kamera dan lokasi untuk mendukung kebutuhan monitoring pengguna.',
    role: 'Mobile Frontend Developer',
    tags: ['Kotlin', 'Jetpack Compose', 'XML', 'Figma', 'GitHub'],
    accent: 'Attendance with camera and location',
    image: '',
    links: [{ label: 'Proof', href: '' }],
    problem: 'Proses absensi membutuhkan validasi yang lebih kuat agar kehadiran dapat dimonitor dengan lebih akurat.',
    solution: 'Mengembangkan frontend aplikasi absensi mobile dengan dukungan kamera dan lokasi untuk membantu proses monitoring kehadiran.',
    contribution: ['Merancang tampilan dan flow absensi', 'Mengimplementasikan frontend aplikasi mobile', 'Mengerjakan fitur absensi berbasis kamera dan lokasi', 'Menyesuaikan UI berdasarkan kebutuhan pengguna magang'],
    features: ['Camera attendance', 'Location validation', 'Monitoring flow', 'Mobile attendance UI'],
  },
  {
    title: 'IntravelEase',
    subtitle: 'Aplikasi Wisata KMIPN V',
    period: 'Jun 2023 - Aug 2023',
    description:
      'Aplikasi wisata dengan fitur itinerary dan pencarian wisata terdekat, dibangun berdasarkan survey kebutuhan pengguna.',
    role: 'Frontend & Backend Mobile Developer',
    tags: ['Flutter', 'Dart', 'REST API PHP', 'MySQL', 'Figma'],
    accent: 'Tourism itinerary and nearby places',
    image: '',
    links: [{ label: 'GitHub', href: '' }, { label: 'Proof', href: '' }],
    problem: 'Wisatawan membutuhkan cara yang lebih mudah untuk menyusun itinerary dan menemukan destinasi terdekat.',
    solution: 'Membangun aplikasi wisata dengan fitur itinerary dan pencarian wisata terdekat berdasarkan survey kebutuhan pengguna untuk kompetisi KMIPN V.',
    contribution: ['Melakukan survey kebutuhan pengguna', 'Merancang UI/UX aplikasi wisata', 'Mengembangkan frontend mobile dengan Flutter', 'Membangun integrasi backend REST API PHP dan MySQL'],
    features: ['Itinerary planning', 'Nearby destination search', 'Tourism data flow', 'REST API integration'],
  },
  {
    title: 'E-Clinic',
    subtitle: 'Aplikasi Antrian Klinik',
    period: 'Feb 2023 - Sep 2023',
    description:
      'Aplikasi mobile untuk membantu proses antrian klinik secara online melalui implementasi frontend dan backend.',
    role: 'Mobile & Backend Developer',
    tags: ['Flutter', 'Dart', 'REST API PHP', 'MySQL'],
    accent: 'Online clinic queue',
    image: '',
    links: [{ label: 'GitHub', href: '' }],
    problem: 'Antrian klinik manual dapat membuat proses layanan terasa lambat dan kurang praktis bagi pasien.',
    solution: 'Membangun aplikasi mobile untuk membantu proses antrian klinik secara online dengan dukungan frontend dan backend.',
    contribution: ['Mengembangkan tampilan mobile dengan Flutter', 'Membangun backend sederhana berbasis REST API PHP', 'Mengelola data menggunakan MySQL', 'Menyusun alur antrian online'],
    features: ['Online queue flow', 'Patient service support', 'Clinic data handling', 'Backend integration'],
  },
  {
    title: 'Acompstore',
    subtitle: 'Aplikasi Toko Elektronik UMKM',
    period: 'Aug 2022 - Nov 2022',
    description:
      'Aplikasi mobile untuk UMKM toko komputer dan elektronik di Kabupaten Nganjuk berdasarkan survey kebutuhan pengguna.',
    role: 'Mobile Developer',
    tags: ['Java', 'REST API PHP', 'MySQL', 'GitHub'],
    accent: 'MSME electronics store app',
    image: '',
    links: [{ label: 'GitHub', href: '' }],
    problem: 'UMKM toko komputer dan elektronik membutuhkan media digital untuk membantu aktivitas penjualan dan informasi produk.',
    solution: 'Mengembangkan aplikasi mobile untuk toko elektronik di Kabupaten Nganjuk berdasarkan survey kebutuhan pengguna.',
    contribution: ['Melakukan survey kebutuhan pengguna', 'Mengembangkan aplikasi mobile dengan Java', 'Mengintegrasikan REST API PHP dan MySQL', 'Menyusun fitur dasar untuk kebutuhan toko'],
    features: ['Product information', 'MSME business support', 'Mobile storefront', 'Database integration'],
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
  {
    type: 'Award',
    title: 'Juara III Aplikasi Terbaik',
    issuer: 'TIF Exhibition Politeknik Negeri Jember',
    detail: 'Majukan Desa & UMKM dengan Teknologi',
  },
  {
    type: 'Award',
    title: 'Juara Harapan Cipta Inovasi',
    issuer: 'KMIPN V',
    detail: 'Kompetisi Mahasiswa Informatika Politeknik Nasional',
  },
  {
    type: 'Certification',
    title: 'Web Developer',
    issuer: 'Politeknik Negeri Jember',
    detail: 'UX design, OOP, SQL, and integrated database',
  },
  {
    type: 'Certification',
    title: 'Dart & Flutter',
    issuer: 'Dicoding',
    detail: 'Dart fundamentals, Flutter basics, and deployment',
  },
]

const socials = [
  { name: 'GitHub', href: 'https://github.com/Jizzyyy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'GitLab', href: 'https://gitlab.com/Jizzyyy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/naufal-kadhafi-5763711ab/', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' },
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
      problem: 'Users often struggle to estimate food calories practically from the portions they eat every day.',
      solution: 'Built an Android app with a camera flow to capture food and integrated a Python-based detection process so calorie estimates can be shown to users.',
      contribution: ['Designed the mobile UI/UX in Figma', 'Implemented the Android interface with Kotlin and Jetpack Compose', 'Integrated the camera feature with the food detection process', 'Kept the capture-to-result experience simple for users'],
      features: ['Camera-based food capture', 'Food recognition flow', 'Calorie estimation result', 'Clean mobile interface'],
    },
    'Siakad Polbangtan Malang': {
      subtitle: 'Mobile Academic System (PT Arkatama Multi Solusindo)',
      description: 'A mobile app for student academic management, including grades, schedules, and academic information.',
      role: 'Android Implementation',
      problem: 'Students need easier mobile access to important academic information.',
      solution: 'Developed a mobile academic system that presents class, grade, schedule, and other academic information in a concise interface.',
      contribution: ['Implemented the mobile interface with Flutter', 'Built UI components for academic data', 'Adjusted the app flow to client needs', 'Collaborated through GitLab/GitHub'],
      features: ['Academic information', 'Student data access', 'Schedule overview', 'Mobile-first layout'],
    },
    'Agro Modern - BRMP': {
      subtitle: 'Digital Innovation for Modern Agriculture (PT Arkatama Multi Solusindo)',
      description: 'A mobile application designed to support modern agriculture needs.',
      role: 'Android Implementation',
      problem: 'Modern agriculture digitalization needs a mobile app that is easy for field users to use.',
      solution: 'Built a mobile application interface to support information and activity needs in modern agriculture.',
      contribution: ['Implemented the mobile UI with Flutter', 'Created clean and responsive screen structures', 'Adjusted feature needs based on project direction', 'Managed code changes with Git'],
      features: ['Agriculture information flow', 'Mobile dashboard', 'Simple data presentation', 'Responsive screen layout'],
    },
    AttendRight: {
      subtitle: 'Internship Attendance App',
      description: 'A mobile attendance app using camera and location features to support user monitoring needs.',
      role: 'Mobile Frontend Developer',
      problem: 'Attendance processes need stronger validation so presence can be monitored more accurately.',
      solution: 'Developed the frontend of a mobile attendance app with camera and location support for attendance monitoring.',
      contribution: ['Designed the attendance UI and flow', 'Implemented the mobile app frontend', 'Worked on camera and location-based attendance features', 'Adjusted the UI based on internship user needs'],
      features: ['Camera attendance', 'Location validation', 'Monitoring flow', 'Mobile attendance UI'],
    },
    IntravelEase: {
      subtitle: 'KMIPN V Tourism App',
      description: 'A tourism app with itinerary and nearby destination search features, built from user needs research.',
      role: 'Frontend & Backend Mobile Developer',
      problem: 'Travelers need an easier way to arrange itineraries and find nearby destinations.',
      solution: 'Built a tourism app with itinerary and nearby destination search features based on user needs research for KMIPN V.',
      contribution: ['Conducted user needs research', 'Designed the tourism app UI/UX', 'Developed the mobile frontend with Flutter', 'Built backend integration with REST API PHP and MySQL'],
      features: ['Itinerary planning', 'Nearby destination search', 'Tourism data flow', 'REST API integration'],
    },
    'E-Clinic': {
      subtitle: 'Clinic Queue App',
      description: 'A mobile app that helps clinics manage online queue processes through frontend and backend implementation.',
      role: 'Mobile & Backend Developer',
      problem: 'Manual clinic queues can make the service process feel slow and less practical for patients.',
      solution: 'Built a mobile app to support online clinic queue processes with frontend and backend implementation.',
      contribution: ['Developed the mobile interface with Flutter', 'Built a simple REST API PHP backend', 'Managed data with MySQL', 'Designed the online queue flow'],
      features: ['Online queue flow', 'Patient service support', 'Clinic data handling', 'Backend integration'],
    },
    Acompstore: {
      subtitle: 'MSME Electronics Store App',
      description: 'A mobile app for a computer and electronics MSME in Nganjuk Regency, developed from user needs research.',
      role: 'Mobile Developer',
      problem: 'A computer and electronics MSME needed a digital channel to support sales activities and product information.',
      solution: 'Developed a mobile app for an electronics store in Nganjuk Regency based on user needs research.',
      contribution: ['Conducted user needs research', 'Developed the mobile app with Java', 'Integrated REST API PHP and MySQL', 'Built basic store-related features'],
      features: ['Product information', 'MSME business support', 'Mobile storefront', 'Database integration'],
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
    availability: 'Tersedia untuk peluang baru.',
    heroCta: 'Lihat Proyek',
    cvCta: 'Download CV',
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
    projectHint: 'Klik untuk lihat showcase',
    modalEyebrow: 'PROJECT SHOWCASE',
    modalOverview: 'Overview',
    modalProblem: 'Problem',
    modalSolution: 'Solution',
    modalRole: 'Kontribusi Saya',
    modalFeatures: 'Fitur Utama',
    modalTech: 'Tech Stack',
    modalLinks: 'Link Project',
    linkUnavailable: 'Belum tersedia',
    modalClose: 'Tutup',
    highlightsEyebrow: 'REKOGNISI',
    highlightsTitle: 'Awards & Certifications.',
    contactEyebrow: 'KONTAK',
    contactTitle: 'Mari Bangun Sesuatu yang Berguna.',
    contactIntro:
      'Tertarik berdiskusi tentang aplikasi mobile, UI/UX, atau peluang kerja sama? Saya terbuka untuk project baru dan kolaborasi pengembangan aplikasi Android.',
    contactCv: 'Butuh versi formal profil saya? Unduh CV untuk melihat ringkasan lengkap pengalaman, pendidikan, dan sertifikasi.',
    footer: 'Android Developer berbasis di Nganjuk, Indonesia.',
  },
  en: {
    nav: ['Home', 'Introduction', 'Journey', 'Projects', 'Contact'],
    flag: '🇬🇧 EN',
    heroSubline:
      'A Bachelor of Applied Informatics graduate focused on building clean, responsive, and user-friendly Android and multiplatform mobile applications.',
    availability: 'Available for new opportunities.',
    heroCta: 'View Projects',
    cvCta: 'Download CV',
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
    projectHint: 'Click to view showcase',
    modalEyebrow: 'PROJECT SHOWCASE',
    modalOverview: 'Overview',
    modalProblem: 'Problem',
    modalSolution: 'Solution',
    modalRole: 'My Contribution',
    modalFeatures: 'Key Features',
    modalTech: 'Tech Stack',
    modalLinks: 'Project Links',
    linkUnavailable: 'Not available yet',
    modalClose: 'Close',
    highlightsEyebrow: 'RECOGNITION',
    highlightsTitle: 'Awards & Certifications.',
    contactEyebrow: 'CONNECT',
    contactTitle: 'Let’s Build Something Useful.',
    contactIntro:
      'Interested in discussing mobile apps, UI/UX, or collaboration opportunities? I am open to new projects and Android app development collaborations.',
    contactCv: 'Need the formal version of my profile? Download my CV to see the complete summary of my experience, education, and certifications.',
    footer: 'Android Developer based in Nganjuk, Indonesia.',
  },
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light')
  const [language, setLanguage] = useState(() => localStorage.getItem('language') || 'id')
  const [isSwitching, setIsSwitching] = useState(false)
  const [selectedProject, setSelectedProject] = useState(null)
  const t = copy[language]

  const getProjectCopy = (project) => ({
    subtitle: language === 'en' ? projectText.en[project.title].subtitle : project.subtitle,
    description: language === 'en' ? projectText.en[project.title].description : project.description,
    role: language === 'en' ? projectText.en[project.title].role : project.role,
    problem: language === 'en' ? projectText.en[project.title].problem : project.problem,
    solution: language === 'en' ? projectText.en[project.title].solution : project.solution,
    contribution: language === 'en' ? projectText.en[project.title].contribution : project.contribution,
    features: language === 'en' ? projectText.en[project.title].features : project.features,
  })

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
    if (!selectedProject) {
      document.body.style.overflow = ''
      return undefined
    }

    document.body.style.overflow = 'hidden'

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setSelectedProject(null)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      document.body.style.overflow = ''
      window.removeEventListener('keydown', handleEscape)
    }
  }, [selectedProject])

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
            <p className="availability-note">
              <span className="availability-dot" aria-hidden="true"></span>
              {t.availability}
            </p>
            <div className="hero-meta" aria-label="Profile details">
              <span>{profile.location}</span>
              <span>{profile.email}</span>
            </div>
            <div className="hero-actions">
              <a className="button primary" href="#projects">
                {t.heroCta}
              </a>
              <a className="button soft" href={profile.cvUrl} download>
                {t.cvCta}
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
                <span className="stack-category">{item.description[language]}</span>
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
              (() => {
                const detail = getProjectCopy(project)

                return (
                  <button
                    key={project.title}
                    type="button"
                    className={`project-feature-card ${index === 0 ? 'featured' : ''}`}
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Open ${project.title} project showcase`}
                  >
                    <div className="project-thumbnail" aria-hidden="true">
                      {project.image ? <img src={project.image} alt="" /> : <span>{String(index + 1).padStart(2, '0')}</span>}
                    </div>
                    <div className="project-copy">
                      <p className="project-period">{project.period}</p>
                      <h3>{project.title}</h3>
                      <p className="project-subtitle">{detail.subtitle}</p>
                      <p>{detail.description}</p>
                      <strong>{detail.role}</strong>
                      <span className="project-hint">{t.projectHint} →</span>
                      <div className="tag-list">
                        {project.tags.map((tag) => (
                          <span key={tag} className="tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </button>
                )
              })()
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
              <article key={item.title} className="highlight-item">
                <span>{item.type}</span>
                <h3>{item.title}</h3>
                <strong>{item.issuer}</strong>
                <p>{item.detail}</p>
              </article>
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
            <a className="button soft" href={profile.cvUrl} download>
              {t.cvCta}
            </a>
            <p className="contact-cv-note">{t.contactCv}</p>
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

      {selectedProject && (() => {
        const detail = getProjectCopy(selectedProject)

        return (
          <div className="project-modal" role="dialog" aria-modal="true" aria-labelledby="project-modal-title">
            <button className="project-modal-backdrop" type="button" onClick={() => setSelectedProject(null)} aria-label={t.modalClose}></button>
            <div className="project-modal-panel">
              <button className="project-modal-close" type="button" onClick={() => setSelectedProject(null)}>
                {t.modalClose}
              </button>
              <div className="project-modal-visual" aria-hidden="true">
                <div className={selectedProject.image ? 'showcase-phone has-image' : 'showcase-phone'}>
                  {selectedProject.image ? (
                    <img src={selectedProject.image} alt="" />
                  ) : (
                    <>
                      <span>{selectedProject.title.slice(0, 2).toUpperCase()}</span>
                      <small>{selectedProject.accent}</small>
                    </>
                  )}
                </div>
              </div>
              <div className="project-modal-content">
                <p className="eyebrow">{t.modalEyebrow}</p>
                <h2 id="project-modal-title">{selectedProject.title}</h2>
                <p className="project-subtitle">{detail.subtitle}</p>
                <div className="modal-meta">
                  <span>{selectedProject.period}</span>
                  <span>{detail.role}</span>
                </div>

                <div className="modal-section">
                  <h3>{t.modalOverview}</h3>
                  <p>{detail.description}</p>
                </div>
                <div className="modal-two-column">
                  <div className="modal-section">
                    <h3>{t.modalProblem}</h3>
                    <p>{detail.problem}</p>
                  </div>
                  <div className="modal-section">
                    <h3>{t.modalSolution}</h3>
                    <p>{detail.solution}</p>
                  </div>
                </div>
                <div className="modal-section">
                  <h3>{t.modalRole}</h3>
                  <ul>
                    {detail.contribution.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
                <div className="modal-two-column">
                  <div className="modal-section">
                    <h3>{t.modalFeatures}</h3>
                    <div className="tag-list">
                      {detail.features.map((feature) => (
                        <span key={feature} className="tag">{feature}</span>
                      ))}
                    </div>
                  </div>
                  <div className="modal-section">
                    <h3>{t.modalTech}</h3>
                    <div className="tag-list">
                      {selectedProject.tags.map((tag) => (
                        <span key={tag} className="tag">{tag}</span>
                      ))}
                    </div>
                  </div>
                </div>
                <div className="modal-section">
                  <h3>{t.modalLinks}</h3>
                  <div className="project-link-list">
                    {selectedProject.links.map((link) => (
                      link.href ? (
                        <a key={link.label} href={link.href} target="_blank" rel="noreferrer">
                          {link.label} →
                        </a>
                      ) : (
                        <span key={link.label}>{link.label}: {t.linkUnavailable}</span>
                      )
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      })()}

      <footer className="site-footer">
        <p>© 2026 Naufal Kadhafi. {t.footer}</p>
      </footer>
    </div>
  )
}

export default App
