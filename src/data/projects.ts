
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

  {
    id: 'mmdm-benchmark',
    title: 'MMDM – Research Benchmark Implementation',
    status: 'Completed',

    summary:
      'How can language models make reliable decisions when presented with large numbers of choices? This project explores the MMDM research benchmark through an independent implementation of its evaluation workflow.',

    problem:
      'Evaluating language models on decision-making tasks becomes challenging when questions contain many candidate options. Traditional evaluation approaches may exceed model context limits, making it difficult to evaluate large choice sets consistently.',

    description:
      'Implemented an independent version of the MMDM research benchmark workflow based on the research paper. The implementation includes dataset preparation, native and hierarchical grouped-choice evaluation, prediction validation, scoring metrics, and automated tests. Validated the evaluation pipeline using a uniform prediction baseline across 5,448 dataset records.',

    tech: [
      'Python',
      'MMDM Research Benchmark',
      'LLM Evaluation',
      'Hierarchical Grouped-Choice Evaluation',
      'Dataset Preprocessing',
      'Prediction Validation',
      'Evaluation Metrics',
      'Pytest',
      'JSONL',
      'Git',
      'GitHub',
    ],

    features: [
      'Prepared and validated a dataset containing 5,448 records across 16 categories',
      'Implemented native choice evaluation and hierarchical grouped-choice evaluation',
      'Designed deterministic grouping and ranking for large candidate sets',
      'Ensured gold labels are not exposed to the model during prediction',
      'Implemented evaluation metrics including SB-F for supported native multiple-choice tasks',
      'Validated prediction and scoring workflows using a uniform baseline',
      'Added automated tests covering grouped-choice evaluation and scoring logic',
      'Documented evaluation limitations and distinctions between native and grouped probability metrics',
    ],

    architecture: [],
    architectureImage: '',
    screenshots: [],

    github: 'https://github.com/Yashaswini28528/mmdm',
    demo: '',
  },
]
