import { useState } from 'react';
import { submitLead } from '../../services/api.js';

const BUDGET_OPTIONS = ['<$1k', '$1k-$5k', '$5k-$10k', '$10k-$25k', '$25k+'];
const MESSAGE_MAX = 1000;
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const initialForm = { name: '', email: '', budget: '', message: '' };

// Client-side validation mirrors the backend's express-validator rules
// exactly (see server/middleware/validateLead.js) so a user almost
// never hits a server error that wasn't already caught here.
function validate(values) {
  const errors = {};

  if (!values.name.trim()) errors.name = 'Full name is required.';
  else if (values.name.trim().length < 2) errors.name = 'Name must be at least 2 characters.';

  if (!values.email.trim()) errors.email = 'Email address is required.';
  else if (!EMAIL_REGEX.test(values.email.trim())) errors.email = 'Enter a valid email address.';

  if (!values.budget) errors.budget = 'Select a budget range.';

  if (!values.message.trim()) errors.message = 'Tell us a bit about the project.';
  else if (values.message.trim().length < 10) errors.message = 'Message must be at least 10 characters.';
  else if (values.message.length > MESSAGE_MAX) errors.message = `Message cannot exceed ${MESSAGE_MAX} characters.`;

  return errors;
}

export default function LeadForm({ onSuccess }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const validationErrors = validate(form);
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      await submitLead(form);
      setForm(initialForm);
      setErrors({});
      onSuccess?.("Thanks — we'll be in touch shortly.", 'success');
    } catch (err) {
      // If the server rejects with field-level errors, map them back
      // onto the form instead of just showing a generic toast.
      const serverErrors = err.response?.data?.errors;
      if (serverErrors?.length) {
        const mapped = {};
        serverErrors.forEach((fieldError) => { mapped[fieldError.field] = fieldError.message; });
        setErrors(mapped);
      }
      onSuccess?.(err.response?.data?.message || 'Something went wrong. Please try again.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="lead-form" className="lead-form">
      <div className="container lead-form__inner">
        <div className="lead-form__intro">
          <p className="eyebrow">Start here</p>
          <h2>Tell us about your project</h2>
          <p>Two minutes now saves a back-and-forth email later. We read every submission.</p>
        </div>

        <form className="lead-form__card" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="name">Full name</label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={handleChange}
              aria-invalid={!!errors.name}
              aria-describedby={errors.name ? 'name-error' : undefined}
            />
            {errors.name && <span id="name-error" className="field__error">{errors.name}</span>}
          </div>

          <div className="field">
            <label htmlFor="email">Email address</label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={handleChange}
              aria-invalid={!!errors.email}
              aria-describedby={errors.email ? 'email-error' : undefined}
            />
            {errors.email && <span id="email-error" className="field__error">{errors.email}</span>}
          </div>

          <div className="field">
            <label htmlFor="budget">Budget range</label>
            <select
              id="budget"
              name="budget"
              value={form.budget}
              onChange={handleChange}
              aria-invalid={!!errors.budget}
              aria-describedby={errors.budget ? 'budget-error' : undefined}
            >
              <option value="">Select a range</option>
              {BUDGET_OPTIONS.map((b) => (
                <option key={b} value={b}>{b}</option>
              ))}
            </select>
            {errors.budget && <span id="budget-error" className="field__error">{errors.budget}</span>}
          </div>

          <div className="field">
            <div className="field__label-row">
              <label htmlFor="message">Project message</label>
              <span className="field__count">{form.message.length}/{MESSAGE_MAX}</span>
            </div>
            <textarea
              id="message"
              name="message"
              rows={5}
              maxLength={MESSAGE_MAX}
              value={form.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              aria-describedby={errors.message ? 'message-error' : undefined}
            />
            {errors.message && <span id="message-error" className="field__error">{errors.message}</span>}
          </div>

          <button type="submit" className="btn btn--primary btn--block" disabled={submitting}>
            {submitting ? 'Sending…' : 'Send project details'}
          </button>
        </form>
      </div>
    </section>
  );
}
