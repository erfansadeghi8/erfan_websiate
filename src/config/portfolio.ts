export interface ProjectItem {
  id: string;
  title: string;
  description: string;
  longDescription: string;
  technologies: string[];
  githubUrl: string | null;
  githubPlaceholderNote?: string;
  screenshotUrl: string | null;
  accentFrom: string;
  accentTo: string;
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
      githubUrl: 'https://github.com/erfansadeghi8/parkpin',
      screenshotUrl: null,
      accentFrom: 'from-blue-500/20',
      accentTo: 'to-cyan-500/20',
    },
    {
      id: 'techblog',
      title: 'TechBlog',
      description:
        'A full-stack technology blog application built with Flutter, GetX, Node.js, and SQL Server.',
      longDescription:
        'TechBlog is a full-stack mobile and backend project combining a Flutter & GetX client with a Node.js API and SQL Server database for publishing and reading technology articles.',
      technologies: ['Flutter', 'Dart', 'GetX', 'Node.js', 'SQL Server'],
      githubUrl: 'https://github.com/erfansadeghi8/techblog',
      screenshotUrl: null,
      accentFrom: 'from-emerald-500/20',
      accentTo: 'to-teal-500/20',
    },
    {
      id: 'lyra-music-player',
      title: 'Lyra Music Player',
      description:
        'A modern music player app built with Flutter, featuring playlists, audio playback, and clean state management.',
      longDescription:
        'Lyra Music Player is built with Flutter and Dart, featuring playlists, background audio playback, and clean state management for a smooth listening experience.',
      technologies: ['Flutter', 'Dart', 'Audio Service'],
      githubUrl: 'https://github.com/erfansadeghi8/flutter-music-player',
      screenshotUrl: null,
      accentFrom: 'from-violet-500/20',
      accentTo: 'to-fuchsia-500/20',
    },
    {
      id: 'currency-rate',
      title: 'CurrencyRate',
      description:
        'A Flutter-based currency tracking application for monitoring exchange rates, viewing currency prices, and keeping up with market changes.',
      longDescription:
        'CurrencyRate is a Flutter and Dart application focused on tracking currency exchange rates and prices in a clean, readable mobile interface.',
      technologies: ['Flutter', 'Dart'],
      githubUrl: 'https://github.com/erfansadeghi8/CurrencyRate',
      screenshotUrl: null,
      accentFrom: 'from-cyan-500/20',
      accentTo: 'to-emerald-500/20',
    },
    {
      id: 'travel',
      title: 'Travel',
      description:
        'A Flutter-based travel application designed to help users explore destinations, discover travel experiences, and plan their trips.',
      longDescription:
        'Travel is a Flutter and Dart mobile application crafted to help users browse destinations, discover curated travel experiences, and plan trips with a modern interface.',
      technologies: ['Flutter', 'Dart'],
      githubUrl: 'https://github.com/erfansadeghi8/Travel',
      screenshotUrl: null,
      accentFrom: 'from-amber-500/20',
      accentTo: 'to-rose-500/20',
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
