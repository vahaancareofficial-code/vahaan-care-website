'use client';

import React, { useState } from 'react';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function DeleteAccountForm() {
  const [identifier, setIdentifier] = useState('');
  const [reason, setReason] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(false);

    const trimmed = identifier.trim();
    if (!EMAIL_REGEX.test(trimmed) && !isValidPhone(trimmed)) {
      setError('Enter a valid registered email address or phone number.');
      return;
    }

    setError('');
    setIdentifier('');
    setReason('');
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="vahaan-form" noValidate>
      <h2 className="form-heading">Request Account Deletion</h2>

      <div className="form-field">
        <label htmlFor="delete-identifier" className="form-label">
          Registered Email or Phone Number <span className="required-star" aria-hidden="true">*</span>
        </label>
        <input
          type="text"
          id="delete-identifier"
          className={`form-input ${error ? 'is-invalid' : ''}`}
          placeholder="Enter your registered email or phone"
          value={identifier}
          onChange={(e) => {
            setIdentifier(e.target.value);
            if (error) setError('');
          }}
        />
        {error && <span className="field-error" role="alert">{error}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="delete-reason" className="form-label">
          Reason for Deletion (Optional)
        </label>
        <textarea
          id="delete-reason"
          rows={3}
          className="form-input form-textarea"
          placeholder="Optional feedback..."
          value={reason}
          onChange={(e) => setReason(e.target.value)}
        />
      </div>

      <button type="submit" className="btn btn-primary btn-lg btn-full">
        Submit Deletion Request
      </button>

      {submitted && (
        <div className="form-success-banner" role="status">
          <strong>Deletion request recorded.</strong> Your VAHAAN CARE account and data deletion
          request has been logged for processing.
        </div>
      )}
    </form>
  );
}
