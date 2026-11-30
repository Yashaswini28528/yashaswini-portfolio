import type { SkillGroup } from '../types'

/** Add, remove or reorder freely. Only list what you have studied or used. */
export const skills: SkillGroup[] = [
  { title: 'Programming Languages', items: ['Python', 'Java', 'C#', 'JavaScript', 'TypeScript', 'SQL'] },
  { title: 'Frontend Development', items: ['React', 'HTML5', 'CSS3', 'TypeScript'] },
  { title: 'Backend Development', items: ['ASP.NET',  'Node.js', 'REST APIs'] },
  { title: 'Databases', items: ['PostgreSQL',  'SQL', 'Database design'] },
  {
    title: 'AI and Generative AI',
    items: [
      'Generative AI',
      'Large Language Models (LLMs)',
      'Retrieval-Augmented Generation (RAG)',
      'LangChain',
      'AI Agents and Tool Calling',
      'Embeddings and Vector Databases',
      'Prompt Engineering',
      'LLM Integration',
      'Model Evaluation',
    ],
  },
  {
    title: 'Cloud and Development Tools',
    items: ['Microsoft Azure', 'Git and GitHub', 'Docker', 'Kubernetes fundamentals', 'CI/CD fundamentals'],
  },
]
