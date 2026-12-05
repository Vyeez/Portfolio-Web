export const PROFILE = {
  name: 'Yoga Cipta Pratama',
  firstName: 'Yoga',
  lastName: 'Cipta Pratama',
  roles: [
    'Junior Developer',
    'Tech Enthusiast',
    'Multimedia Student',
    'UI/UX Crafter',
  ],
  tagline:
    'Saya merancang antarmuka web modern dan merekam cerita lewat film pendek serta dokumentasi kegiatan.',
  location: 'Jakarta, Indonesia',
  email: 'ciptapratamayoga12@gmail.com',
  avatarUrl: '/profile.jpg',
  bio: 'Saya adalah mahasiswa D4 Teknologi Rekayasa Multimedia di Politeknik Negeri Media Kreatif, Jakarta. Saya memiliki ketertarikan mendalam pada pengembangan web modern, animasi antarmuka yang halus, desain multimedia, serta produksi film pendek dan dokumentasi.',
};

export const STATS = [
  {
    id: 'projects',
    value: 10,
    suffix: '+',
    label: 'Projects Selesai',
    description: 'Web, film & multimedia',
  },
  {
    id: 'events',
    value: 5,
    suffix: '+',
    label: 'Event & Pameran',
    description: 'Kepanitiaan & dokumentasi',
  },
  {
    id: 'tech',
    value: 12,
    suffix: '+',
    label: 'Tech & Tools',
    description: 'Web & multimedia stack',
  },
  {
    id: 'commits',
    value: 300,
    suffix: '+',
    label: 'Git Commits',
    description: 'Eksplorasi & proyek',
  },
];

export const EDUCATION = [
  {
    period: 'Sekarang',
    title: 'D4 Teknologi Rekayasa Multimedia',
    institution: 'Politeknik Negeri Media Kreatif, Jakarta',
    description:
      'Mempelajari pengembangan web, desain antarmuka, produksi multimedia interaktif, serta manajemen proyek kreatif digital.',
    badge: 'Mahasiswa Aktif',
  },
  {
    period: 'Pendidikan Menengah',
    title: 'Madrasah Aliyah Al-Hamid',
    institution: 'Pondok Pesantren Al-Hamid, Jakarta',
    description:
      'Aktif dalam kegiatan organisasi, tim Documentation Squad, serta dua kali terlibat dalam kepanitiaan festival tahunan ALFEST.',
    badge: 'Documentation Squad',
  },
];

export const EXPERIENCE = [
  {
    period: 'Pameran Kampus',
    title: 'Multimedia Exhibition',
    company: 'Politeknik Negeri Media Kreatif',
    image: '/assets/multimedia-exhibition.jpg',
    description:
      'Pameran karya dan pertunjukan dalam agenda tahunan mahasiswa Teknologi Rekayasa Multimedia.',
    highlights: ['Pameran Karya', 'Multimedia', 'Event Kampus'],
  },
  {
    period: 'Dokumentasi',
    title: 'Tim Dokumentasi ROAN',
    company: 'Bersama Kementerian Agama',
    image: '/assets/roan.jpg',
    description:
      'Bagian dari tim dokumentasi kegiatan ROAN bersama Kementerian Agama, mengabadikan momen penting acara.',
    highlights: ['Dokumentasi', 'Fotografi', 'Videografi'],
  },
  {
    period: 'Kepanitiaan',
    title: 'ALFEST (Al-Hamid Festival)',
    company: 'MA Al-Hamid Jakarta',
    image: '/assets/alfest.jpg',
    description:
      'Dua kali terlibat dalam kepanitiaan festival tahunan MA Al-Hamid, berkontribusi dalam penyelenggaraan dan media acara.',
    highlights: ['Kepanitiaan', 'Festival', 'Kreatif'],
  },
];

export const PROJECTS = [
  {
    id: 1,
    title: 'Mantan Tea',
    category: 'Web / UMKM',
    image: '/assets/mantan-tea.jpg',
    description:
      'Menu, harga, dan lokasi gerai dalam satu halaman untuk UMKM minuman Mantan Tea.',
    detail:
      'Saya menyusun kartu produk dengan ukuran yang sama agar pembeli mudah membandingkan varian dan harga. Setelah katalog, dua peta membantu pengunjung memilih gerai yang ingin didatangi.',
    tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Web'],
    gradient: 'from-[#2c67ed]/40 via-indigo-900/40 to-[#060b19]',
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 2,
    title: 'WikiMedia',
    category: 'Web / Aplikasi Artikel',
    image: '/assets/wikimedia.jpg',
    description:
      'Aplikasi artikel berbasis PHP dan MySQL dengan dua jalan masuk bagi pembaca, lewat pencarian atau pilihan topik.',
    detail:
      'Pembaca dapat mencari artikel dengan kata kunci, lalu membuka halaman detailnya. Data artikel yang sebelumnya tersimpan dalam JSON dipindahkan ke MySQL. Lewat panel admin, pengelola bisa menambah, menyunting, dan menghapus artikel.',
    tech: ['PHP', 'MySQL', 'HTML/CSS', 'Admin Panel'],
    gradient: 'from-cyan-500/30 via-[#2c67ed]/35 to-[#060b19]',
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    featured: true,
  },
  {
    id: 3,
    title: 'Al Hamid Short Movie',
    category: 'Film / Documentation Squad',
    image: '/assets/al-hamid.jpg',
    description:
      'Film pendek tentang kehidupan di lingkungan Pondok Pesantren Al-Hamid, Jakarta.',
    detail:
      'Film ini dibuat bersama Documentation Squad semasa saya menempuh pendidikan di Pondok Pesantren Al-Hamid. Kehidupan di lingkungan pesantren menjadi sudut pandang cerita kami.',
    tech: ['Short Movie', 'Directing', 'Video Editing', 'Storytelling'],
    gradient: 'from-blue-600/35 via-violet-900/35 to-[#060b19]',
    liveUrl: 'https://github.com',
    githubUrl: 'https://github.com',
    featured: false,
  },
];

export const CERTIFICATES = [
  {
    id: 1,
    title: 'Belajar Membuat Aplikasi Web dengan React',
    issuer: 'Dicoding Indonesia',
    date: '2025',
    credentialId: 'DCD-REACT-88412',
    description:
      'Membangun Single Page Application (SPA) dengan React Hooks, manajemen state, dan konsumsi RESTful API.',
  },
  {
    id: 2,
    title: 'Responsive Web Design & Modern CSS',
    issuer: 'freeCodeCamp',
    date: '2024',
    credentialId: 'FCC-RWD-55109',
    description:
      'Menyelesaikan kurikulum layout CSS Grid, Flexbox, aksesibilitas web, dan desain responsif.',
  },
  {
    id: 3,
    title: 'JavaScript Algorithms & Data Structures',
    issuer: 'freeCodeCamp',
    date: '2024',
    credentialId: 'FCC-JS-33214',
    description:
      'Pemahaman mendalam tentang ES6+, pemrograman fungsional, OOP, dan struktur data dasar.',
  },
];

export const TECH_STACK = [
  { name: 'React', category: 'Frontend', level: 85, symbol: 'Re' },
  { name: 'JavaScript (ES6+)', category: 'Language', level: 86, symbol: 'JS' },
  { name: 'Tailwind CSS', category: 'Styling', level: 92, symbol: 'TW' },
  { name: 'Framer Motion', category: 'Animation', level: 82, symbol: 'FM' },
  { name: 'HTML5 & CSS3', category: 'Frontend', level: 95, symbol: 'HC' },
  { name: 'PHP', category: 'Backend', level: 78, symbol: 'PH' },
  { name: 'MySQL', category: 'Database', level: 80, symbol: 'MY' },
  { name: 'Git & GitHub', category: 'Tools', level: 85, symbol: 'GT' },
  { name: 'Figma', category: 'UI/UX Design', level: 84, symbol: 'FG' },
  { name: 'Premiere Pro', category: 'Multimedia', level: 88, symbol: 'PR' },
  { name: 'After Effects', category: 'Motion', level: 76, symbol: 'AE' },
  { name: 'Vite', category: 'Build Tool', level: 85, symbol: 'VT' },
];
