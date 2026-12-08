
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

    github: 'https://github.com/Yashaswini28528/AI-Incident-Investigation-Assistant', 
    demo: 'https://incident-frontend-cu3w.onrender.com',
  },

  {
    id: 'ai-enterprise-assistant',
    title: 'AI Enterprise Assistant',
    status: 'Completed',

    summary:
      'Finding information across multiple company documents can be time-consuming. This AI-powered assistant makes enterprise knowledge accessible through natural language conversations.',

    problem:
      'Organizations store large amounts of information in PDFs, Word documents, and internal knowledge files. Employees often struggle to locate relevant information quickly, while traditional keyword-based searches may fail to understand the actual context of their questions.',

    description:
      'Developed a full-stack AI-powered enterprise knowledge assistant using Retrieval-Augmented Generation (RAG). The application processes uploaded documents, generates 384-dimensional embeddings using ONNX Runtime, and combines semantic and keyword-based retrieval using Reciprocal Rank Fusion (RRF) and Maximal Marginal Relevance (MMR) to generate context-aware answers with source citations.',

    tech: [
      'Python',
      'FastAPI',
      'React',
      'Vite',
      'PostgreSQL',
      'SQLAlchemy',
      'Groq API',
      'ONNX Runtime',
      'Hugging Face Transformers',
      'all-MiniLM-L6-v2',
      'RAG',
      'Docker',
      'Neon',
      'Render',
    ],

    features: [
      'Supports PDF, DOCX, and TXT document uploads',
      'Extracts, chunks, and indexes document content',
      'Generates 384-dimensional embeddings using ONNX Runtime',
      'Implements semantic and keyword-based hybrid retrieval',
      'Uses Reciprocal Rank Fusion (RRF) and Maximal Marginal Relevance (MMR)',
      'Generates context-aware AI responses with source citations',
      'Implements JWT authentication and role-based access control',
      'Maintains conversation history and document management',
      'Integrates calculation and structured database query tools',
    ],

    architecture: [],
    architectureImage: '',
    screenshots: [],

    github: 'https://github.com/Yashaswini28528/AI-Enterprise-Assistant',
    demo: 'https://ai-enterprise-assistant-2.onrender.com',
  },
]
