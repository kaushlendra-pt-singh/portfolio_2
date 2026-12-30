// ─────────────────────────────────────────────────────────────────────────────
// projects.js — the three featured projects.
//
// live.status can be:
//   'live'    → shows a "Live demo" button linking to live.url
//   'soon'    → shows a disabled "Live demo · coming soon" badge
//   'paused'  → shows a disabled "Demo paused" badge (live.note is the tooltip)
// ─────────────────────────────────────────────────────────────────────────────

export const projects = [
  {
    id: 'fraud',
    title: 'Credit Card Fraud Detection',
    category: 'Machine Learning',
    year: '2026',
    summary:
      'A LightGBM classifier that flags fraudulent card transactions, served through a Streamlit app.',
    highlights: [
      'Trained on 1,000,000 transactions: 99.3% precision, 99.6% recall and 0.9998 PR-AUC on a 300K test set.',
      'Wrapped in a reusable FraudDetector class (input validation, feature ordering, probability scoring) serialized with Joblib.',
      'Decision threshold tuned to 0.79 to balance missed fraud against false alarms.',
    ],
    metrics: [
      { value: '99.3%', label: 'precision' },
      { value: '99.6%', label: 'recall' },
      { value: '0.9998', label: 'PR-AUC' },
    ],
    stack: ['Python', 'LightGBM', 'Jupyter', 'Joblib', 'Streamlit'],
    repo: 'https://github.com/kaushlendra-pt-singh/Credit_Card_Fraud_Detection',
    live: { status: 'live', url: 'https://credit-card-fraud-detection-007.streamlit.app/' },
  },
  {
    id: 'smart-allocate',
    title: 'Smart Resource Allocation',
    category: 'Microservices · NGO platform',
    year: '2026',
    summary:
      'A microservices platform that helps NGOs manage and allocate resources, with queued background jobs and role-based access.',
    highlights: [
      '4 services in TypeScript and Python with 5-role RBAC securing every user type.',
      'Asynchronous allocation jobs processed through BullMQ and Redis queues.',
      'CI/CD pipeline that builds and deploys 4 Dockerized services to AWS.',
    ],
    metrics: [
      { value: '4', label: 'services' },
      { value: '5', label: 'RBAC roles' },
      { value: 'CI/CD', label: 'to AWS' },
    ],
    stack: ['TypeScript', 'Python', 'FastAPI', 'React', 'Bun', 'MongoDB', 'Redis', 'BullMQ', 'Docker', 'AWS'],
    repo: 'https://github.com/kaushlendra-pt-singh/Smart_Resource_Allocation',
    live: {
      status: 'paused',
      url: 'https://smart-allocate.duckdns.org',
      note: 'The AWS instance is paused for now',
    },
  },
  {
    id: 'campus-engage',
    title: 'CampusEngage',
    category: 'Full-stack · Campus platform',
    year: '2025',
    summary:
      'A campus engagement and networking platform with a ticketing system, built on a React client and an Express API.',
    highlights: [
      'Stateless JWT auth over HTTP-only, SameSite cookies to mitigate XSS and CSRF.',
      '3-role RBAC with server-side route protection and automated CORS whitelisting.',
      'Moved relational data to MongoDB Atlas with compound indexes to cut query times; 5 categories, 4 ticket statuses.',
    ],
    metrics: [
      { value: 'JWT', label: 'HTTP-only cookies' },
      { value: '3', label: 'RBAC roles' },
      { value: 'Atlas', label: 'indexed queries' },
    ],
    stack: ['React (Vite)', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Express', 'MongoDB Atlas', 'JWT'],
    repo: 'https://github.com/kaushlendra-pt-singh/My-Projects/tree/main/Campus_Engage/',
    live: { status: 'live', url: 'https://campusengage.netlify.app/' },
  },
];
