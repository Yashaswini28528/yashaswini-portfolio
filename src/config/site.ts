
export const site = {
  name: 'Yashaswini S',
  firstName: 'Yashaswini',

  headline: 'Aspiring AI Engineer | Software Developer',
  title: 'Software Developer transitioning into AI Engineering',

  intro:
    'I am a Software Developer with experience in full-stack application development, currently focused on building practical AI-powered applications using Generative AI, LLMs, RAG and AI agents.',

  location: 'Mysore, Karnataka, India',
  availability: 'Open to AI Engineering and Software Development opportunities',

  email: 'yashu8097@gmail.com',
  linkedin: 'https://www.linkedin.com/in/yashaswini-s-',
  github: 'https://github.com/Yashaswini28528',

  resumeLastUpdated: 'November 2026',
  resumeFileName: 'Yashaswini_S_Resume.pdf',

  profileAlt: 'Portrait of Yashaswini S',
}

export const nav = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'journey', label: 'Learning' },
  { id: 'contact', label: 'Contact' },
]

export const emailConfig = {
  serviceId: import.meta.env.VITE_EMAILJS_SERVICE_ID ?? '',
  templateId: import.meta.env.VITE_EMAILJS_TEMPLATE_ID ?? '',
  publicKey: import.meta.env.VITE_EMAILJS_PUBLIC_KEY ?? '',
}
console.log('EmailJS configuration check:', {
  serviceId: Boolean(emailConfig.serviceId),
  templateId: Boolean(emailConfig.templateId),
  publicKey: Boolean(emailConfig.publicKey),
})