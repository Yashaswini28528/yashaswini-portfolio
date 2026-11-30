const profileFiles = import.meta.glob<string>('../assets/profile/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })
const resumeFiles = import.meta.glob<string>('../assets/resume/*.pdf', { eager: true, query: '?url', import: 'default' })
const otherFiles = import.meta.glob<string>('../assets/{projects,certificates,testimonials}/**/*.{png,jpg,jpeg,webp,avif,svg,gif}', { eager: true, query: '?url', import: 'default' })

const first = (files: Record<string, string>) => Object.values(files)[0] ?? null

/** URL of the first image in src/assets/profile, or null (placeholder is shown). */
export const profileUrl: string | null = first(profileFiles)

/** URL of the first PDF in src/assets/resume, or null. */
export const resumeUrl: string | null = first(resumeFiles)

/** Resolve a path relative to src/assets (e.g. 'projects/x/a.png'). Returns null if missing. */
export function asset(path?: string): string | null {
  if (!path) return null
  return otherFiles[`../assets/${path}`] ?? null
}

export function assets(paths?: string[]): string[] {
  return (paths ?? []).map(asset).filter((p): p is string => Boolean(p))
}
