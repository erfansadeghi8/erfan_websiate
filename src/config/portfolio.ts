export interface ApkReleaseInfo {
  version: string;
  fileSize: string;
  releaseDate: string;
  /**
   * Direct GitHub Releases asset URL for the compiled release APK.
   * Keep `null` until the APK is actually uploaded to GitHub Releases.
   */
  downloadUrl: string | null;
  statusNote: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  features: string[];
  githubUrl: string | null;
  githubPlaceholderNote?: string;
  iconUrl: string | null;
  screenshotUrl: string | null;
  accentFrom: string;
  accentTo: string;
  apk: ApkReleaseInfo;
}

export interface SkillItem {
  name: string;
  category: 'Mobile' | 'Backend' | 'Frontend' | 'Tools';
  level: string;
  accent: string;
}

export interface ContactItem {
  id: string;
  label: string;
  value: string;
  href: string | null;
  placeholder: string;
  isConfigured: boolean;
  copyable?: boolean;
}

export const PORTFOLIO_CONFIG = {
  /**
   * Final public URL after GitHub Pages deployment.
   * Used by the QR Code generator and Open Graph metadata.
   */
  publicUrl: import.meta.env.VITE_SITE_URL || 'https://erfan-websiate.pages.dev/',

  personal: {
    name: 'Erfan Sadeghi',
    role: 'Software Developer | Flutter Developer',
    education: 'Computer Engineering Student',
    phone: '09375351234',
    email: 'imerfansadeghii@gmail.com',
    githubUsername: 'erfansadeghi8',
    githubUrl: 'https://github.com/erfansadeghi8',
    linkedinUrl: 'https://www.linkedin.com/in/erfan-sadeghi-dev',
    telegramUrl: 'https://t.me/imerfansadeghi',
    whatsappUrl: 'https://wa.me/989375351234',
    /**
     * Place your profile photo in `public/images/profile.jpg` (or `src/assets/images/`)
     * and set `profileImageUrl: '/images/profile.jpg'`.
     */
    profileImageUrl: '/images/profile.jpg' as string | null,
    heroDescription:
      'Computer Engineering student and Flutter developer building practical cross-platform mobile apps, Node.js backends, and modern React web interfaces.',
    aboutParagraphs: [
      'I am a Computer Engineering student interested in software development and building useful applications. My main focus is mobile application development with Flutter, and I also work with Node.js for backend development and React for web development.',
      'I enjoy learning new technologies, solving programming challenges, and building practical software projects. My goal is to work in a professional software development team and create useful applications that solve real-world problems.',
    ],
    interests: [
      'Mobile application development (Flutter)',
      'Backend development (Node.js)',
      'Frontend web development (React)',
      'Solving programming challenges',
    ],
  },

  skills: [
    { name: 'Flutter', category: 'Mobile', level: 'Cross-Platform UI', accent: 'from-cyan-400 to-sky-500' },
    { name: 'Dart', category: 'Mobile', level: 'App Architecture', accent: 'from-sky-400 to-blue-500' },
    { name: 'Node.js', category: 'Backend', level: 'APIs & Services', accent: 'from-emerald-400 to-green-500' },
    { name: 'React', category: 'Frontend', level: 'Web Interfaces', accent: 'from-cyan-400 to-indigo-500' },
    { name: 'JavaScript', category: 'Frontend', level: 'Modern ES6+', accent: 'from-amber-400 to-orange-500' },
    { name: 'HTML', category: 'Frontend', level: 'Semantic Markup', accent: 'from-orange-400 to-red-500' },
    { name: 'CSS', category: 'Frontend', level: 'Responsive Styling', accent: 'from-blue-400 to-indigo-500' },
    { name: 'Git', category: 'Tools', level: 'Version Control', accent: 'from-orange-400 to-rose-500' },
    { name: 'GitHub', category: 'Tools', level: 'Collaboration & CI', accent: 'from-zinc-300 to-zinc-500' },
  ] as SkillItem[],

  projects: [
    {
      id: 'parkpin',
      title: 'Parkpin',
      description:
        'A Flutter parking-spot locator application that helps users save, photograph, and navigate back to their parked vehicle using interactive maps.',
      longDescription:
        'Parkpin is a Flutter and Dart mobile application built with flutter_map, Geolocator, Geocoding, GetX, and local persistence (GetStorage & SharedPreferences). Users can pin their parking location on a map, attach a photo with ImagePicker, and launch navigation back to their vehicle.',
      technologies: ['Flutter', 'Dart', 'flutter_map', 'Geolocator', 'GetX'],
      features: [
        'Pin parking location on interactive map',
        'Attach parking spot photo with ImagePicker',
        'Local storage with GetStorage & SharedPreferences',
        'Navigate back to parked vehicle',
      ],
      githubUrl: 'https://github.com/erfansadeghi8/parkpin',
      iconUrl: '/images/apps/parkpin.jpg',
      screenshotUrl: null,
      accentFrom: 'from-blue-500/20',
      accentTo: 'to-cyan-500/20',
      apk: {
        version: '1.0.0',
        fileSize: '53.4 MB',
        releaseDate: '2026-12-22',
        downloadUrl: 'https://github.com/erfansadeghi8/parkpin/releases/download/v1.0.0/app-release.apk](https://github.com/erfansadeghi8/parkpin/releases/download/v1.0.0/app-release.apk',
        statusNote: 'Direct Android release APK from GitHub Releases.',
      },
    },
    {
      id: 'techblog',
      title: 'TechBlog',
      description:
        'A full-stack technology blog application built with Flutter, GetX, Node.js, and SQL Server.',
      longDescription:
        'TechBlog is a full-stack mobile and backend project combining a Flutter & GetX client with a Node.js API and SQL Server database for publishing and reading technology articles.',
      technologies: ['Flutter', 'Dart', 'GetX', 'Node.js', 'SQL Server'],
      features: [
        'Flutter & GetX mobile client',
        'Node.js backend REST API',
        'SQL Server database integration',
        'Browse and read technology articles',
      ],
      githubUrl: 'https://github.com/erfansadeghi8/techblog',
      iconUrl: '/images/apps/techblog.png',
      screenshotUrl: null,
      accentFrom: 'from-purple-500/20',
      accentTo: 'to-orange-500/20',
      apk: {
        version: '1.0.0',
        fileSize: '60.9 MB',
        releaseDate: '2026-08-24',
        downloadUrl: 'https://github.com/erfansadeghi8/techblog/releases/download/v1.0.0/app-release.apk',
        statusNote: 'Direct Android release APK from GitHub Releases.',
      },
    },
    {
      id: 'lyra-music-player',
      title: 'Lyra Music Player',
      description:
        'A modern music player app built with Flutter, featuring playlists, audio playback, and clean state management.',
      longDescription:
        'Lyra Music Player is built with Flutter and Dart, featuring playlists, background audio playback, and clean state management for a smooth listening experience.',
      technologies: ['Flutter', 'Dart', 'Audio Service'],
      features: [
        'Modern music playback interface',
        'Playlist management',
        'Background audio playback with Audio Service',
        'Clean state management',
      ],
      githubUrl: 'https://github.com/erfansadeghi8/flutter-music-player',
      iconUrl: '/images/apps/lyra-music-player.png',
      screenshotUrl: null,
      accentFrom: 'from-blue-600/20',
      accentTo: 'to-indigo-500/20',
      apk: {
        version: '1.0.0',
        fileSize: '73.1 MB',
        releaseDate: '2026-12-09',
        downloadUrl: 'https://github.com/erfansadeghi8/flutter-music-player/releases/download/v1.0.0/app-release.apk',
        statusNote: 'Direct Android release APK from GitHub Releases.',
      },
    },
    {
      id: 'currency-rate',
      title: 'CurrencyRate',
      description:
        'A Flutter-based currency tracking application for monitoring exchange rates, viewing currency prices, and keeping up with market changes.',
      longDescription:
        'CurrencyRate is a Flutter and Dart application focused on tracking currency exchange rates and prices in a clean, readable mobile interface.',
      technologies: ['Flutter', 'Dart'],
      features: [
        'Live currency exchange rate tracking',
        'Clean, readable price list UI',
        'Built with Flutter & Dart',
      ],
      githubUrl: 'https://github.com/erfansadeghi8/CurrencyRate',
      iconUrl: '/images/apps/currency-rate.png',
      screenshotUrl: null,
      accentFrom: 'from-amber-500/20',
      accentTo: 'to-yellow-500/20',
      apk: {
        version: '1.0.0',
        fileSize: '45.6 MB',
        releaseDate: '2026-12-16',
        downloadUrl: 'https://github.com/erfansadeghi8/CurrencyRate/releases/download/v1.0.0/app-release.apk',
        statusNote: 'Direct Android release APK from GitHub Releases.',
      },
    },
    {
      id: 'travel',
      title: 'Travel',
      description:
        'A Flutter-based travel application designed to help users explore destinations, discover travel experiences, and plan their trips.',
      longDescription:
        'Travel is a Flutter and Dart mobile application crafted to help users browse destinations, discover curated travel experiences, and plan trips with a modern interface.',
      technologies: ['Flutter', 'Dart'],
      features: [
        'Explore destinations and travel guides',
        'Modern card-based discovery UI',
        'Built with Flutter & Dart',
      ],
      githubUrl: 'https://github.com/erfansadeghi8/Travel',
      iconUrl: '/images/apps/travel.jpg',
      screenshotUrl: '/images/apps/travel.jpg',
      accentFrom: 'from-amber-500/20',
      accentTo: 'to-rose-500/20',
      apk: {
        version: '1.0.0',
        fileSize: '116.4 MB',
        releaseDate: '2026-12-16',
        downloadUrl: 'https://github.com/erfansadeghi8/Travel/releases/download/v1.0.0/app-release.apk',
        statusNote: 'Direct Android release APK from GitHub Releases.',
      },
    },
  ] as ProjectItem[],

  contacts: [
    {
      id: 'phone',
      label: 'Phone',
      value: '09375351234',
      href: 'tel:+989375351234',
      placeholder: '09375351234',
      isConfigured: true,
      copyable: true,
    },
    {
      id: 'whatsapp',
      label: 'WhatsApp',
      value: 'Chat on WhatsApp',
      href: 'https://wa.me/989375351234',
      placeholder: 'wa.me/989375351234',
      isConfigured: true,
    },
    {
      id: 'email',
      label: 'Email',
      value: 'imerfansadeghii@gmail.com',
      href: 'mailto:imerfansadeghii@gmail.com',
      placeholder: 'imerfansadeghii@gmail.com',
      isConfigured: true,
      copyable: true,
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'linkedin.com/in/erfan-sadeghi-dev',
      href: 'https://www.linkedin.com/in/erfan-sadeghi-dev',
      placeholder: 'linkedin.com/in/erfan-sadeghi-dev',
      isConfigured: true,
    },
    {
      id: 'telegram',
      label: 'Telegram',
      value: 't.me/imerfansadeghi',
      href: 'https://t.me/imerfansadeghi',
      placeholder: 't.me/imerfansadeghi',
      isConfigured: true,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/erfansadeghi8',
      href: 'https://github.com/erfansadeghi8',
      placeholder: 'github.com/erfansadeghi8',
      isConfigured: true,
    },
  ] as ContactItem[],
};
