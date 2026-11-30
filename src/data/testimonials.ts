import type { Testimonial } from '../types'

/**
 * Only add real testimonials, with the person's permission.
 * While this list is empty the Testimonials section is hidden automatically.
 * Example: { name: '...', designation: '...', company: '...', text: '...', photo: 'testimonials/name.jpg' }
 */
export const testimonials: Testimonial[] = []
