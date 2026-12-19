import profileImage from '../assets/img.png'

export const personalData = {
  name: 'SELVAPRIYA V',
  headline: 'MERN Stack Developer',
  shortIntro:
    'Computer Science Engineering graduate (B.Tech, 2026) from Trivandrum, Kerala, building responsive full-stack web applications with JavaScript, React.js, Node.js, Express.js, and MongoDB.',
  location: 'Trivandrum, Kerala',
  phone: '+91 8547531571',
  availability: 'Trivandrum, Kerala - B.Tech CSE 2026',
  email: 'selvapriyav7@gmail.com',
  socialLinks: {
    linkedin: 'https://www.linkedin.com/in/selvapriyav',
    github: 'https://github.com/selvapriya22',
    email: 'https://mail.google.com/mail/?view=cm&fs=1&to=selvapriyav7%40gmail.com',
  },
  resumePath: '/src/assets/Selvapriya V.pdf',
  educationSummary: {
    degree: 'B.Tech in Computer Science and Engineering',
    institution: 'Muslim Association College of Engineering, Venjaramoodu',
    period: 'October 2022 - May 2026',
  },
  about: {
    eyebrow: 'About',
    title: 'Professional Details',
    profileImage,
    profileAlt: 'Portrait of Selvapriya V',
    initials: 'SV',
    paragraphs: [
      'An aspiring software developer with an academic background in Computer Science and Engineering, driven by an interest in building innovative web applications and exploring modern technologies.',
      'Currently undergoing MERN Stack Developer training at Luminar Technolab, focusing on REST API integration, database management, and full-stack web application development. Actively enhancing technical skills through hands-on projects and practical learning.',
    ],
    careerObjective: {
      title: 'Career Objective',
      text: 'Enthusiastic and aspiring Full Stack Developer with an interest in building modern web applications. Familiar with React.js, JavaScript, HTML, CSS, Node.js, Express.js, and MongoDB. Gained practical exposure to developing responsive web applications and interactive user interfaces through academic and personal projects. Possesses problem-solving abilities, adaptability, and a willingness to learn new technologies. Seeking an entry-level opportunity to apply technical knowledge, gain industry experience, and grow as a software professional.',
    },
    softSkills: [
      'Teamwork',
      'Time Management',
      'Problem Solving',
      'Analytical Thinking',
      'Quick Learner',
    ],
    stats: [
      { label: 'Graduation', value: 'May 2026' },
      { label: 'Academic CGPA', value: '9.35 / 10' },
      { label: 'Training', value: 'MERN Stack' },
    ],
  },
  sections: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'education', label: 'Education' },
    { id: 'contact', label: 'Contact' },
  ],
}
