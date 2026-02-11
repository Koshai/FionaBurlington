/**
 * Contact Us page with form.
 */
import { useState } from 'react';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';

export function ContactPage() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In production, this would send to backend / email service
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="max-w-xl mx-auto px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold text-[var(--color-brand)] mb-4">Thank You</h1>
        <p className="text-[var(--color-brand-muted)] mb-8">
          We've received your message and will get back to you within 24 hours.
        </p>
        <Button variant="primary" onClick={() => setSubmitted(false)}>
          Send Another Message
        </Button>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-12 md:py-16">
      <h1 className="text-3xl md:text-4xl font-semibold text-[var(--color-brand)] mb-2">
        Contact Us
      </h1>
      <p className="text-[var(--color-brand-muted)] mb-10">
        We'd love to hear from you. Fill out the form below or reach us directly.
      </p>

      <div className="grid md:grid-cols-3 gap-12">
        {/* Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <Input
                label="Name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="Your full name"
              />
              <Input
                label="Email"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                placeholder="your@email.com"
              />
            </div>

            <Input
              label="Subject"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              required
              placeholder="What is your enquiry about?"
            />

            <div>
              <label htmlFor="message" className="text-sm font-medium text-[var(--color-brand)] mb-2 block">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={6}
                required
                placeholder="Tell us how we can help..."
                className="w-full px-4 py-2 border border-[var(--color-brand)]/20 rounded text-sm focus:outline-none focus:ring-2 focus:ring-[var(--color-accent)] bg-[var(--color-cream)] resize-none"
              />
            </div>

            <Button type="submit" variant="primary" size="lg">
              Send Message
            </Button>
          </form>
        </div>

        {/* Contact info */}
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand)] mb-3">
              Email
            </h3>
            <a href="mailto:support@fionaburlington.com" className="text-[var(--color-accent)] hover:underline">
              support@fionaburlington.com
            </a>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand)] mb-3">
              Phone
            </h3>
            <p className="text-[var(--color-brand-muted)]">+44 (0) 20 7946 0958</p>
            <p className="text-xs text-[var(--color-brand-muted)] mt-1">Mon-Fri 9am - 6pm GMT</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand)] mb-3">
              Address
            </h3>
            <p className="text-[var(--color-brand-muted)] text-sm leading-relaxed">
              Fiona Burlington<br />
              17 Burlington Arcade<br />
              London W1J 0QJ<br />
              United Kingdom
            </p>
          </div>
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--color-brand)] mb-3">
              Customer Care Hours
            </h3>
            <p className="text-[var(--color-brand-muted)] text-sm">
              Monday – Friday: 9am – 6pm<br />
              Saturday: 10am – 4pm<br />
              Sunday: Closed
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
