'use client';

import React, { useEffect, useState } from 'react';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function PartnerModal({ isOpen, onClose }: PartnerModalProps) {
  const [ownerName, setOwnerName] = useState('');
  const [garageName, setGarageName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [specialty, setSpecialty] = useState('');
  const [notes, setNotes] = useState('');
  const [confirmed, setConfirmed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;
    setSubmitted(false);
    setErrors({});
    document.body.style.overflow = 'hidden';

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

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
    if (ownerName.trim().length < 2) nextErrors.ownerName = 'Enter the owner or mechanic name.';
    if (garageName.trim().length < 2) nextErrors.garageName = 'Enter your garage or workshop name.';
    if (!isValidPhone(phone.trim())) nextErrors.phone = 'Enter a valid phone number.';
    if (!EMAIL_REGEX.test(email.trim())) nextErrors.email = 'Enter a valid email address.';
    if (city.trim().length < 2) nextErrors.city = 'Enter your city and locality.';
    if (!specialty) nextErrors.specialty = 'Select your primary specialization.';
    if (!confirmed) nextErrors.confirmed = 'Please confirm your independent partner status.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setOwnerName('');
    setGarageName('');
    setPhone('');
    setEmail('');
    setCity('');
    setSpecialty('');
    setNotes('');
    setConfirmed(false);
    setSubmitted(true);
  }

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <p className="modal-eyebrow">Service Partner Network</p>
            <h2 className="modal-title" id="partner-modal-title">
              Become a VAHAAN CARE Partner
            </h2>
          </div>
          <button
            type="button"
            className="icon-close-btn modal-close-btn"
            onClick={onClose}
            aria-label="Close modal"
          >
            <svg
              viewBox="0 0 24 24"
              width="22"
              height="22"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit} className="vahaan-form" noValidate>
          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="partner-name" className="form-label">
                Owner / Mechanic Name <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="partner-name"
                className={`form-input ${errors.ownerName ? 'is-invalid' : ''}`}
                placeholder="Full name"
                value={ownerName}
                onChange={(e) => {
                  setOwnerName(e.target.value);
                  clearError('ownerName');
                }}
              />
              {errors.ownerName && (
                <span className="field-error" role="alert">{errors.ownerName}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="partner-garage" className="form-label">
                Garage / Workshop Name <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="partner-garage"
                className={`form-input ${errors.garageName ? 'is-invalid' : ''}`}
                placeholder="e.g., Sai Two-Wheeler Works"
                value={garageName}
                onChange={(e) => {
                  setGarageName(e.target.value);
                  clearError('garageName');
                }}
              />
              {errors.garageName && (
                <span className="field-error" role="alert">{errors.garageName}</span>
              )}
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="partner-phone" className="form-label">
                Phone Number <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input
                type="tel"
                id="partner-phone"
                className={`form-input ${errors.phone ? 'is-invalid' : ''}`}
                placeholder="+91 98765 43210"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value);
                  clearError('phone');
                }}
              />
              {errors.phone && <span className="field-error" role="alert">{errors.phone}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="partner-email" className="form-label">
                Email Address <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id="partner-email"
                className={`form-input ${errors.email ? 'is-invalid' : ''}`}
                placeholder="garage@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  clearError('email');
                }}
              />
              {errors.email && <span className="field-error" role="alert">{errors.email}</span>}
            </div>
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="partner-city" className="form-label">
                City &amp; Service Area <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="partner-city"
                className={`form-input ${errors.city ? 'is-invalid' : ''}`}
                placeholder="Locality and city"
                value={city}
                onChange={(e) => {
                  setCity(e.target.value);
                  clearError('city');
                }}
              />
              {errors.city && <span className="field-error" role="alert">{errors.city}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="partner-specialty" className="form-label">
                Primary Specialization <span className="required-star" aria-hidden="true">*</span>
              </label>
              <select
                id="partner-specialty"
                className={`form-input ${errors.specialty ? 'is-invalid' : ''}`}
                value={specialty}
                onChange={(e) => {
                  setSpecialty(e.target.value);
                  clearError('specialty');
                }}
              >
                <option value="">Select specialization</option>
                <option value="Scooters & Gearless Two-Wheelers">
                  Scooters &amp; Gearless Two-Wheelers
                </option>
                <option value="Motorcycles & Geared Bikes">Motorcycles &amp; Geared Bikes</option>
                <option value="Electric Two-Wheelers">Electric Two-Wheelers</option>
                <option value="All Two-Wheelers (Scooters & Bikes)">
                  All Two-Wheelers (Scooters &amp; Bikes)
                </option>
              </select>
              {errors.specialty && (
                <span className="field-error" role="alert">{errors.specialty}</span>
              )}
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="partner-notes" className="form-label">
              Services Offered &amp; Experience
            </label>
            <textarea
              id="partner-notes"
              rows={3}
              className="form-input form-textarea"
              placeholder="Briefly describe roadside coverage, tools, or years of experience..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>

          <label className="checkbox-field">
            <input
              type="checkbox"
              checked={confirmed}
              onChange={(e) => {
                setConfirmed(e.target.checked);
                clearError('confirmed');
              }}
            />
            <span>
              I confirm that I operate as an independent mechanic or garage and understand VAHAAN
              CARE connects customers with independent partners.
            </span>
          </label>
          {errors.confirmed && (
            <span className="field-error" role="alert">{errors.confirmed}</span>
          )}

          <button type="submit" className="btn btn-primary btn-lg btn-full">
            Submit Partner Application
          </button>

          {submitted && (
            <div className="form-success-banner" role="status">
              <strong>Application submitted.</strong> Thank you for applying to join the VAHAAN CARE
              service partner network.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
