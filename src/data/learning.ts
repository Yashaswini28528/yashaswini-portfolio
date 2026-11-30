import type { LearningItem } from '../types'

/** Honest status per topic: 'Building' | 'Learning' | 'Next'. Edit as you progress. */
export const learning: LearningItem[] = [
  { topic: 'Generative AI and LLM applications', status: 'Building', note: 'Integrating hosted and local models into a working application.' },
  { topic: 'RAG architectures', status: 'Building', note: 'Chunking, embedding and retrieving context to ground model answers.' },
  { topic: 'Vector databases', status: 'Building', note: 'Storing and querying embeddings with ChromaDB.' },
  { topic: 'AI application development', status: 'Building', note: 'Turning LLM prototypes into usable software.' },
  { topic: 'AI agents and tool calling', status: 'Learning', note: 'How models decide when and how to call tools.' },
  { topic: 'Model evaluation', status: 'Learning', note: 'Measuring whether LLM outputs are actually correct and useful.' },
  { topic: 'Cloud deployment', status: 'Next', note: 'Deploying AI applications with Docker and Azure.' },
]
