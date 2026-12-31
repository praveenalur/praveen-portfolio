export const profile = {
  name: 'Praveen Alur',
  location: 'Hubballi, Karnataka, India',
  email: 'praveen.alur.04@gmail.com',
  phone: '+91 94485 97064',
  github: 'https://github.com/praveenalur',
  linkedin: 'https://www.linkedin.com/in/praveen-alur',
};

export const stats = [
  { value: '3', label: 'Projects featured' },
  { value: '91.3%', label: 'Frame accuracy on assembly-line steps' },
  { value: '93%', label: 'Pooling rate in ride-sharing RL' },
  { value: '500K+', label: 'RL training timesteps' },
];

export const skills = [
  { title: 'Machine learning & deep learning', items: ['PyTorch', 'TCN', 'NumPy', 'scikit-learn', 'LLMs', 'RAG', 'NLP'] },
  { title: 'Computer vision', items: ['MediaPipe', 'OpenCV', 'Skeletal pose features', 'Real-time inference'] },
  { title: 'Reinforcement learning', items: ['PPO', 'Gymnasium', 'Multi-objective rewards'] },
  { title: 'Backend & databases', items: ['Django', 'Flask', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'] },
  { title: 'Web & languages', items: ['Python', 'JavaScript', 'HTML', 'CSS'] },
  { title: 'Core CS', items: ['Operating systems', 'DBMS', 'OOP', 'Computer networks'] },
];

export const projects = [
  {
    title: 'Procedural step recognition',
    tag: 'Industrial AI · Internship',
    subtitle: 'Spicer India Private Limited (Dana Anand Plant)',
    period: 'Feb 2025 – Jun 2025',
    summary: 'A real-time AI system on a manufacturing assembly line that recognizes the procedural steps workers perform, from camera input.',
    highlights: [
      'Extracted 258-dimensional skeletal pose features with MediaPipe Holistic and classified steps with a lightweight Temporal Convolutional Network using dilated causal convolutions.',
      'Detects out-of-sequence or slow steps in under a second and tracks per-session step duration, reducing reliance on manual supervision.',
      'Reached 91.3% frame accuracy and 89.7% macro F1 under Leave-One-Sequence-Out cross-validation.',
      'Built a Flask app for video upload, confidence visualization and webcam inference.',
    ],
    stack: ['Python', 'PyTorch', 'TCN', 'MediaPipe', 'OpenCV', 'Flask', 'NumPy', 'scikit-learn'],
    image: null,
  },
  {
    title: 'Ride-sharing optimization',
    tag: 'Reinforcement learning',
    summary: 'A reinforcement learning system that optimizes travel time, pooling rate and trip cost for shared rides.',
    highlights: [
      'Engineered a multi-objective reward function covering travel time, pooling rate and trip cost.',
      'Trained a PPO agent across 500K+ timesteps, reaching a 93% pooling rate and a 23.76-minute average travel time.',
    ],
    stack: ['Python', 'Gymnasium', 'PPO', 'Reinforcement learning'],
    image: null,
  },
  {
    title: 'Stockly',
    tag: 'Backend · Inventory',
    subtitle: 'Electronics inventory & procurement platform',
    summary: 'A RESTful backend for electronic component catalogues, supplier records, procurement, warehouse stock and customer orders.',
    highlights: [
      'Transactional inventory with stock reservations and movement tracking.',
      'Concurrency-safe updates that prevent overselling.',
    ],
    stack: ['Python', 'FastAPI', 'PostgreSQL', 'SQLAlchemy'],
    image: null,
  },
];
