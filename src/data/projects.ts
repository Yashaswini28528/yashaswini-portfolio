
import type { Project } from '../types'

export const projects: Project[] = [
  {
    id: 'incident-assistant',
    title: 'AI Incident Investigation Assistant',
    status: 'Completed',

    summary:
      'Struggling to trace the root cause of an application error? This AI assistant helps turn technical logs into actionable investigation insights.',

    problem:
      'Software engineers often spend valuable time manually analyzing application logs, searching technical documentation, and tracing possible causes when incidents occur. This makes troubleshooting slower and more challenging.',

    description:
      'Built an AI-powered incident investigation assistant that analyzes application logs, retrieves relevant technical knowledge using RAG, and generates structured investigation reports with potential causes and recommended troubleshooting steps.',

    tech: [
      'Python',
      'FastAPI',
      'Streamlit',
      'LangChain',
      'Google Gemini Embeddings',
      'Groq API',
      'ChromaDB',
      'RAG',
      'Pydantic',
      'Pytest',
    ],

    features: [
      'Analyzes application logs to identify potential issues',
      'Uses semantic retrieval to find relevant technical knowledge',
      'Grounds AI responses using Retrieval-Augmented Generation (RAG)',
      'Inspects source code when logs contain relevant code references',
      'Generates structured reports with possible causes and recommended checks',
      'Supports contextual follow-up questions during investigations',
      'Includes automated testing and RAG evaluation',
    ],

    architecture: [],
    architectureImage: '',
    screenshots: [],

    github: '', // Add your GitHub repository URL
    demo: 'https://incident-frontend-cu3w.onrender.com',
  },
]
