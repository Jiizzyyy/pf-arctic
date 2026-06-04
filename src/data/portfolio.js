// ─── Profile ────────────────────────────────────────────────────────────────
export const profile = {
  name: 'Naufal Kadhafi',
  role: 'Android Developer',
  location: 'Indonesia',
  email: 'kadhafinaufal2@gmail.com',
  phone: '+62813-3379-3691',
  cvUrl: '/cv-naufal-kadhafi.pdf',
}

// ─── Skills ─────────────────────────────────────────────────────────────────
export const skills = [
  'Kotlin', 'Jetpack Compose', 'Flutter', 'Dart',
  'Java', 'XML', 'Python', 'PHP', 'MySQL', 'Figma', 'GitHub', 'C++',
]

// ─── Capabilities ───────────────────────────────────────────────────────────
export const capabilities = [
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

// ─── Projects ────────────────────────────────────────────────────────────────
export const projects = [
  {
    title: 'CaloryApp',
    period: 'Feb 2025 – Jun 2025',
    accent: 'AI calorie detection',
    gallery: [
      '/project-assets/caloryapp/Home%20Screen.png',
      '/project-assets/caloryapp/On%20Boarding%20Screen%203.png',
      '/project-assets/caloryapp/Group%20339.png'
    ],
    tags: ['Kotlin', 'Jetpack Compose', 'Python', 'Figma'],
    links: [{ label: 'GitHub', href: '' }, { label: 'Proof', href: '' }],
    id: {
      subtitle: 'Aplikasi Deteksi Kalori',
      role: 'Mobile UI/UX & Android Implementation',
      description: 'Aplikasi mobile untuk estimasi kalori makanan melalui fitur kamera dengan integrasi Python untuk proses deteksi makanan.',
      problem: 'Pengguna sering kesulitan memperkirakan kalori makanan secara praktis dari porsi yang dikonsumsi sehari-hari.',
      solution: 'Membangun aplikasi Android dengan alur kamera untuk menangkap makanan, lalu mengintegrasikan proses deteksi berbasis Python.',
      contribution: ['Merancang UI/UX aplikasi mobile di Figma', 'Mengimplementasikan antarmuka Android dengan Kotlin dan Jetpack Compose', 'Mengintegrasikan fitur kamera dengan proses deteksi makanan', 'Menyusun pengalaman pengguna agar proses capture sampai hasil tetap sederhana'],
      features: ['Camera-based food capture', 'Food recognition flow', 'Calorie estimation result', 'Clean mobile interface'],
    },
    en: {
      subtitle: 'Calorie Detection App',
      role: 'Mobile UI/UX & Android Implementation',
      description: 'A mobile app for estimating food calories through a camera feature integrated with Python-based food detection.',
      problem: 'Users often struggle to estimate food calories practically from the portions they eat every day.',
      solution: 'Built an Android app with a camera flow to capture food and integrated a Python-based detection process.',
      contribution: ['Designed the mobile UI/UX in Figma', 'Implemented the Android interface with Kotlin and Jetpack Compose', 'Integrated the camera feature with the food detection process', 'Kept the capture-to-result experience simple for users'],
      features: ['Camera-based food capture', 'Food recognition flow', 'Calorie estimation result', 'Clean mobile interface'],
    },
  },
  {
    title: 'Siakad Polbangtan Malang',
    period: '2025 – 2026',
    accent: 'Academic mobile system',
    gallery: [
      '/project-assets/siakadpolbangtan/beranda.png',
      '/project-assets/siakadpolbangtan/intro%20screen%20%232.png'
    ],
    tags: ['Flutter', 'Dart', 'GitLab', 'GitHub'],
    links: [{ label: 'Private Project', href: '' }],
    id: {
      subtitle: 'Sistem Akademik Mobile',
      role: 'Android Implementation',
      description: 'Aplikasi mobile untuk manajemen akademik mahasiswa, mencakup nilai, jadwal, dan informasi akademik lainnya.',
      problem: 'Mahasiswa membutuhkan akses akademik yang lebih mudah melalui perangkat mobile.',
      solution: 'Mengembangkan aplikasi mobile sistem akademik yang menyajikan informasi perkuliahan dan nilai dalam tampilan yang ringkas.',
      contribution: ['Mengimplementasikan tampilan mobile dengan Flutter', 'Menyusun komponen UI untuk data akademik', 'Menyesuaikan flow aplikasi dengan kebutuhan client', 'Berkoordinasi menggunakan GitLab/GitHub'],
      features: ['Academic information', 'Student data access', 'Schedule overview', 'Mobile-first layout'],
    },
    en: {
      subtitle: 'Mobile Academic System',
      role: 'Android Implementation',
      description: 'A mobile app for student academic management, including grades, schedules, and academic information.',
      problem: 'Students need easier mobile access to important academic information.',
      solution: 'Developed a mobile academic system that presents class, grade, and schedule information in a concise interface.',
      contribution: ['Implemented the mobile interface with Flutter', 'Built UI components for academic data', 'Adjusted the app flow to client needs', 'Collaborated through GitLab/GitHub'],
      features: ['Academic information', 'Student data access', 'Schedule overview', 'Mobile-first layout'],
    },
  },
  {
    title: 'Agro Modern – BRMP',
    period: '2025 – 2026',
    accent: 'Modern agriculture app',
    gallery: [
      '/project-assets/agromodern/iphone%20air%20(10).png',
      '/project-assets/agromodern/iphone%20air%20(11).png',
      '/project-assets/agromodern/iphone%20air%20(12).png',
      '/project-assets/agromodern/iphone%20air%20(4).png'
    ],
    tags: ['Flutter', 'Dart', 'GitLab', 'GitHub'],
    links: [{ label: 'Private Project', href: '' }],
    id: {
      subtitle: 'Inovasi Digital untuk Pertanian Modern',
      role: 'Android Implementation',
      description: 'Aplikasi mobile untuk mendukung kebutuhan informasi dan aktivitas Pertanian Modern.',
      problem: 'Kebutuhan digitalisasi pertanian modern membutuhkan aplikasi mobile yang mudah digunakan pengguna lapangan.',
      solution: 'Membangun antarmuka aplikasi mobile untuk mendukung kebutuhan informasi dan aktivitas pertanian modern.',
      contribution: ['Mengimplementasikan UI mobile dengan Flutter', 'Membuat struktur tampilan yang clean dan responsif', 'Menyesuaikan kebutuhan fitur dengan arahan project', 'Mengelola perubahan kode melalui Git'],
      features: ['Agriculture information flow', 'Mobile dashboard', 'Simple data presentation', 'Responsive screen layout'],
    },
    en: {
      subtitle: 'Digital Innovation for Modern Agriculture',
      role: 'Android Implementation',
      description: 'A mobile application designed to support information and activity needs in modern agriculture.',
      problem: 'Modern agriculture digitalization needs a mobile app that is easy for field users to use.',
      solution: 'Built a mobile application interface to support information and activity needs in modern agriculture.',
      contribution: ['Implemented the mobile UI with Flutter', 'Created clean and responsive screen structures', 'Adjusted feature needs based on project direction', 'Managed code changes with Git'],
      features: ['Agriculture information flow', 'Mobile dashboard', 'Simple data presentation', 'Responsive screen layout'],
    },
  },
  {
    title: 'AttendRight',
    period: 'Aug 2024 – Dec 2024',
    accent: 'Attendance with camera and location',
    gallery: [
      '/project-assets/attendright/Splash%20screen%20(1).png',
      '/project-assets/attendright/Clock%20In.png',
      '/project-assets/attendright/Final%20Clock%20In.png',
      '/project-assets/attendright/Location%20is%20true.png'
    ],
    tags: ['Kotlin', 'Jetpack Compose', 'XML', 'Figma'],
    links: [{ label: 'Proof', href: '' }],
    id: {
      subtitle: 'Aplikasi Absensi Magang',
      role: 'Mobile Frontend Developer',
      description: 'Aplikasi absensi mobile yang memanfaatkan kamera dan lokasi untuk mendukung kebutuhan monitoring pengguna.',
      problem: 'Proses absensi membutuhkan validasi yang lebih kuat agar kehadiran dapat dimonitor dengan lebih akurat.',
      solution: 'Mengembangkan frontend aplikasi absensi mobile dengan dukungan kamera dan lokasi untuk membantu proses monitoring kehadiran.',
      contribution: ['Merancang tampilan dan flow absensi', 'Mengimplementasikan frontend aplikasi mobile', 'Mengerjakan fitur absensi berbasis kamera dan lokasi', 'Menyesuaikan UI berdasarkan kebutuhan pengguna magang'],
      features: ['Camera attendance', 'Location validation', 'Monitoring flow', 'Mobile attendance UI'],
    },
    en: {
      subtitle: 'Internship Attendance App',
      role: 'Mobile Frontend Developer',
      description: 'A mobile attendance app using camera and location features to support user monitoring needs.',
      problem: 'Attendance processes need stronger validation so presence can be monitored more accurately.',
      solution: 'Developed the frontend of a mobile attendance app with camera and location support for attendance monitoring.',
      contribution: ['Designed the attendance UI and flow', 'Implemented the mobile app frontend', 'Worked on camera and location-based attendance features', 'Adjusted the UI based on internship user needs'],
      features: ['Camera attendance', 'Location validation', 'Monitoring flow', 'Mobile attendance UI'],
    },
  },
  {
    title: 'IntravelEase',
    period: 'Jun 2023 – Aug 2023',
    accent: 'Tourism itinerary and nearby places',
    gallery: [
      '/project-assets/intravelease/5%20-%20Home%20Screen.jpg',
      '/project-assets/intravelease/1%20-%20Lock%20Screen.jpg',
      '/project-assets/intravelease/9%20-%20Jadwal%20Saya.png',
      '/project-assets/intravelease/8%20-%20Scheduling%20Screen.png'
    ],
    tags: ['Flutter', 'Dart', 'REST API PHP', 'MySQL', 'Figma'],
    links: [{ label: 'GitHub', href: '' }, { label: 'Proof', href: '' }],
    id: {
      subtitle: 'Aplikasi Wisata KMIPN V',
      role: 'Frontend & Backend Mobile Developer',
      description: 'Aplikasi wisata dengan fitur itinerary dan pencarian wisata terdekat, dibangun berdasarkan survey kebutuhan pengguna.',
      problem: 'Wisatawan membutuhkan cara yang lebih mudah untuk menyusun itinerary dan menemukan destinasi terdekat.',
      solution: 'Membangun aplikasi wisata dengan fitur itinerary dan pencarian wisata terdekat berdasarkan survey kebutuhan pengguna untuk KMIPN V.',
      contribution: ['Melakukan survey kebutuhan pengguna', 'Merancang UI/UX aplikasi wisata', 'Mengembangkan frontend mobile dengan Flutter', 'Membangun integrasi backend REST API PHP dan MySQL'],
      features: ['Itinerary planning', 'Nearby destination search', 'Tourism data flow', 'REST API integration'],
    },
    en: {
      subtitle: 'KMIPN V Tourism App',
      role: 'Frontend & Backend Mobile Developer',
      description: 'A tourism app with itinerary and nearby destination search features, built from user needs research.',
      problem: 'Travelers need an easier way to arrange itineraries and find nearby destinations.',
      solution: 'Built a tourism app with itinerary and nearby destination search features based on user needs research for KMIPN V.',
      contribution: ['Conducted user needs research', 'Designed the tourism app UI/UX', 'Developed the mobile frontend with Flutter', 'Built backend integration with REST API PHP and MySQL'],
      features: ['Itinerary planning', 'Nearby destination search', 'Tourism data flow', 'REST API integration'],
    },
  },
]

// ─── Journey ─────────────────────────────────────────────────────────────────
export const journey = [
  {
    role: 'Mobile Flutter Developer',
    company: 'PT Arkatama Multi Solusindo',
    period: '2025 – 2026',
    type: 'Experience',
    detail: {
      id: 'Mengembangkan dan memelihara aplikasi mobile menggunakan Flutter untuk kebutuhan klien.',
      en: 'Developed and maintained mobile applications using Flutter for client needs.',
    },
  },
  {
    role: 'Sarjana Terapan Teknik Informatika',
    company: 'Politeknik Negeri Jember',
    period: '2021 – 2025',
    type: 'Education',
    detail: {
      id: 'IPK 3.81/4.00. Fokus pada algoritma, struktur data, HCI, dan mobile application workshop.',
      en: 'GPA 3.81/4.00. Focused on algorithms, data structures, HCI, and mobile application workshops.',
    },
  },
  {
    role: 'Mobile Developer Intern',
    company: 'PT Otak Kanan',
    period: 'Aug 2024 – Dec 2024',
    type: 'Experience',
    detail: {
      id: 'Mengimplementasikan frontend aplikasi absensi mobile dengan fitur kamera dan lokasi.',
      en: 'Implemented the frontend of a mobile attendance app with camera and location features.',
    },
  },
  {
    role: 'Cipta Inovasi Finalist',
    company: 'KMIPN V – IntravelEase',
    period: 'Jun 2023 – Aug 2023',
    type: 'Achievement',
    detail: {
      id: 'Merancang solusi wisata berbasis mobile dan meraih Juara Harapan kategori Cipta Inovasi.',
      en: 'Designed a mobile tourism solution and received Honorable Mention in the Innovation Creation category.',
    },
  },
  {
    role: 'MIPA Student',
    company: 'SMAN 1 Kertosono',
    period: '2018 – 2021',
    type: 'Education',
    detail: {
      id: 'Membangun dasar logika, sains, dan problem solving sebelum melanjutkan ke Teknik Informatika.',
      en: 'Built a foundation in logic, science, and problem solving before continuing to Informatics Engineering.',
    },
  },
]

// ─── Highlights ───────────────────────────────────────────────────────────────
export const highlights = [
  {
    type: 'Award',
    title: 'Juara III Aplikasi Terbaik',
    issuer: 'TIF Exhibition – Politeknik Negeri Jember',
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

// ─── Socials ──────────────────────────────────────────────────────────────────
export const socials = [
  { name: 'GitHub', href: 'https://github.com/Jizzyyy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg' },
  { name: 'GitLab', href: 'https://gitlab.com/Jizzyyy', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/gitlab/gitlab-original.svg' },
  { name: 'LinkedIn', href: 'https://www.linkedin.com/in/naufal-kadhafi-5763711ab/', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linkedin/linkedin-original.svg' },
  { name: 'Email', href: 'mailto:kadhafinaufal2@gmail.com', icon: 'https://www.gstatic.com/images/icons/material/product/2x/gmail_48dp.png' },
]
