// ─────────────────────────────────────────────────────────────────────────────
// problemSolving.js — DSA stats, certificates and hackathons.
// Numbers are a snapshot (Dec 2026) taken from your public profiles.
// Displayed values use a "+" and are rounded DOWN so they always stay true;
// the exact count is in the comment next to each one.
// ─────────────────────────────────────────────────────────────────────────────

export const totals = {
  solved: '600+', // 616
  activeDays: '160+', // 160
  contests: '10+', // 13
  maxStreak: '16', // days
  source: { name: 'Codolio', href: 'https://codolio.com/profile/kaushlendra2580' },
};

export const platforms = [
  {
    name: 'LeetCode',
    icon: 'leetcode',
    href: 'https://leetcode.com/u/kaushlendra2580/',
    solved: '250+', // 262
    detail: 'Contest rating 1,400',
    // Difficulty split, drawn as a bar
    split: [
      { label: 'Easy', value: 119 },
      { label: 'Medium', value: 132 },
      { label: 'Hard', value: 11 },
    ],
  },
  {
    name: 'GeeksforGeeks',
    icon: 'geeksforgeeks',
    href: 'https://www.geeksforgeeks.org/profile/kaushlendra2580',
    solved: '130+', // 133
    detail: 'Coding score 434',
    split: [
      { label: 'Basic', value: 23 },
      { label: 'Easy', value: 33 },
      { label: 'Medium', value: 69 },
      { label: 'Hard', value: 8 },
    ],
  },
  {
    name: 'CodeChef',
    icon: 'codechef',
    href: 'https://www.codechef.com/users/kaushlendra007',
    solved: '220+', // 221
    detail: 'Rating 1135 · 8 contests',
    split: null,
  },
];

// Most-practised topics (count of problems)
export const topics = [
  { name: 'Arrays', count: 157 },
  { name: 'Strings', count: 63 },
  { name: 'Trees', count: 60 },
  { name: 'HashMap & Set', count: 55 },
  { name: 'Algorithms', count: 55 },
  { name: 'Sorting', count: 49 },
  { name: 'Two Pointers', count: 46 },
  { name: 'Binary Search', count: 34 },
];

// href: null → shown without a link (add one later)
export const certificates = [
  {
    title: 'Generative AI Foundations',
    issuer: 'AWS Academy',
    date: 'Oct 2026',
    href: 'https://www.credly.com/badges/4a4005b8-dcfe-403d-a792-e50f093a32da',
  },
  {
    title: 'Exploratory Data Analysis',
    issuer: 'NASSCOM FutureSkills Prime',
    date: '',
    href: '/docs/EDA_Certificate_NASSCOM.pdf',
  },
  {
    title: 'C++ STL',
    issuer: 'CodeChef',
    date: '',
    href: 'https://www.codechef.com/certificates/public/2ffbe90',
  },
];

export const achievements = [
  {
    title: '3rd place, ABESEC Cloud Hackathon',
    year: '2026',
    text: 'Lead engineer on a cloud-native platform with LLM pipelines.',
  },
  {
    title: 'Advanced rounds, ABESEC Battle of Brains',
    year: '2024',
    text: 'Qualified for the advanced technical rounds of the algorithmic contest.',
  },
  {
    title: '100 Days Badge, LeetCode',
    year: '2026',
    text: 'A hundred days of solving in a single year.',
  },
];
