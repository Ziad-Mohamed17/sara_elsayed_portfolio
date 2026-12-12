import { motion } from 'framer-motion';
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { useState } from 'react';
import { designerProfile } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import MagneticButton from './MagneticButton';
import './Contact.css';

const INITIAL_FORM = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export default function Contact() {
  const reducedMotion = useReducedMotion();
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState(null); // { type: 'mailto' | 'sent' | 'error', text: string }
  const [submitting, setSubmitting] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please add a short subject for your inquiry.';
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please share a bit more detail (at least 10 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (status) {
      setStatus(null);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(designerProfile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;
    if (endpoint) {
      setSubmitting(true);
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify(form),
        });
        if (!res.ok) {
          throw new Error('Submission failed');
        }
        setStatus({
          type: 'sent',
          text: 'Your message was delivered successfully. Thank you for reaching out!',
        });
        setForm(INITIAL_FORM);
      } catch {
        setStatus({
          type: 'error',
          text: `Could not reach the form service right now. Please email ${designerProfile.email} directly.`,
        });
      } finally {
        setSubmitting(false);
      }
      return;
    }

    // Honest client-side mailto handoff when no backend endpoint is configured
    const subjectEncoded = encodeURIComponent(`[Portfolio] ${form.subject.trim()}`);
    const bodyEncoded = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    );
    window.location.href = `mailto:${designerProfile.email}?subject=${subjectEncoded}&body=${bodyEncoded}`;
    setStatus({
      type: 'mailto',
      text: `Opening your email client with your draft addressed to ${designerProfile.email}. Send the email from your mail app to complete delivery.`,
    });
  };

  return (
    <section id="contact" className="section contact-section">
      <div className="contact-ambient" aria-hidden="true">
        <div className="contact-ring contact-ring--outer" />
        <div className="contact-ring contact-ring--inner" />
      </div>

      <div className="container contact-grid">
        {/* Left Info Column */}
        <motion.div
          className="contact-info"
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="eyebrow">Get in Touch</span>
          <h2 className="section-title">
            Have a Project <span className="editorial-italic">in Mind?</span>
          </h2>
          <p className="contact-lead">
            Let&apos;s turn your ideas into meaningful digital experiences.
          </p>

          <div className="contact-cards">
            <div className="contact-detail-card glass-card">
              <div className="contact-detail-card__icon">
                <Mail size={18} />
              </div>
              <div className="contact-detail-card__body">
                <span>Email</span>
                <a href={`mailto:${designerProfile.email}`}>{designerProfile.email}</a>
              </div>
              <button
                type="button"
                className="copy-email-btn"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
              >
                {copied ? <Check size={15} /> : <Copy size={15} />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
            </div>

            <div className="contact-detail-card glass-card">
              <div className="contact-detail-card__icon">
                <Phone size={18} />
              </div>
              <div className="contact-detail-card__body">
                <span>Phone</span>
                <a href={`tel:${designerProfile.phone}`}>{designerProfile.phone}</a>
              </div>
            </div>

            <div className="contact-detail-card glass-card">
              <div className="contact-detail-card__icon">
                <MapPin size={18} />
              </div>
              <div className="contact-detail-card__body">
                <span>Location</span>
                <strong>{designerProfile.location}</strong>
              </div>
            </div>
          </div>

          <div className="contact-socials">
            {designerProfile.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="contact-social-pill glass-card"
              >
                <span>{social.label}</span>
                <ArrowUpRight size={15} />
              </a>
            ))}
          </div>
        </motion.div>

        {/* Right Form Column */}
        <motion.form
          className="contact-form glass-card"
          onSubmit={handleSubmit}
          noValidate
          initial={reducedMotion ? false : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="form-row">
            <div className="form-field">
              <label htmlFor="contact-name">Name</label>
              <input
                id="contact-name"
                name="name"
                type="text"
                placeholder="Your full name"
                value={form.name}
                onChange={handleChange}
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <span className="field-error">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="contact-email">Email</label>
              <input
                id="contact-email"
                name="email"
                type="email"
                placeholder="you@example.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <span className="field-error">{errors.email}</span>}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="contact-subject">Subject</label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              placeholder="Mobile app UI/UX, landing page, visual design..."
              value={form.subject}
              onChange={handleChange}
              aria-invalid={Boolean(errors.subject)}
            />
            {errors.subject && <span className="field-error">{errors.subject}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="contact-message">Message</label>
            <textarea
              id="contact-message"
              name="message"
              rows={5}
              placeholder="Tell me about your project goals, timeline, and ideas..."
              value={form.message}
              onChange={handleChange}
              aria-invalid={Boolean(errors.message)}
            />
            {errors.message && <span className="field-error">{errors.message}</span>}
          </div>

          {status && (
            <div className={`form-status form-status--${status.type}`} role="status">
              <AlertCircle size={17} />
              <span>{status.text}</span>
            </div>
          )}

          <div className="form-actions">
            <MagneticButton
              type="submit"
              className="btn btn-primary"
              disabled={submitting}
            >
              <Send size={16} />
              <span>{submitting ? 'Sending...' : 'Send Message'}</span>
            </MagneticButton>
          </div>
        </motion.form>
      </div>
    </section>
  );
}
