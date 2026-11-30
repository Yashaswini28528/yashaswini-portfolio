
import { useRef, useState, type FormEvent } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
  X,
} from 'lucide-react'
import emailjs from '@emailjs/browser'
import Section from '../components/Section'
import SocialLinks from '../components/SocialLinks'
import { emailConfig, site } from '../config/site'

type Status = 'idle' | 'sending' | 'success' | 'error'
type Fields = 'name' | 'email' | 'subject' | 'message'
type Errors = Partial<Record<Fields, string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(values: Record<Fields, string>): Errors {
  const errors: Errors = {}

  if (values.name.trim().length < 2) {
    errors.name = 'Please enter your full name.'
  }

  if (!EMAIL_RE.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }

  if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must contain at least 3 characters.'
  }

  if (values.message.trim().length < 10) {
    errors.message = 'Message must contain at least 10 characters.'
  }

  return errors
}

export default function Contact() {
  const [status, setStatus] = useState<Status>('idle')
  const [errors, setErrors] = useState<Errors>({})
  const [feedback, setFeedback] = useState('')
  const busy = useRef(false)

  function closeFeedback() {
    setStatus('idle')
    setFeedback('')
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    console.log('CONTACT FORM: SUBMIT EVENT FIRED')

    event.preventDefault()

    if (busy.current) {
      console.log('CONTACT FORM: Submission already in progress')
      return
    }

    const form = event.currentTarget

    const values: Record<Fields, string> = {
      name: String(new FormData(form).get('name') ?? '').trim(),
      email: String(new FormData(form).get('email') ?? '').trim(),
      subject: String(new FormData(form).get('subject') ?? '').trim(),
      message: String(new FormData(form).get('message') ?? '').trim(),
    }

    console.log('CONTACT FORM: Validating fields')

    const validationErrors = validate(values)
    setErrors(validationErrors)

    if (Object.keys(validationErrors).length > 0) {
      setStatus('idle')
      setFeedback('Please correct the highlighted fields.')
      console.log('CONTACT FORM: Validation failed', validationErrors)
      return
    }

    const { serviceId, templateId, publicKey } = emailConfig

    console.log('CONTACT FORM: EmailJS configuration', {
      serviceIdPresent: Boolean(serviceId),
      templateIdPresent: Boolean(templateId),
      publicKeyPresent: Boolean(publicKey),
    })

    if (!serviceId || !templateId || !publicKey) {
      setStatus('error')
      setFeedback(
        `Email service is not configured. Please contact me directly at ${site.email}.`
      )
      return
    }

    busy.current = true
    setStatus('sending')
    setFeedback('Sending your message...')

    console.log('CONTACT FORM: Sending request to EmailJS')

    try {
      const response = await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: values.name,
          reply_to: values.email,
          subject: values.subject,
          message: values.message,
        },
        {
          publicKey: publicKey,
        }
      )

      console.log('CONTACT FORM: EmailJS response', {
        status: response.status,
        text: response.text,
      })

      if (response.status !== 200) {
        throw new Error(
          `EmailJS returned status ${response.status}: ${response.text}`
        )
      }

      setStatus('success')
      setFeedback(
        'Thank you for reaching out! Your message has been sent successfully. I will get back to you as soon as possible.'
      )

      form.reset()
      setErrors({})
    } catch (error: unknown) {
      console.error('CONTACT FORM: EMAILJS ERROR', error)

      const errorMessage =
        error instanceof Error
          ? error.message
          : String(error)

      setStatus('error')
      setFeedback(
        `Your message could not be sent. ${errorMessage}`
      )
    } finally {
      busy.current = false
    }
  }

  const field = (
    id: Fields,
    label: string,
    type = 'text',
    autoComplete?: string
  ) => (
    <div className="field">
      <label htmlFor={id}>{label}</label>

      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        aria-invalid={Boolean(errors[id])}
        aria-describedby={errors[id] ? `${id}-err` : undefined}
        disabled={status === 'sending'}
        required
      />

      {errors[id] && (
        <p className="field__err" id={`${id}-err`}>
          {errors[id]}
        </p>
      )}
    </div>
  )

  return (
    <Section
      id="contact"
      title="Contact"
      lead="Hiring, collaborating, or just curious about the work? Send a message."
    >
      <div className="contact">
        <ul className="contact__info">
          <li>
            <Mail size={18} />
            <a className="link" href={`mailto:${site.email}`}>
              {site.email}
            </a>
          </li>

          <li>
            <MapPin size={18} />
            {site.location}
          </li>

          <li>
            <SocialLinks />
          </li>
        </ul>

        <form
          className="form"
          onSubmit={onSubmit}
          noValidate
          aria-busy={status === 'sending'}
        >
          {field('name', 'Full name', 'text', 'name')}

          {field('email', 'Email address', 'email', 'email')}

          {field('subject', 'Subject')}

          <div className="field">
            <label htmlFor="message">Message</label>

            <textarea
              id="message"
              name="message"
              rows={6}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={
                errors.message ? 'message-err' : undefined
              }
              disabled={status === 'sending'}
              required
            />

            {errors.message && (
              <p className="field__err" id="message-err">
                {errors.message}
              </p>
            )}
          </div>

          <button
            className="btn btn--primary"
            type="submit"
            disabled={status === 'sending'}
            onClick={() => {
              console.log('CONTACT FORM: SEND BUTTON CLICKED')
            }}
          >
            {status === 'sending' ? (
              <>
                <Loader2 size={16} className="spin" />
                Sending...
              </>
            ) : (
              <>
                <Send size={16} />
                Send message
              </>
            )}
          </button>

          {feedback && (
            <p
              role="status"
              aria-live="polite"
              className={`feedback feedback--${status}`}
            >
              {feedback}
            </p>
          )}
        </form>
      </div>

      {(status === 'success' || status === 'error') && (
        <div
          className="contact-modal__backdrop"
          onClick={closeFeedback}
        >
          <div
            className={`contact-modal contact-modal--${status}`}
            role="dialog"
            aria-modal="true"
            aria-labelledby="contact-modal-title"
            aria-describedby="contact-modal-description"
            onClick={(event) => event.stopPropagation()}
          >
            <button
              className="contact-modal__close"
              type="button"
              onClick={closeFeedback}
              aria-label="Close message"
            >
              <X size={20} />
            </button>

            <div className="contact-modal__icon">
              {status === 'success' ? (
                <CheckCircle2 size={30} />
              ) : (
                <AlertCircle size={30} />
              )}
            </div>

            <h3 id="contact-modal-title">
              {status === 'success'
                ? 'Message sent successfully!'
                : 'Message could not be sent'}
            </h3>

            <p id="contact-modal-description">{feedback}</p>

            <button
              className="btn btn--primary contact-modal__action"
              type="button"
              onClick={closeFeedback}
            >
              {status === 'success' ? 'Done' : 'Close'}
            </button>
          </div>
        </div>
      )}
    </Section>
  )
}
