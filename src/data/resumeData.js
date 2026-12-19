export const PROFILE = {
  name: 'Mayank Raj',
  initials: 'MR',
  tagline: 'AI/ML Engineer & C++ Systems Builder',
  subtitle: 'B.Tech. Mechanical Engineering @ NIT Patna ’27',
  headlineRoles: [
    'Incoming Advanced Technology Engineer @ Accenture (FTE)',
    'Paid Intern Offer @ IISc Bangalore (Jan 5, 2027)',
    'AI/ML Intern @ Brevton Infotech',
    'C++ Discrete-Event Systems Builder',
    'Deep Learning Top 5% (IIT Ropar)',
    'LeetCode 1758 · Top 10.3% Global',
    'Smart India Hackathon 2025 Qualifier',
  ],
  bio: 'Engineering undergraduate at National Institute of Technology, Patna holding an FTE offer as an Advanced Technology Engineer at Accenture and a paid internship offer at IISc Bangalore (starting Jan 5, 2027), bridging algorithmic problem-solving (450+ DSA, 1758 LeetCode) with Machine Learning (XGBoost, LSTM) and C++ discrete-event simulation.',
  photo: '/mayank-raj.jpg',
  location: 'Patna, India',
  availability: 'FTE @ Accenture · Paid Intern @ IISc Bangalore',
  contact: {
    phone: '+91-9608774243',
    email: 'mayankr.ug23.me@nitp.ac.in',
    linkedin: 'https://www.linkedin.com/in/mayanknitp',
    linkedinDisplay: 'linkedin.com/in/mayanknitp',
    github: 'https://github.com/Mayank-Raj-Nitp',
    githubDisplay: 'github.com/Mayank-Raj-Nitp',
  },
};

export const HERO_METRICS = [
  { label: 'LeetCode Rating', value: 1758, suffix: '', sub: 'Top 10.3% Globally', accent: 'cyan' },
  { label: 'DSA Solved', value: 450, suffix: '+', sub: 'LeetCode & GfG', accent: 'violet' },
  { label: 'B.Tech. CGPA', value: '8.25', suffix: '', sub: 'NIT Patna · ME ’27', accent: 'emerald' },
  { label: 'NPTEL Python', value: 90, suffix: '%', sub: 'Elite + Gold · Top 5% DL', accent: 'amber' },
];

export const EXPERIENCE = [
  {
    id: 'accenture',
    role: 'Advanced Technology Engineer',
    organization: 'Accenture',
    period: 'FTE Offer',
    mode: 'Full-Time',
    badge: 'FTE Offer',
    highlights: [
      'Secured a Full-Time Employment (FTE) offer from Accenture for the Advanced Technology Engineer role.',
    ],
    metrics: ['Full-Time Offer', 'Advanced Technology Engineer', 'Accenture'],
  },
  {
    id: 'iisc',
    role: 'Paid Internship Offer',
    organization: 'IISc Bangalore',
    period: 'Starting January 5, 2027',
    mode: 'Bengaluru',
    badge: 'Paid Internship Offer',
    highlights: [
      'Secured a paid internship offer at IISc Bangalore, starting January 5, 2027.',
    ],
    metrics: ['Paid Internship', 'IISc Bangalore', 'Starts Jan 5, 2027'],
  },
  {
    id: 'brevton',
    role: 'AI/ML Intern',
    organization: 'Brevton Infotech',
    period: 'November 2025 – January 2026',
    mode: 'Remote',
    badge: 'Industry Experience',
    highlights: [
      'Implemented a content-based recommendation prototype using XGBoost to address cold-start constraints for a pre-launch platform, engineering categorical feature encodings for ranking precision.',
      'Performed data preprocessing and offline cross-validation across 12,000+ simulated user-item interaction pairs, benchmarking model ranking precision against a baseline recommender.',
    ],
    metrics: ['XGBoost Ranking', '12,000+ Pairs Validated', 'Cold-Start Solving'],
  },
];

export const EDUCATION = [
  {
    degree: 'B.Tech., Mechanical Engineering',
    institute: 'National Institute of Technology, Patna',
    score: '8.25 CGPA',
    year: '2027 (Expected)',
    tag: 'Undergraduate',
  },
  {
    degree: 'Senior Secondary (Class XII)',
    institute: 'Central Board of Secondary Education (CBSE)',
    score: '86%',
    year: '2023',
    tag: 'High School',
  },
  {
    degree: 'Secondary (Class X)',
    institute: 'Central Board of Secondary Education (CBSE)',
    score: '92.8%',
    year: '2021',
    tag: 'Matriculation',
  },
];

export const PROJECTS = [
  {
    id: 'cpu-scheduler',
    title: 'CPU Process Scheduling Simulator & Performance Visualizer',
    subtitle: 'Modular Discrete-Event OS Kernel Simulation Engine',
    badge: 'Systems & C++',
    accent: 'cyan',
    tools: ['C++', 'Operating Systems Concepts', 'Data Structures & Algorithms', 'GitHub'],
    stats: [
      { label: 'Algorithms', value: '5 Policies' },
      { label: 'Aging', value: 'Dynamic' },
      { label: 'Output', value: 'Gantt + Benchmarks' },
    ],
    bullets: [
      'Built a modular discrete-event simulation engine in C++ implementing FCFS, SJF, SRTF, Round Robin, and Priority scheduling with dynamic aging to prevent process starvation.',
      'Modeled hardware context-switch latency and arrival race-conditions, adding an automated benchmarking suite to generate execution Gantt charts and evaluate CPU utilization trade-offs across custom workloads.',
    ],
    interactiveType: 'cpu',
    githubUrl: 'https://github.com/Mayank-Raj-Nitp',
  },
  {
    id: 'solar-lstm',
    title: 'Solar Energy Forecasting using LSTM',
    subtitle: 'Academic Project — Grade: A+ · Multi-Step Deep Learning Pipeline',
    badge: 'Deep Learning · Grade A+',
    accent: 'amber',
    tools: ['Python', 'LSTM', 'NASA POWER API', 'Pandas', 'Matplotlib'],
    stats: [
      { label: 'Accuracy', value: '85% Directional' },
      { label: 'Dataset', value: '5 Years NASA' },
      { label: 'Speedup', value: '60% Less Manual' },
    ],
    bullets: [
      'Developed an LSTM-based deep learning pipeline to forecast Global Horizontal Irradiance (GHI) using NASA POWER weather data across 5 years, achieving 85% directional accuracy.',
      'Streamlined multi-step GHI forecasting pipeline delivering real-time solar yield estimates via interactive Colab dashboard, cutting manual analysis by 60%.',
    ],
    interactiveType: 'solar',
    githubUrl: 'https://github.com/Mayank-Raj-Nitp',
  },
];

export const SKILL_GROUPS = [
  {
    id: 'languages',
    category: 'Programming Languages',
    icon: 'Terminal',
    color: 'cyan',
    items: [
      { name: 'C++ (DSA)', level: 94, detail: '450+ problems · Discrete-event systems' },
      { name: 'Python', level: 92, detail: '90% NPTEL Elite+Gold · ML pipelines' },
      { name: 'SQL (MySQL)', level: 84, detail: '50+ SQL problems on LeetCode' },
    ],
  },
  {
    id: 'aiml',
    category: 'Artificial Intelligence & Deep Learning',
    icon: 'Brain',
    color: 'violet',
    items: [
      { name: 'Supervised Machine Learning', level: 90, detail: 'XGBoost, Regression & Classification' },
      { name: 'Neural Networks & LSTM', level: 88, detail: 'Time-series GHI forecasting · Top 5% DL' },
      { name: 'Decision Trees & Recommenders', level: 87, detail: 'Cold-start content-based ranking' },
    ],
  },
  {
    id: 'databases',
    category: 'Databases & Core CS',
    icon: 'Database',
    color: 'emerald',
    items: [
      { name: 'MySQL', level: 85, detail: 'Relational querying & optimization' },
      { name: 'Operating Systems & DSA', level: 91, detail: 'Scheduling, race conditions, graphs, DP' },
    ],
  },
  {
    id: 'tools',
    category: 'Developer Tools & Platforms',
    icon: 'Wrench',
    color: 'amber',
    items: [
      { name: 'Git & GitHub', level: 88, detail: 'Version control & collaborative workflows' },
      { name: 'Jupyter Notebook', level: 92, detail: 'Experimentation & model validation' },
      { name: 'Google Colab', level: 90, detail: 'GPU training & interactive dashboards' },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'NPTEL: Deep Learning — IIT Ropar',
    year: '2026',
    highlight: 'Top 5% · Course Topper',
    detail: 'Secured a position in the Top 5% nationwide as a course topper.',
    accent: 'cyan',
  },
  {
    title: 'NPTEL: The Joy of Computing using Python',
    year: '2026',
    highlight: '90% Score · Elite + Gold',
    detail: 'Achieved 90% overall score and earned Elite + Gold certification.',
    accent: 'amber',
  },
  {
    title: 'DeepLearning.AI & Stanford University Specialization',
    year: 'ML Track',
    highlight: '5 Core Domains',
    detail: 'Supervised Machine Learning, Advanced Learning Algorithms, Unsupervised Learning, Recommenders, and Reinforcement Learning.',
    accent: 'violet',
  },
];

export const ACHIEVEMENTS = [
  {
    metric: '450+',
    title: 'DSA Problems Solved',
    description: 'Solved 450+ Data Structures and Algorithms problems across LeetCode and GeeksforGeeks.',
    tag: 'Algorithmic Mastery',
    accent: 'cyan',
  },
  {
    metric: '1758',
    title: 'LeetCode Contest Rating',
    description: 'Achieved a 1758 contest rating on LeetCode, ranking in the top 10.3% of competitive users.',
    tag: 'Top 10.3% Global',
    accent: 'violet',
  },
  {
    metric: 'SIH ’25',
    title: 'Smart India Hackathon Qualifier',
    description: 'Led a winning team to clear the rigorous Internal Hackathon, qualifying for Smart India Hackathon 2025.',
    tag: 'Team Leadership',
    accent: 'emerald',
  },
];

export const LEADERSHIP = [
  {
    role: 'Public Relations Lead',
    organization: 'ISIE NITP-SRA',
    description:
      'Represented the Imperial Society of Innovative Engineers (ISIE) NIT Patna Student Research Chapter, coordinating outreach, external partnerships, and technical communications.',
  },
];

export const MARQUEE_ITEMS = [
  'ACCENTURE FTE · ADVANCED TECH ENGINEER',
  'IISC BANGALORE · PAID INTERN (JAN 2027)',
  'C++ SYSTEMS',
  'XGBOOST RANKING',
  'LSTM DEEP LEARNING',
  'LEETCODE 1758 (TOP 10.3%)',
  '450+ DSA SOLVED',
  'NPTEL TOP 5% DL',
  'ELITE + GOLD PYTHON',
  'NASA POWER API',
  'SIH 2025 QUALIFIER',
  'NIT PATNA ’27',
  'MYSQL',
  'OS SCHEDULING',
];
