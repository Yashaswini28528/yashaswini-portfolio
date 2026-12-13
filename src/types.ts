
export type ProjectStatus = 'Completed' | 'In Progress' | 'Coming Soon'

export interface Project {
  id: string
  title: string
  status: ProjectStatus
  summary: string
  problem: string
  description: string
  tech: string[]
  features: string[]
  /** Ordered pipeline shown as the architecture diagram. Leave empty to hide. */
  architecture?: string[]
  /** Optional architecture image, path relative to src/assets. */
  architectureImage?: string
  /** Screenshot paths relative to src/assets. */
  screenshots?: string[]
  github?: string
  demo?: string
  /** Original research paper title, when applicable. */
  researchPaper?: string
  /** URL of the original research paper. */
  researchPaperUrl?: string
}

export interface ExperienceItem {
  role: string
  company: string
  location: string
  period: string
  summary: string
  points: string[]
}

export interface SkillGroup {
  title: string
  items: string[]
}

export type LearningStatus = 'Building' | 'Learning' | 'Next'
export interface LearningItem {
  topic: string
  status: LearningStatus
  note: string
}

export interface Education {
  degree: string
  institution?: string
  year: string
  aggregate: string
}

export interface Certification {
  name: string
  issuer: string
  date: string
  url?: string
  /** Path relative to src/assets. */
  image?: string
}

export interface Testimonial {
  name: string
  designation: string
  company: string
  text: string
  /** Path relative to src/assets. */
  photo?: string
}
