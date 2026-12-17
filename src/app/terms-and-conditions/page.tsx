import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Terms and Conditions — VAHAAN CARE',
  description:
    'Terms and Conditions governing use of the VAHAAN CARE two-wheeler breakdown assistance and scheduled servicing platform.',
};

export default function TermsAndConditionsPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section className="legal-page-hero">
          <div className="container">
            <Link href="/" className="legal-breadcrumb">
              &larr; Back to VAHAAN CARE Home
            </Link>
            <h1 className="legal-page-title">Terms and Conditions</h1>
            <p className="legal-page-subtitle">
              Last Updated: December 2026 &middot; Platform terms for VAHAAN CARE riders and
              independent service partners.
            </p>
          </div>
        </section>

        <section className="legal-page-section">
          <div className="container legal-page-grid">
            <article className="legal-page-card">
              <h2>1. Platform Role</h2>
              <p>
                VAHAAN CARE is a technology platform connecting two-wheeler owners and riders with
                independent local mechanics and neighborhood garages for roadside breakdown
                assistance and scheduled servicing. VAHAAN CARE does not own garages, directly
                employ mechanics, or perform vehicle repairs itself.
              </p>

              <h2>2. Service Requests &amp; User Responsibilities</h2>
              <ul className="legal-doc-list">
                <li>
                  Users agree to provide accurate contact information, vehicle type, breakdown
                  location, and issue details when submitting a request.
                </li>
                <li>
                  Service availability, arrival times, and repair estimates depend on local
                  independent partner availability and vehicle inspection on site or at the
                  workshop.
                </li>
              </ul>

              <h2>3. Independent Service Partners</h2>
              <p>
                Mechanics and garages listed or connected through VAHAAN CARE operate as independent
                service providers. Repair workmanship, spare parts, and direct service charges are
                coordinated between the customer and the independent service partner.
              </p>

              <h2>4. Privacy &amp; Account Deletion</h2>
              <p>
                Your use of VAHAAN CARE is also governed by our{' '}
                <Link href="/privacy-policy" className="legal-doc-link">
                  Privacy Policy
                </Link>
                . You may request permanent deletion of your account and data at{' '}
                <Link href="/data-deletion" className="legal-doc-link">
                  /data-deletion
                </Link>
                .
              </p>

              <h2>5. Contact</h2>
              <p>
                Questions regarding these Terms and Conditions may be directed to{' '}
                <strong>vahaancare.official@gmail.com</strong> or{' '}
                <strong>+91 6353902240</strong> / <strong>+91 9978660163</strong>.
              </p>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
