'use client';

import React from 'react';
import Link from 'next/link';
import { useVahaanModals } from './VahaanProvider';

export function SiteFooter() {
  const { openAssistance } = useVahaanModals();
  const year = new Date().getFullYear();

  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Link href="/#home" className="footer-logo-link">
            <img
              src="/assets/aistudio/Vahaan_Care_Teal_V_Icon_249732ba.png"
              alt="VAHAAN CARE Official Logo"
              className="footer-logo"
              width={52}
              height={52}
              referrerPolicy="no-referrer"
            />
            <div>
              <span className="footer-brand-name">
                VAHAAN <span className="brand-name-accent">CARE</span>
              </span>
              <p className="footer-slogan">FIX IT FAST, FIX IT RIGHT.</p>
            </div>
          </Link>
          <p className="footer-disclaimer">
            VAHAAN CARE connects two-wheeler riders with independent local mechanics and service
            partners. We do not own garages or employ mechanics directly.
          </p>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Quick Links</h4>
          <ul className="footer-links">
            <li><Link href="/#home">Home</Link></li>
            <li><Link href="/#about">About</Link></li>
            <li><Link href="/#services">Services</Link></li>
            <li><Link href="/#how-it-works">How It Works</Link></li>
            <li><Link href="/#partner">Become a Partner</Link></li>
            <li><Link href="/#contact">Contact</Link></li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Services</h4>
          <ul className="footer-links">
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => openAssistance('emergency', 'Emergency Breakdown Assistance')}
              >
                Emergency Breakdown Assistance
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => openAssistance('scheduled', 'Scheduled Vehicle Servicing')}
              >
                Scheduled Vehicle Servicing
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => openAssistance('scheduled', 'Two-Wheeler Maintenance')}
              >
                Two-Wheeler Maintenance
              </button>
            </li>
            <li>
              <button
                type="button"
                className="footer-link-btn"
                onClick={() => openAssistance('emergency', 'Local Mechanic Connection')}
              >
                Local Mechanic Connection
              </button>
            </li>
          </ul>
        </div>

        <div className="footer-col">
          <h4 className="footer-heading">Contact Details</h4>
          <ul className="footer-contact-list">
            <li>
              <a href="mailto:vahaancare.official@gmail.com" className="footer-legal-link">
                vahaancare.official@gmail.com
              </a>
            </li>
            <li>
              <a href="tel:+916353902240" className="footer-legal-link">
                +91 6353902240
              </a>
            </li>
            <li>
              <a href="tel:+919978660163" className="footer-legal-link">
                +91 9978660163
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="container footer-bottom">
        <p className="footer-copyright">&copy; {year} VAHAAN CARE. All rights reserved.</p>
        <div className="footer-legal-links">
          <Link href="/privacy-policy" className="footer-legal-link">
            Privacy Policy
          </Link>
          <span aria-hidden="true">&middot;</span>
          <Link href="/terms-and-conditions" className="footer-legal-link">
            Terms and Conditions
          </Link>
          <span aria-hidden="true">&middot;</span>
          <Link href="/data-deletion" className="footer-legal-link">
            Data Deletion
          </Link>
        </div>
      </div>
    </footer>
  );
}
