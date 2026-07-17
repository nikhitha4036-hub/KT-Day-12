import { useState } from 'react'
import './ContactPage.css'

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    program: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setSubmitted(true)
    setFormData({ name: '', email: '', program: '', message: '' })
  }

  return (
    <section className="contact-page">
      <div className="hero-banner">
        <div>
          <p className="eyebrow">Contact Us</p>
          <h1>Let us help you take the next step.</h1>
          <p>
            Whether you are exploring admissions, planning a campus visit, or seeking student support,
            our team is ready to assist you with accurate information and guidance.
          </p>
        </div>
      </div>

      <div className="contact-grid">
        <form className="inquiry-form" onSubmit={handleSubmit}>
          <h2>Inquiry Form</h2>
          <label>
            Full Name
            <input type="text" name="name" value={formData.name} onChange={handleChange} required />
          </label>
          <label>
            Email Address
            <input type="email" name="email" value={formData.email} onChange={handleChange} required />
          </label>
          <label>
            Program of Interest
            <input type="text" name="program" value={formData.program} onChange={handleChange} placeholder="e.g. Computer Science" />
          </label>
          <label>
            Message
            <textarea name="message" value={formData.message} onChange={handleChange} rows="5" required />
          </label>
          <button type="submit">Submit Inquiry</button>
          {submitted && <p className="success-text">Thank you! Your inquiry has been received.</p>}
        </form>

        <div className="campus-details">
          <h2>Campus Details</h2>
          <div className="detail-card">
            <h3>Visit Our Campus</h3>
            <p>120 Academic Avenue, Riverdale, NY 10012</p>
          </div>
          <div className="detail-card">
            <h3>Admissions Office</h3>
            <p>Open Monday to Friday, 8:00 AM – 6:00 PM</p>
          </div>
          <div className="detail-card">
            <h3>Student Services</h3>
            <p>Library, counseling, academic advising, and career placement support available.</p>
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactPage
