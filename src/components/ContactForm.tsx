'use client';

import React, { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function ContactForm() {
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  function clearError(field: string) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(false);

    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Please enter your full name.';
    if (!isValidPhone(phone.trim())) nextErrors.phone = 'Please enter a valid phone number.';
    if (!EMAIL_REGEX.test(email.trim())) nextErrors.email = 'Please enter a valid email address.';
    if (message.trim().length < 10) {
      nextErrors.message = 'Please enter a message of at least 10 characters.';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setFullName('');
    setPhone('');
    setEmail('');
    setMessage('');
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="vahaan-form" noValidate>
      <h3 className="form-heading">Send Us a Message</h3>

      <div className="form-field">
        <label htmlFor="contact-name" className="form-label">
          Full Name <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="contact-name"
          className={`form-input ${errors.fullName ? 'is-invalid' : ''}`}
          placeholder="Enter your full name"
          autoComplete="name"
          value={fullName}
          onChange={(e) => {
            setFullName(e.target.value);
            clearError('fullName');
          }}
        />
        {errors.fullName && <span className="field-error" role="alert">{errors.fullName}</span>}
      </div>

      <div className="form-row-2">
        <div className="form-field">
          <label htmlFor="contact-phone" className="form-label">
            Phone Number <span className="required-star" aria-hidden="true">*</span>
          </label>
          <input
            type="tel"
            id="contact-phone"
            className={`form-input ${errors.phone ? 'is-invalid' : ''}`}
            placeholder="e.g. +91 98765 43210"
            autoComplete="tel"
            value={phone}
            onChange={(e) => {
              setPhone(e.target.value);
              clearError('phone');
            }}
          />
          {errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}
        </div>

        <div className="form-field">
          <label htmlFor="contact-email" className="form-label">
            Email <span className="required-star" aria-hidden="true">*</span>
          </label>
          <input
            type="email"
            id="contact-email"
            className={`form-input ${errors.email ? 'is-invalid' : ''}`}
            placeholder="you@example.com"
            autoComplete="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              clearError('email');
            }}
          />
          {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
        </div>
      </div>

      <div className="form-field">
        <label htmlFor="contact-message" className="form-label">
          Message <span className="required-star" aria-hidden="true">*</span>
        </label>
        <textarea
          id="contact-message"
          rows={4}
          className={`form-input form-textarea ${errors.message ? 'is-invalid' : ''}`}
          placeholder="Tell us how we can assist you..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            clearError('message');
          }}
        />
        {errors.message && <span className="field-error" role="alert">{errors.message}</span>}
      </div>

      <button type="submit" className="btn btn-primary btn-lg btn-full">
        Submit Message
      </button>

      {submitted && (
        <div className="form-success-banner" role="status">
          <strong>Message received.</strong> Thank you for contacting VAHAAN CARE. Our team will get
          back to you shortly.
        </div>
      )}
    </form>
  );
}
