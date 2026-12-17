'use client';

import React, { useEffect, useState } from 'react';

export type AssistanceMode = 'emergency' | 'scheduled';

interface AssistanceModalProps {
  isOpen: boolean;
  initialMode: AssistanceMode;
  initialService: string;
  onClose: () => void;
}

function isValidPhone(value: string) {
  const digits = value.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15;
}

export function AssistanceModal({
  isOpen,
  initialMode,
  initialService,
  onClose,
}: AssistanceModalProps) {
  const [mode, setMode] = useState<AssistanceMode>(initialMode);
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [vehicleType, setVehicleType] = useState('');
  const [serviceNeeded, setServiceNeeded] = useState(initialService);
  const [location, setLocation] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [issue, setIssue] = useState('');
  const [detecting, setDetecting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!isOpen) return;
    setMode(initialMode);
    setServiceNeeded(initialService);
    setSubmitted(false);
    setErrors({});
  }, [isOpen, initialMode, initialService]);

  useEffect(() => {
    if (!isOpen) return;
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

  const isScheduled = mode === 'scheduled';
  const minDate = new Date().toISOString().split('T')[0];

  function clearError(field: string) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function switchMode(nextMode: AssistanceMode) {
    setMode(nextMode);
    setSubmitted(false);
    if (nextMode === 'emergency') {
      setPreferredDate('');
      setPreferredTime('');
      setErrors((prev) => {
        const next = { ...prev };
        delete next.preferredDate;
        delete next.preferredTime;
        return next;
      });
    }
  }

  function handleDetectLocation() {
    if (!('geolocation' in navigator)) {
      setErrors((prev) => ({
        ...prev,
        location: 'Location lookup is not supported in this browser. Please enter your landmark.',
      }));
      return;
    }

    setDetecting(true);
    clearError('location');

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(5);
        const lng = pos.coords.longitude.toFixed(5);
        setLocation(`GPS Coordinates: ${lat}, ${lng}`);
        setDetecting(false);
      },
      () => {
        setDetecting(false);
        setErrors((prev) => ({
          ...prev,
          location: 'Could not access location permission. Please type your street or landmark.',
        }));
      },
      { enableHighAccuracy: true, timeout: 8000 }
    );
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setSubmitted(false);

    const nextErrors: Record<string, string> = {};
    if (name.trim().length < 2) nextErrors.name = 'Please enter your full name.';
    if (!isValidPhone(phone.trim())) nextErrors.phone = 'Enter a valid phone number.';
    if (!vehicleType) nextErrors.vehicleType = 'Please select your two-wheeler type.';
    if (location.trim().length < 3) nextErrors.location = 'Please share your location or landmark.';
    if (isScheduled) {
      if (!preferredDate) nextErrors.preferredDate = 'Choose a preferred service date.';
      if (!preferredTime) nextErrors.preferredTime = 'Select a preferred time slot.';
    }
    if (issue.trim().length < 6) nextErrors.issue = 'Please describe your vehicle issue briefly.';

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setName('');
    setPhone('');
    setVehicleType('');
    setLocation('');
    setPreferredDate('');
    setPreferredTime('');
    setIssue('');
    setSubmitted(true);
  }

  return (
    <div
      className="modal-overlay"
      role="dialog"
      aria-modal="true"
      aria-labelledby="assistance-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-dialog">
        <div className="modal-header">
          <div>
            <p className="modal-eyebrow">VAHAAN CARE Request</p>
            <h2 className="modal-title" id="assistance-modal-title">
              {isScheduled ? 'Schedule Vehicle Servicing' : 'Request Roadside Assistance'}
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

        <div className="modal-tabs" role="tablist" aria-label="Assistance Request Type">
          <button
            type="button"
            className={`modal-tab ${!isScheduled ? 'is-active' : ''}`}
            role="tab"
            aria-selected={!isScheduled}
            onClick={() => switchMode('emergency')}
          >
            Emergency Roadside Help
          </button>
          <button
            type="button"
            className={`modal-tab ${isScheduled ? 'is-active' : ''}`}
            role="tab"
            aria-selected={isScheduled}
            onClick={() => switchMode('scheduled')}
          >
            Schedule a Service
          </button>
        </div>

        <form onSubmit={handleSubmit} className="vahaan-form" noValidate>
          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="assist-name" className="form-label">
                Your Name <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="assist-name"
                className={`form-input ${errors.name ? 'is-invalid' : ''}`}
                placeholder="Full name"
                value={name}
                onChange={(e) => {
                  setName(e.target.value);
                  clearError('name');
                }}
              />
              {errors.name && <span className="field-error" role="alert">{errors.name}</span>}
            </div>

            <div className="form-field">
              <label htmlFor="assist-phone" className="form-label">
                Phone Number <span className="required-star" aria-hidden="true">*</span>
              </label>
              <input
                type="tel"
                id="assist-phone"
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
          </div>

          <div className="form-row-2">
            <div className="form-field">
              <label htmlFor="assist-vehicle" className="form-label">
                Vehicle Type <span className="required-star" aria-hidden="true">*</span>
              </label>
              <select
                id="assist-vehicle"
                className={`form-input ${errors.vehicleType ? 'is-invalid' : ''}`}
                value={vehicleType}
                onChange={(e) => {
                  setVehicleType(e.target.value);
                  clearError('vehicleType');
                }}
              >
                <option value="">Select two-wheeler type</option>
                <option value="Scooter">Scooter</option>
                <option value="Motorcycle / Two-Wheeler">Motorcycle / Two-Wheeler</option>
                <option value="Electric Two-Wheeler">Electric Two-Wheeler</option>
              </select>
              {errors.vehicleType && (
                <span className="field-error" role="alert">{errors.vehicleType}</span>
              )}
            </div>

            <div className="form-field">
              <label htmlFor="assist-service" className="form-label">
                Service Needed <span className="required-star" aria-hidden="true">*</span>
              </label>
              <select
                id="assist-service"
                className="form-input"
                value={serviceNeeded}
                onChange={(e) => setServiceNeeded(e.target.value)}
              >
                <option value="Emergency Breakdown Assistance">Emergency Breakdown Assistance</option>
                <option value="Scheduled Vehicle Servicing">Scheduled Vehicle Servicing</option>
                <option value="Two-Wheeler Maintenance">Two-Wheeler Maintenance</option>
                <option value="Local Mechanic Connection">Local Mechanic Connection</option>
              </select>
            </div>
          </div>

          <div className="form-field">
            <div className="label-with-action">
              <label htmlFor="assist-location" className="form-label">
                Your Location / Landmark <span className="required-star" aria-hidden="true">*</span>
              </label>
              <button
                type="button"
                className="inline-action-btn"
                onClick={handleDetectLocation}
                disabled={detecting}
              >
                {detecting ? 'Detecting...' : 'Use Current Location'}
              </button>
            </div>
            <input
              type="text"
              id="assist-location"
              className={`form-input ${errors.location ? 'is-invalid' : ''}`}
              placeholder="Street name, area, or nearby landmark"
              value={location}
              onChange={(e) => {
                setLocation(e.target.value);
                clearError('location');
              }}
            />
            {errors.location && <span className="field-error" role="alert">{errors.location}</span>}
          </div>

          {isScheduled && (
            <div className="form-row-2">
              <div className="form-field">
                <label htmlFor="assist-date" className="form-label">
                  Preferred Date <span className="required-star" aria-hidden="true">*</span>
                </label>
                <input
                  type="date"
                  id="assist-date"
                  min={minDate}
                  className={`form-input ${errors.preferredDate ? 'is-invalid' : ''}`}
                  value={preferredDate}
                  onChange={(e) => {
                    setPreferredDate(e.target.value);
                    clearError('preferredDate');
                  }}
                />
                {errors.preferredDate && (
                  <span className="field-error" role="alert">{errors.preferredDate}</span>
                )}
              </div>

              <div className="form-field">
                <label htmlFor="assist-time" className="form-label">
                  Preferred Time Slot <span className="required-star" aria-hidden="true">*</span>
                </label>
                <select
                  id="assist-time"
                  className={`form-input ${errors.preferredTime ? 'is-invalid' : ''}`}
                  value={preferredTime}
                  onChange={(e) => {
                    setPreferredTime(e.target.value);
                    clearError('preferredTime');
                  }}
                >
                  <option value="">Select time slot</option>
                  <option value="Morning (09:00 AM - 12:00 PM)">Morning (09:00 AM - 12:00 PM)</option>
                  <option value="Afternoon (12:00 PM - 04:00 PM)">Afternoon (12:00 PM - 04:00 PM)</option>
                  <option value="Evening (04:00 PM - 07:00 PM)">Evening (04:00 PM - 07:00 PM)</option>
                </select>
                {errors.preferredTime && (
                  <span className="field-error" role="alert">{errors.preferredTime}</span>
                )}
              </div>
            </div>
          )}

          <div className="form-field">
            <label htmlFor="assist-issue" className="form-label">
              Describe Your Vehicle Issue <span className="required-star" aria-hidden="true">*</span>
            </label>
            <textarea
              id="assist-issue"
              rows={3}
              className={`form-input form-textarea ${errors.issue ? 'is-invalid' : ''}`}
              placeholder="e.g., Rear tyre puncture, scooter won't start, or routine periodic service..."
              value={issue}
              onChange={(e) => {
                setIssue(e.target.value);
                clearError('issue');
              }}
            />
            {errors.issue && <span className="field-error" role="alert">{errors.issue}</span>}
          </div>

          <button type="submit" className="btn btn-primary btn-lg btn-full">
            {isScheduled ? 'Schedule Service Request' : 'Request Roadside Help'}
          </button>

          {submitted && (
            <div className="form-success-banner" role="status">
              <strong>Request submitted.</strong> Your request details have been recorded to connect
              you with an available local independent service partner.
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
