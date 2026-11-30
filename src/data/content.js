/**
 * ─────────────────────────────────────────────────────────────
 *  All site copy, links and image paths live in this one file.
 *  Edit text here and the page updates — no component changes needed.
 *  Images live in /public, so "/images/x.webp" = public/images/x.webp
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'Boitumelo Magashula',
  firstName: 'Boitumelo',
  role: 'UI/UX Designer & Frontend Developer',
  location: 'Pretoria, South Africa',
  // Put your CV at public/Boitumelo_Magashula_CV.pdf — the button only shows once the file exists.
  cvPath: '/Boitumelo_Magashula_CV.pdf',
}

export const nav = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const hero = {
  greeting: "Hi, I'm Boitumelo —",
  roles: ['UI/UX Designer', 'Frontend Developer'],
  lead: 'crafting',
  highlight: 'clear, usable',
  tail: 'digital products.',
  // Three photos that rise out of the box. Keep them portrait (3:4).
  cards: [
    { src: '/images/boitumelo-1.webp', alt: 'Boitumelo seated in a black quarter-zip and tie in a modern lobby', caption: 'Designing in Figma' },
    { src: '/images/boitumelo-2.webp', alt: 'Boitumelo smiling on a sunny bench in a denim jacket', caption: 'Building in React' },
    { src: '/images/boitumelo-3.webp', alt: 'Boitumelo holding the 8th Annual Tshwane Varsity Hackathon photo frame', caption: 'Leading teams' },
  ],
}

/**
 * Projects. Set `href` to the live URL to make the card open it in a new tab.
 * While `href` is null the card shows a "link coming soon" label instead of a broken link.
 * Swap `image` for a real screenshot (16:10 works best, e.g. 1600×1000 .webp/.png).
 */
export const projects = [
  {
    id: 'tshwane-bus',
    title: 'Tshwane Bus Services: Digital Bus Card',
    category: 'UI/UX Design & Frontend',
    color: '#0f3d5c',
    year: 2026,
    image: '/images/projects/tshwane-bus.svg',
    alt: 'TshwaneRide dashboard showing card balance, status and a green "balance is good" message',
    href: null, // [LINK_1]
    summary:
      'A web app that digitises Tshwane Bus Services so commuters can load money onto their bus cards from their phones. I did the research, wireframes and Figma prototypes, presented to a panel, and built frontend features in React and Tailwind.',
    stack: ['Figma', 'React', 'Tailwind CSS', 'Git/GitHub'],
  },
  {
    id: 'arms',
    title: 'Academic Resource Management System (ARMS)',
    category: 'Frontend Development',
    color: '#4f46e5',
    year: 2026,
    image: '/images/projects/arms.webp',
    alt: 'ARMS landing page: "Academic Resource Management System" over a photo of TUT students working together',
    href: "https://arms-frontend-roji.onrender.com/", // [LINK_2]
    summary:
      'A web-based academic resource and timetable system for students, lecturers and admins: role-based dashboards, OTP login, notifications, a customisable timetable, an academic calendar with PDF/XLSX/DOCX export, and a Support Centre.',
    stack: ['React', 'JavaScript', 'Tailwind CSS', 'Git/GitHub'],
  },
  {
    id: 'biometric',
    title: 'Biometric Clocking System',
    category: 'UI/UX Design (Figma)',
    color: '#0079c4',
    year: 2026,
    image: '/images/projects/biometric.svg',
    alt: 'PrimeOak employee dashboard with clock-in time, hours worked, leave days and a fingerprint sensor prompt',
    href: null, // [LINK_3]
    summary:
      'A fingerprint clock-in system for companies, prototyped in Figma. Employees clock in and out, see their history and report absences; HR gets attendance charts, payroll, employee registration and audit logs.',
    stack: ['Figma', 'Wireframing', 'Prototyping'],
  },
  {
    id: 'timetable',
    title: 'Timetable System',
    category: 'UI/UX Design (Figma)',
    color: '#b26a00',
    year: 2026,
    image: '/images/projects/timetable.svg',
    alt: 'A weekly timetable with colour-coded sessions across Monday to Friday',
    href: null, // [LINK_4]
    summary:
      'A timetable system designed and prototyped in Figma during Work-Integrated Learning, built around a week view that is quick to scan and easy to change.',
    stack: ['Figma', 'Prototyping'],
  },
  {
    id: 'hackathon',
    title: 'Tshwane Varsity Hackathon: Top 10',
    category: 'UI/UX Design & Team Lead',
    color: '#b83061',
    year: 2026,
    image: '/images/projects/hackathon.webp',
    alt: 'Boitumelo at the 8th Annual Tshwane Varsity Hackathon, GaRankuwa Campus',
    href: null, // [LINK_5]
    summary:
      'Led team coordination and the UI/UX design, and helped shape the final pitch. The team placed in the Top 10.',
    stack: ['Leadership', 'UI/UX', 'Pitching'],
  },
]

/** Shown in the empty grid slot after the projects. */
export const nextProject = {
  title: 'Your project, next?',
  text: "I'm open to internships, graduate roles and freelance work.",
  href: '#contact',
}

export const experience = [
  {
    role: 'UI/UX Designer & Frontend Developer',
    org: 'Tshwane University of Technology',
    type: 'Work-Integrated Learning',
    period: 'July 2026 – Present',
    icon: 'pen',
    theme: { center: '#fff3f2', edge: '#ffc7df', tile: '#ff8ec4' },
    points: [
      'Appointed UI/UX Designer for a web application that digitises Tshwane Bus Services, allowing commuters to load money onto bus cards from their phones.',
      'Researched existing Tshwane web platforms for visual direction, produced wireframes and presented designs to a panel, then refined them based on feedback.',
      'Designed and prototyped in Figma, including a biometric clocking system for companies and a timetable system.',
      'Built frontend features in React.js with Tailwind CSS, working in feature branches and merging team code with Git and GitHub.',
      'Took part in team retros to resolve communication challenges and improve how the team worked together.',
    ],
  },
  {
    role: 'UI/UX Designer & Team Lead',
    org: 'Tshwane Varsity Hackathon',
    type: '8th Annual · GaRankuwa Campus',
    period: 'September 2026',
    icon: 'trophy',
    theme: { center: '#fbfff0', edge: '#e7ff7d', tile: '#d7f56a' },
    points: [
      'Led team coordination while contributing to UI/UX design.',
      'Helped turn the solution into a clear final pitch, and the team placed in the Top 10.',
    ],
  },
]

export const education = [
  {
    title: 'Diploma in Multimedia Computing',
    school: 'Tshwane University of Technology',
    period: '2023 – Current',
    note: 'Final year',
    theme: { center: '#f1f9ff', edge: '#afe3ff' },
  },
  {
    title: 'Matric',
    school: 'Amandasig Secondary School',
    period: '2015 – 2019',
    note: 'National Senior Certificate',
    theme: { center: '#fffbea', edge: '#fee593' },
  },
]

export const techStack = [
  { group: 'Languages', tint: '#e7ff7d', items: ['Java', 'C#', 'JavaScript', 'HTML5 & CSS3', 'SQL'] },
  { group: 'Frameworks & Styling', tint: '#afe3ff', items: ['React', 'Tailwind CSS'] },
  {
    group: 'Design & Creative',
    tint: '#ffc7df',
    items: ['Figma (wireframing, prototyping)', 'Adobe Photoshop', 'Adobe After Effects', 'Blender', 'Unity'],
  },
  { group: 'Tools', tint: '#fee593', items: ['Git & GitHub', 'Microsoft Office (Word, Excel, PowerPoint)'] },
]

export const certifications = [
  {
    title: 'AWS Cloud Foundations',
    issuer: 'Amazon Web Services',
    text: 'Foundational cloud computing knowledge.',
    date: null,
    href: null, // add a credential URL to make the card clickable
    color: '#f5a524',
  },
  {
    title: 'Huawei AI Basics: Overview of AI',
    issuer: 'Huawei ICT Academy',
    text: 'Introductory artificial intelligence concepts. Course study and exam completed.',
    date: '20 May 2026',
    href: '/images/certificates/huawei-overview-of-ai.webp',
    color: '#d7262b',
  },
]

/** Events attended — shown under the certifications. */
export const events = [
  {
    title: 'HackSecure 2026 Ideathon: From Problem to Prototype',
    detail: 'Certificate of participation · Team Unify Tech · Online, CyberM8',
    date: '17 Oct 2026',
  },
  {
    title: '5th Annual Future of Work Dialogue',
    detail: 'TUT Institute for the Future of Work · 2 CPD credits · The Maslow Hotel, Pretoria',
    date: '30 Sep – 1 Oct 2026',
  },
  {
    title: '8th Annual Tshwane Varsity Hackathon',
    detail: 'UI/UX Designer & Team Lead · Placed Top 10',
    date: 'Sep 2026',
  },
]

export const about = {
  photo: { src: '/images/boitumelo-about.webp', alt: 'Boitumelo Magashula smiling, seated outdoors' },
  intro:
    'Final-year Diploma in Multimedia Computing student at Tshwane University of Technology with a solid foundation in software development, web technologies and user-centred design.',
  body:
    'Hands-on experience through Work-Integrated Learning on a team-based digitisation project, and led a team into the Top 10 at a hackathon. Collaborative, analytical and quick to learn, with a passion for building clear, usable digital products.',
  softSkills: [
    'Communication',
    'Teamwork',
    'Leadership',
    'Time management',
    'Analytical thinking',
    'Critical thinking',
    'Problem-solving',
    'Adaptability',
    'Creativity',
    'Learning agility',
  ],
  languages: [
    { name: 'English', level: 'Fluent' },
    { name: 'Setswana', level: 'Fluent' },
    { name: 'Afrikaans', level: 'Basic' },
  ],
}

export const contact = {
  heading: "Let's work together",
  blurb: "Have a role, a project or a question? I'd love to hear from you.",
  links: [
    { label: 'Email', value: 'boitumelomagashula98@gmail.com', href: 'mailto:boitumelomagashula98@gmail.com', cursor: 'Send an email' },
    { label: 'Phone', value: '+27 71 255 7645', href: 'tel:+27712557645', cursor: 'Call me' },
    { label: 'Phone', value: '+27 83 707 9376', href: 'tel:+27837079376', cursor: 'Call me' },
    { label: 'GitHub', value: 'boitumelomagashula98-netizen', href: 'https://github.com/boitumelomagashula98-netizen', cursor: 'Open GitHub ↗', external: true },
    { label: 'LinkedIn', value: 'boitumelo-magashula', href: 'https://www.linkedin.com/in/boitumelo-magashula-7b08903a4/', cursor: 'Open LinkedIn ↗', external: true },
  ],
}

export const socials = {
  github: 'https://github.com/boitumelomagashula98-netizen',
  linkedin: 'https://www.linkedin.com/in/boitumelo-magashula-7b08903a4/',
  email: 'mailto:boitumelomagashula98@gmail.com',
}

export const footer = {
  lettering: 'Boitumelo',
  tagline: "let's build something",
  credit: 'Designed in Figma & coded with love in VS Code',
  year: 2026,
}
