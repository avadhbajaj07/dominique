'use client';

import { useState, type FormEvent } from 'react';
import { connectFormContent } from '../data/connectContent';
import { MaskingTape } from './MaskingTape';
import { PaperLabel } from './PaperLabel';
import { ScrapbookButton } from './ScrapbookButton';

type FormStatus =
  | { state: 'idle' }
  | { state: 'submitting' }
  | { state: 'success'; message: string }
  | { state: 'error'; message: string };

export function ConnectForm() {
  const { fields } = connectFormContent;

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [service, setService] = useState('');
  const [concern, setConcern] = useState('');
  const [hearAbout, setHearAbout] = useState('');
  const [referralName, setReferralName] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ state: 'submitting' });

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          service,
          concern,
          hearAbout,
          referralName,
          website: honeypot,
        }),
      });

      const data = (await response.json()) as { ok?: boolean; message?: string; error?: string };

      if (!response.ok || !data.ok) {
        setStatus({
          state: 'error',
          message:
            data.error ??
            'Something went wrong while sending your message. Please email hello@dominiquevellutini.com directly.',
        });
        return;
      }

      setStatus({
        state: 'success',
        message:
          data.message ??
          'Thank you! Your message has been received and Dominique will be in touch soon.',
      });
      setFullName('');
      setEmail('');
      setService('');
      setConcern('');
      setHearAbout('');
      setReferralName('');
    } catch {
      setStatus({
        state: 'error',
        message:
          'Unable to reach the server right now. Please email hello@dominiquevellutini.com directly.',
      });
    }
  }

  return (
    <div id="contact-form" className="connect-form-card">
      <MaskingTape rotation={-2} />

      <div className="connect-form-card__header">
        <PaperLabel variant="yellow" size="md" rotation={-1.2}>
          {connectFormContent.kicker}
        </PaperLabel>
        <p className="connect-form-card__intro">{connectFormContent.intro}</p>
      </div>

      <form className="scrapbook-form" onSubmit={handleSubmit} noValidate={false}>
        {/* Honeypot anti-spam field */}
        <div className="sr-only" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={honeypot}
            onChange={(e) => setHoneypot(e.target.value)}
          />
        </div>

        <div className="scrapbook-field">
          <label htmlFor="form-field-name" className="scrapbook-label">
            {fields.fullNameLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id="form-field-name"
            name="fullName"
            type="text"
            required
            className="scrapbook-input"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </div>

        <div className="scrapbook-field">
          <label htmlFor="form-field-email" className="scrapbook-label">
            {fields.emailLabel} <span aria-hidden="true">*</span>
          </label>
          <input
            id="form-field-email"
            name="email"
            type="email"
            required
            className="scrapbook-input"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <fieldset className="scrapbook-fieldset">
          <legend className="scrapbook-label">
            {fields.serviceLabel} <span aria-hidden="true">*</span>
          </legend>
          <div className="scrapbook-radio-group">
            {fields.serviceOptions.map((option, idx) => (
              <label key={option} className="scrapbook-radio-label">
                <input
                  type="radio"
                  name="service"
                  value={option}
                  required={idx === 0}
                  checked={service === option}
                  onChange={() => setService(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="scrapbook-field">
          <label htmlFor="form-field-concern" className="scrapbook-label">
            {fields.concernLabel} <span aria-hidden="true">*</span>
          </label>
          <textarea
            id="form-field-concern"
            name="concern"
            rows={4}
            required
            className="scrapbook-input scrapbook-textarea"
            value={concern}
            onChange={(e) => setConcern(e.target.value)}
          />
        </div>

        <fieldset className="scrapbook-fieldset">
          <legend className="scrapbook-label">{fields.hearAboutLabel}</legend>
          <div className="scrapbook-radio-group">
            {fields.hearAboutOptions.map((option) => (
              <label key={option} className="scrapbook-radio-label">
                <input
                  type="radio"
                  name="hearAbout"
                  value={option}
                  checked={hearAbout === option}
                  onChange={() => setHearAbout(option)}
                />
                <span>{option}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="scrapbook-field">
          <label htmlFor="form-field-referral" className="scrapbook-label">
            {fields.referralLabel}
          </label>
          <input
            id="form-field-referral"
            name="referralName"
            type="text"
            className="scrapbook-input"
            value={referralName}
            onChange={(e) => setReferralName(e.target.value)}
          />
        </div>

        {status.state === 'success' && (
          <div className="form-feedback form-feedback--success" role="status">
            {status.message}
          </div>
        )}

        {status.state === 'error' && (
          <div className="form-feedback form-feedback--error" role="alert">
            {status.message}
          </div>
        )}

        <div className="scrapbook-form__submit">
          <ScrapbookButton
            type="submit"
            variant="painted"
            icon="envelope"
            size="primary"
            rotation={-1.2}
            disabled={status.state === 'submitting'}
          >
            {status.state === 'submitting' ? 'Sending…' : fields.submitLabel}
          </ScrapbookButton>
        </div>
      </form>
    </div>
  );
}
