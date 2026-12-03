import { useState } from 'react'
import './NotifyForm.css'

const NotifyForm = () => {
  const [email, setEmail] = useState('')
  const [emailInvalid, setEmailInvalid] = useState(false)
  const [status, setStatus] = useState('idle') // idle, loading, success, error
  const [message, setMessage] = useState('')

  const handleSubmit = async (e) => {
    e.preventDefault()

    // Basic email validation
    if (!email || !email.includes('@')) {
      setStatus('error')
      setEmailInvalid(true)
      setMessage('Please enter a valid email address')
      return
    }

    setEmailInvalid(false)
    setStatus('loading')
    setMessage('Submitting your request...')

    try {
      const response = await fetch('https://seenthem.azurewebsites.net/notified', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
      })

      const data = await response.json()

      if (response.ok && data.success) {
        setStatus('success')
        setMessage(data.message || 'Thanks! We\'ll notify you when SeenThem launches.')
        setEmail('')
      } else if (response.status === 429) {
        // Rate limit exceeded
        const retryAfter = response.headers.get('Retry-After')
        setStatus('error')
        setMessage(`Too many requests. Please try again in ${retryAfter || 60} seconds.`)
      } else if (response.status === 400) {
        // Validation error
        setStatus('error')
        setEmailInvalid(true)
        setMessage(data.message || 'Invalid email address format.')
      } else {
        // Other errors
        setStatus('error')
        setEmailInvalid(false)
        setMessage(data.message || 'Something went wrong. Please try again.')
      }
    } catch (error) {
      setStatus('error')
      setEmailInvalid(false)
      setMessage('Failed to submit. Please check your connection and try again.')
      console.error('Error submitting notification request:', error)
    }
  }

  const handleEmailChange = (event) => {
    setEmail(event.target.value)
    setEmailInvalid(false)
    if (status === 'error') {
      setStatus('idle')
      setMessage('')
    }
  }

  return (
    <div className="notify-form-wrapper">
      <form onSubmit={handleSubmit} className="notify-form">
        <div className="form-content">
          <div className="notify-field">
            <label htmlFor="notify-email" className="notify-label">Email address</label>
            <input
              id="notify-email"
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={handleEmailChange}
              disabled={status === 'loading' || status === 'success'}
              aria-invalid={emailInvalid}
              aria-describedby={emailInvalid ? 'notify-email-message' : undefined}
              className="notify-input"
              required
            />
          </div>
          <button
            type="submit"
            disabled={status === 'loading' || status === 'success'}
            className="notify-button"
          >
            {status === 'loading' ? 'Submitting...' : status === 'success' ? 'Submitted!' : 'Notify Me'}
          </button>
        </div>
        {message && (
          <div
            id="notify-email-message"
            className={`notify-message ${status}`}
            role={status === 'error' ? 'alert' : 'status'}
            aria-live={status === 'error' ? 'assertive' : 'polite'}
            aria-atomic="true"
          >
            {message}
          </div>
        )}
      </form>
    </div>
  )
}

export default NotifyForm
