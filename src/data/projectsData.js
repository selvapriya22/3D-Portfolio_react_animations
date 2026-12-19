import christmasVideo from '../assets/christmas.mp4'
import parkingVideo from '../assets/parking.mp4'
import randomJokeVideo from '../assets/randomJoke.mp4'
import ticTacToeVideo from '../assets/ticTacToe.mp4'

export const projectsData = [
  {
    slug: 'parking-management-system',
    title: 'Parking Management System (PARKIFY)',
    period: 'December 2026',
    overview:
      'Web application for managing parking slots and records with CRUD operations, API integration, React hooks, and state management.',
    problem:
      'Manual tracking of parking availability and vehicle entries makes slot allocation slow and error-prone.',
    features: [
      'Create, read, update, and delete (CRUD) parking entries via REST API integration',
      'React hooks and centralized state management for responsive UI updates',
      'Styled with Tailwind CSS and Material UI components',
    ],
    techStack: ['React.js', 'JavaScript', 'JSON Server', 'Tailwind CSS', 'Material UI'],
    screenshots: [],
    video: { src: parkingVideo },
    githubUrl: 'https://github.com/selvapriya22/parking-management-system_react_tailwind',
    liveUrl: 'https://parkifyfe.vercel.app',
  },
  {
    slug: 'christmas-wonderland',
    title: 'Christmas Wonderland',
    period: 'December 2026',
    overview:
      'A festive christmas experience with animated snowfall, a floating snow globe, a Christmas countdown, and interactive holiday gifts.',
    problem:
      'The main aim of this project is to make users, experience the feel of christmas. Created as an interactive seasonal experience to share Christmas wishes through animation and playful activities.',
    features: [
      'Animated snowfall, floating decorations, and festive transitions',
      'Interactive snow globe featuring a dancing snowman',
      'Christmas countdown and celebration sections',
      'Gift collection that reveals personalized holiday wishes',
      'Background music toggle',
    ],
    techStack: ['React.js', 'JavaScript', 'Framer Motion', 'CSS', 'Vite'],
    screenshots: [],
    video: { src: christmasVideo },
    githubUrl: 'https://github.com/selvapriya22/xmas_react_animations',
    liveUrl: 'https://selvapriya22.github.io/xmas_react_animations/',
  },
  {
    slug: 'random-joke-generator',
    title: 'Random Joke Generator',
    period: 'November 2026',
    overview:
      'Interactive web application implementing core JavaScript concepts and CRUD operations for fetching and managing jokes.',
    problem:
      'Built to practice asynchronous JavaScript, API/data handling, and interactive DOM updates in a lightweight app.',
    features: [
      'Dynamic joke fetching and interactive display',
      'CRUD operations implemented in JavaScript',
      'Clean, responsive single-page interface',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS'],
    screenshots: [],
    video: { src: randomJokeVideo },
    githubUrl: 'https://github.com/selvapriya22/crud_html_tailwind_javascript_dom',
    liveUrl: 'https://selvapriya22.github.io/crud_html_tailwind_javascript_dom/',
  },
  {
    slug: 'tic-tac-toe-game',
    title: 'Tic Tac Toe Game',
    period: 'November 2026',
    overview:
      'Developed a dynamic Tic Tac Toe game using JavaScript, featuring interactive gameplay and real-time updates through DOM manipulation.',
    problem:
      'A classic two-player logic game designed to strengthen state tracking, win-condition checks, and direct DOM event handling.',
    features: [
      'Interactive 3x3 game board powered by DOM manipulation',
      'Turn tracking, win/draw detection, and instant board reset',
      'Lightweight responsive layout for desktop and mobile',
    ],
    techStack: ['JavaScript', 'HTML', 'CSS'],
    screenshots: [],
    video: { src: ticTacToeVideo },
    githubUrl: 'https://github.com/selvapriya22/tic-tac-toe_html_css_animation_javascript',
    liveUrl: 'https://selvapriya22.github.io/tic-tac-toe_html_css_animation_javascript/',
  },
  {
    slug: 'canteen-automation-system',
    title: 'Canteen Automation System',
    period: 'July 2025 - March 2026',
    overview:
      'Streamlined vendor operations and financial transparency through automated inventory management, stock control, and digital record-keeping.',
    problem:
      'Manual canteen billing and inventory management can result in stock inconsistencies, inefficient operations, and delays in vendor reporting.',
    features: [
      'Automated inventory management and real-time stock control',
      'Digital record-keeping for transparent vendor transactions',
      'Full-stack architecture backed by Node.js and SQL Server',
    ],
    techStack: ['React.js', 'Node.js', 'JavaScript', 'SQL Server'],
    screenshots: [],
    githubUrl: '',
    liveUrl: '',
  },
]
