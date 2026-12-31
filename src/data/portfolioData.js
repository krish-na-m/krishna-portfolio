// All the text on the site lives here.
// To change content, edit this file. You should not need to touch a component.

export const profile = {
  firstName: 'Krishna',
  lastName: 'Mohanty',
  role: 'AI & Full-Stack Developer',
  badge: 'AI',
  college: 'IIIT Bhubaneswar',
  location: 'Bhubaneswar, India',
  tagline: '// I build AI you can check',
  // To add your photo: put it in public/ and write its path here, e.g. '/krishna.jpg'
  photo: null,
  email: 'krishnamohanty2005@gmail.com',
  github: 'https://github.com/krish-na-m',
  linkedin: 'https://www.linkedin.com/in/krishna-mohanty-8b0430336/',
  resume: '/Krishna_Mohanty_Resume.pdf',
}

// Each id must match the id of a <section> on the page.
export const navLinks = [
  { id: 'skills', label: 'Skills' },
  { id: 'work', label: 'Work' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
]

export const tickerItems = [
  'RAG systems',
  'Agent workflows',
  'Full-stack apps',
  'REST APIs',
  'LLM evaluation',
  'Data structures',
  'Research',
]

export const about = {
  // "color" picks the highlight: lime, mint or yellow
  lines: [
    { text: 'I build', highlight: 'apps.', color: 'lime' },
    { text: 'I build', highlight: 'AI.', color: 'mint' },
    { text: 'I check', highlight: 'its answers.', color: 'yellow' },
  ],
  paragraph:
    'I am an Information Technology student at IIIT Bhubaneswar. I build full-stack AI applications, from the React interface to the FastAPI backend and the retrieval pipeline behind it, and I care about whether the answers can be trusted.',
}

export const skillGroups = [
  {
    title: 'AI / ML',
    description: 'Retrieval pipelines, agents and evaluation for LLM applications.',
    skills: [
      'RAG',
      'LangChain',
      'LangGraph',
      'MCP',
      'Function calling',
      'Groq API',
      'ChromaDB',
      'RAGAS',
    ],
  },
  {
    title: 'Backend',
    description: 'APIs, databases and the logic that connects them.',
    skills: [
      'Python',
      'FastAPI',
      'Django',
      'Node.js',
      'Express.js',
      'PostgreSQL',
      'MongoDB',
      'Firebase',
    ],
  },
  {
    title: 'Frontend',
    description: 'Interfaces that make complex systems simple to use.',
    skills: ['JavaScript', 'React', 'Redux', 'HTML', 'CSS', 'Tailwind CSS', 'Streamlit'],
  },
  {
    title: 'Foundations',
    description: 'Computer science fundamentals and everyday tools.',
    skills: [
      'C++',
      'C',
      'SQL',
      'DSA',
      'OOP',
      'DBMS',
      'Operating systems',
      'Networks',
      'Git',
      'Docker',
      'Postman',
    ],
  },
]

// githubUrl and liveUrl: replace null with a link and the button appears.
export const projects = [
  {
    title: 'EcoView AI',
    year: '2026',
    description:
      'Upload a photo of an old device and get a recommendation: reuse, repair, refurbish or recycle. It also creates a health score and a Digital Product Passport, and matches the item to recyclers and NGOs.',
    tech: ['FastAPI', 'React', 'Groq LLaMA Vision', 'Chart.js', 'Firebase'],
    color: 'lime',
    githubUrl: null,
    liveUrl: null,
  },
  {
    title: 'AI Research Assistant',
    year: '2026',
    description:
      'Ask questions about your PDFs and get answers that cite the source passage. An evaluation pipeline measures faithfulness, answer relevancy and context precision.',
    tech: ['FastAPI', 'LangChain', 'ChromaDB', 'RAGAS', 'Streamlit'],
    color: 'mint',
    githubUrl: null,
    liveUrl: null,
  },
]

export const experience = [
  {
    role: 'Research Member',
    organization: 'The Automation and Robotics Society (TARS), IIIT Bhubaneswar',
    period: 'Oct 2025 – Present',
    points: [
      'Co-authored a research paper on crop health monitoring and yield prediction from satellite imagery, covering 3+ crop types.',
      'Wrote 15+ technical specification and design documents for IoT systems and Python data-analysis workflows.',
    ],
  },
]

export const education = [
  {
    title: 'B.Tech, Information Technology',
    place: 'IIIT Bhubaneswar',
    period: '2024 – 2028',
    result: '9.48',
    resultLabel: 'CGPA / 10',
    note: 'Top 5 in batch',
  },
  {
    title: 'Class XII',
    result: '95',
    resultLabel: 'percent',
  },
  {
    title: 'Class X',
    result: '99',
    resultLabel: 'percent',
  },
]

// A number in "value" counts up on screen. Text is shown as it is.
export const achievements = [
  {
    title: 'DSA problems solved',
    detail: 'Across LeetCode, CodeChef and Codeforces',
    value: 500,
    suffix: '+',
  },
  {
    title: 'LeetCode rating',
    detail: 'CodeChef rating: 1345',
    value: 1638,
  },
  {
    title: 'NEST 2023',
    detail: 'All India Rank, 98.8 percentile',
    value: 273,
    prefix: 'AIR',
  },
  {
    title: 'AI Startup Buildathon 2026',
    detail: 'By SuperXgen. Built a salon marketplace app in 48 hours',
    value: 'Finalist',
  },
  {
    title: 'ET AI Hackathon 2.0',
    detail: 'Applied AI solution architecture and prototype',
    value: 'Semifinalist',
  },
]

export const leadership = [
  {
    title: 'Guide Captain',
    place: 'Bharat Scouts and Guides · 4 years',
    description:
      'Led a 24-member unit and earned the Rajya Puraskar, a state-level honor. Helped run 2 state service camps with 500+ participants.',
  },
  {
    title: 'School Captain',
    place: 'Kendriya Vidyalaya, Bhubaneswar · 2021 – 2022',
    description:
      'Directed student operations and ran the school Annual Function, attended by 500+ people.',
  },
]
