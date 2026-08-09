export const profile = {
  name: 'Nithya R T',
  role: 'Computer Science & Engineering Student',
  tagline: 'Passionate about building practical web applications and learning modern technologies.',
  location: 'Karnataka, India',
  email: 'nithyartgowd65@gmail.com',
  college: 'Dr. ACS College of Engineering',
  degree: 'Computer Science and Engineering',
  cgpa: '8.95',
  summary:
    'I am a Computer Science and Engineering student interested in software development and learning new technologies. I have experience building frontend web projects and have basic knowledge of Java, JavaScript, React, HTML, CSS, and GitHub. I enjoy developing practical projects and improving my technical skills.',
  githubUrl: '#', // TODO: replace with your GitHub profile URL
  linkedinUrl: '#', // TODO: replace with your LinkedIn profile URL
  resumeUrl: '/resume.pdf', // TODO: replace with your actual resume file
}

export type SkillCategory = {
  id: string
  label: string
  accent: 'cyan' | 'purple' | 'green' | 'amber'
  skills: string[]
}

export const skillCategories: SkillCategory[] = [
  {
    id: 'programming',
    label: 'Programming',
    accent: 'cyan',
    skills: ['Java', 'JavaScript', 'TypeScript'],
  },
  {
    id: 'web',
    label: 'Web Development',
    accent: 'purple',
    skills: ['HTML5', 'CSS3', 'React.js', 'Tailwind CSS'],
  },
  {
    id: 'tools',
    label: 'Tools & Technologies',
    accent: 'green',
    skills: ['Vite', 'Git', 'GitHub', 'Visual Studio Code', 'Browser DevTools', 'LocalStorage'],
  },
  {
    id: 'concepts',
    label: 'Concepts',
    accent: 'amber',
    skills: [
      'Object-Oriented Programming',
      'Responsive Web Design',
      'Component-Based Development',
      'File Handling',
      'Basic Data Structures',
    ],
  },
]

export type Project = {
  id: string
  name: string
  fileName: string
  description: string
  tech: string[]
  features: string[]
  note?: string
  githubUrl: string
  liveUrl: string
}

export const projects: Project[] = [
  {
    id: 'flavors',
    name: 'Flavors Restaurant',
    fileName: 'flavors-restaurant.tsx',
    description:
      'A responsive single-page restaurant ordering platform where users can explore a categorized food menu, search and filter dishes, view detailed dish information, add items to a cart, complete a mock checkout, and reserve a table.',
    tech: ['React', 'TypeScript', 'JavaScript', 'HTML/JSX', 'Tailwind CSS', 'Vite', 'LocalStorage', 'Framer Motion'],
    features: [
      'Menu search & category filtering',
      'Dietary filters and price/rating sorting',
      'Detailed dish information view',
      'Cart with quantity management',
      'Automatic subtotal & GST calculation',
      'Dine-in, delivery & takeaway checkout flow',
      'Table reservation with form validation',
      'LocalStorage cart persistence',
      'Responsive design with smooth animations',
    ],
    note: 'Frontend project with a simulated checkout flow — no real backend, payment gateway, or database.',
    githubUrl: '#', // TODO: replace with your GitHub repo URL
    liveUrl: '#', // TODO: replace with your live demo URL
  },
  {
    id: 'library',
    name: 'Library Management System',
    fileName: 'library-management.js',
    description:
      'A web-based Library Management System to manage library books and records through a simple, user-friendly interface.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    features: [
      'Add new books to the catalog',
      'Search existing books',
      'Manage book records',
      'Issue / borrow books',
      'Return books',
      'Interactive UI built with vanilla JavaScript',
      'Responsive styling with HTML & CSS',
    ],
    githubUrl: '#', // TODO: replace with your GitHub repo URL
    liveUrl: '#', // TODO: replace with your live demo URL
  },
]

export const education = {
  institution: 'Dr. ACS College of Engineering',
  degree: 'B.E. — Computer Science and Engineering',
  cgpa: '8.95',
}
