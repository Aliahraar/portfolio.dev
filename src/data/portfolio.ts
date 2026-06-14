export const personalInfo = {
  name: 'Ali Awsat Ashoori',
  title: 'Full-Stack Web Developer',
  tagline: 'Building robust backends with Laravel & performant frontends with Next.js',
  email: 'aliawsat278@gmail.com',
  github: 'https://github.com/Aliahraar',
  linkedin: 'https://www.linkedin.com/in/ali-awsat-548600276/',
  location: 'Afghanistan, Kabul',
  available: true,
}

export const skills = [
  {
    category: 'Backend',
    color: 'purple',
    items: ['Laravel', 'PHP', 'REST API', 'MySQL', 'PostgreSQL', 'Redis', 'Sanctum', 'Eloquent ORM'],
  },
  {
    category: 'Frontend',
    color: 'green',
    items: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'React Query'],
  },
  {
    category: 'DevOps & Tools',
    color: 'amber',
    items: ['Git', 'Docker', 'Linux', 'Nginx', 'GitHub Actions', 'Composer', 'npm'],
  },
]

export const projects = [
  {
    title: 'University Attendance Management System (Jami University)',
    description:
      'A full attendance management system for Jamia University to track teachers and staff attendance, daily reports, and automated attendance summaries.',
    tech: ['Laravel', 'MySQL', 'Bootstrap', 'jQuery'],
    github: '#',
    live: null,
    emoji: '🎓',
    featured: false,
    images: [
      '/images/employeeattendance.png',
      '/images/allemployeereportattendance.png',
      
    ],
  },
  {
    title: 'Work Plan Management System (Jami University)',
    description:
      'A system for creating, managing, and tracking academic and administrative work plans for departments and staff at Jamia University.',
    tech: ['Laravel', 'MySQL',  'blade CSS'],
    github: '#',
    live: null,
    emoji: '📋',
    featured: true,
    images: [
      '/images/createactivity.png',
      '/images/confirmplans.png',
    ],
  },
  {
    title: 'Leave Management System (Jami University)',
    description:
      'A digital leave request and approval system for staff, including workflow approvals, leave balance tracking, and reporting.',
    tech: ['Laravel', 'MySQL', 'blade CSS'],
    github: '#',
    live: null,
    emoji: '📝',
    featured: false,
    images: [
      '/projects/leave/1.png',
      '/projects/leave/2.png',
      '/projects/leave/3.png',
    ],
  },
  {
    title: 'Herat inverter Solar Company Website',
    description:
      'A corporate website for Herat inverter Solar Company showcasing solar products, services, company profile, and contact system.',
    tech: ['Next.js', 'Laravel API', 'Tailwind CSS'],
    github: '#',
    live: 'https://heratinverter.com',
    emoji: '☀️',
    featured: true,
    images: [
      '/images/heratinverterhero.png',
      '/images/heratinverter2.png',
    ],
  },
];
export const experience = [
  {
    title: 'Web Development Manager',
    company: 'Jami University',
    type: 'Full-time',
    period: '2025 — Present',
    description:
      'Responsible for managing web development activities, coordinating projects, and improving digital systems within the university. Working on web-based solutions and development planning.',
    tech: ['Laravel', 'Next.js', 'MySQL', 'Project Management'],
  },

  {
    title: 'Junior Web Developer / Online Work',
    company: 'Freelance / Remote',
    type: 'Freelance',
    period: '2023 — Present',
    description:
      'Worked on online projects including WordPress customization, PHP applications, and early freelance web development tasks. Gained experience in remote work and client communication.',
    tech: ['PHP', 'Laravel', 'JavaScript', 'MySQL'],
  },
];