// ─────────────────────────────────────────────────────────────────────────────
// profile.js — who you are, how to reach you.
// Edit freely: every section of the site reads from these values.
// ─────────────────────────────────────────────────────────────────────────────

export const profile = {
  firstName: 'Kaushlendra',
  lastName: 'Pratap Singh',
  initials: 'KPS',

  // The rotating line under your name in the hero
  roles: ['Full-Stack Engineer', 'AI/ML Engineer', 'Backend Architect', 'Problem Solver'],

  tagline:
    'I build secure backends, machine-learning pipelines and the interfaces that bring them to people.',

  location: 'Ghaziabad, India',
  education: 'B.Tech CSE · ABES Engineering College · 2024 – 2028',

  // Small facts shown in a single row on the home screen
  quickFacts: [
    { value: '2+ years', label: 'building' },
    { value: 'Web + AI/ML', label: 'engineer' },
    { value: '600+', label: 'problems solved' },
  ],

  email: 'kaushlendrapratapsingh631@gmail.com',
  resume: '/docs/Kaushlendra_Pratap_Singh_Resume.pdf',

  // `icon` must be a short name known to src/components/BrandIcon.jsx (ALIAS / EXTRA)
  socials: [
    { name: 'GitHub', icon: 'github', href: 'https://github.com/kaushlendra-pt-singh' },
    { name: 'LinkedIn', icon: 'linkedin', href: 'https://www.linkedin.com/in/kaushlendra-pt-singh/' },
    { name: 'X', icon: 'x', href: 'https://x.com/kaushlendra_95' },
    { name: 'LeetCode', icon: 'leetcode', href: 'https://leetcode.com/u/kaushlendra2580/' },
    { name: 'Instagram', icon: 'instagram', href: 'https://www.instagram.com/kaushlendrapratapsingh__/' },
  ],
};
