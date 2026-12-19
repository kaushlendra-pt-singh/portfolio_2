// ─────────────────────────────────────────────────────────────────────────────
// skills.js — your tech stack, grouped.
// `icon` is a Simple Icons slug name (see https://simpleicons.org). Leave it out
// (or set null) for a plain text chip. Unknown names silently fall back to text.
// ─────────────────────────────────────────────────────────────────────────────

export const skillGroups = [
  {
    title: 'Languages',
    items: [
      { name: 'Python', icon: 'siPython' },
      { name: 'JavaScript', icon: 'siJavascript' },
      { name: 'TypeScript', icon: 'siTypescript' },
      { name: 'Java', icon: 'siOpenjdk' },
      { name: 'C++', icon: 'siCplusplus' },
      { name: 'C', icon: 'siC' },
      { name: 'SQL', icon: null },
    ],
  },
  {
    title: 'AI / ML & Agents',
    items: [
      { name: 'LangChain', icon: 'siLangchain' },
      { name: 'LangGraph', icon: null },
      { name: 'scikit-learn', icon: 'siScikitlearn' },
      { name: 'LightGBM', icon: null },
      { name: 'Streamlit', icon: 'siStreamlit' },
      { name: 'Groq · Gemini · Mistral', icon: null },
    ],
  },
  {
    title: 'Backend',
    items: [
      { name: 'Node.js', icon: 'siNodedotjs' },
      { name: 'Express', icon: 'siExpress' },
      { name: 'FastAPI', icon: 'siFastapi' },
      { name: 'Bun', icon: 'siBun' },
      { name: 'BullMQ', icon: null },
      { name: 'REST · Microservices · RBAC', icon: null },
    ],
  },
  {
    title: 'Frontend',
    items: [
      { name: 'React', icon: 'siReact' },
      { name: 'Next.js', icon: 'siNextdotjs' },
      { name: 'Tailwind CSS', icon: 'siTailwindcss' },
      { name: 'Framer Motion', icon: 'siFramer' },
      { name: 'GSAP', icon: 'siGreensock' },
    ],
  },
  {
    title: 'Data',
    items: [
      { name: 'PostgreSQL', icon: 'siPostgresql' },
      { name: 'MongoDB', icon: 'siMongodb' },
      { name: 'Redis', icon: 'siRedis' },
      { name: 'Firebase', icon: 'siFirebase' },
    ],
  },
  {
    title: 'Cloud & DevOps',
    items: [
      { name: 'AWS', icon: null },
      { name: 'Azure', icon: null },
      { name: 'Docker', icon: 'siDocker' },
      { name: 'CI/CD', icon: 'siGithubactions' },
      { name: 'Git', icon: 'siGit' },
      { name: 'Vercel · Render · Netlify', icon: null },
    ],
  },
];
