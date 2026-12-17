import type { Metadata } from 'next';
import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Privacy Policy — VAHAAN CARE',
  description:
    'Privacy Policy for VAHAAN CARE mobile application and website explaining how user information is collected, used, and protected.',
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section className="legal-page-hero">
          <div className="container">
            <Link href="/" className="legal-breadcrumb">
              &larr; Back to VAHAAN CARE Home
            </Link>
            <h1 className="legal-page-title">Privacy Policy</h1>
            <p className="legal-page-subtitle">
              Last Updated: December 2026 &middot; Applies to the VAHAAN CARE mobile application and
              website.
            </p>
          </div>
        </section>

        <section className="legal-page-section">
          <div className="container legal-page-grid">
            <article className="legal-page-card">
              <h2>1. Overview</h2>
              <p>
                VAHAAN CARE (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) operates a
                two-wheeler breakdown assistance and scheduled servicing platform connecting riders
                with nearby independent mechanics and local service partners. This Privacy Policy
                explains how we collect, use, and protect your personal information when you use the
                VAHAAN CARE mobile app or website.
              </p>

              <h2>2. Information We Collect</h2>
              <ul className="legal-doc-list">
                <li>
                  <strong>Account &amp; Contact Information:</strong> Full name, phone number, and
                  email address provided during registration, service requests, partner applications,
                  or support inquiries.
                </li>
                <li>
                  <strong>Location Information:</strong> Street address, landmark, or device GPS
                  location (only when permitted by you) so nearby independent mechanics can locate
                  your scooter or two-wheeler.
                </li>
                <li>
                  <strong>Vehicle &amp; Service Details:</strong> Two-wheeler type (scooter,
                  motorcycle, or electric two-wheeler), issue description, and preferred servicing
                  date and time slot.
                </li>
                <li>
                  <strong>Service Partner Details:</strong> Workshop name, service area, contact
                  details, and specialization submitted by mechanics applying to join VAHAAN CARE.
                </li>
              </ul>

              <h2>3. How We Use Your Information</h2>
              <ul className="legal-doc-list">
                <li>
                  To connect your breakdown or servicing request with an available independent local
                  service partner.
                </li>
                <li>
                  To coordinate scheduled two-wheeler maintenance bookings and respond to customer
                  support inquiries.
                </li>
                <li>
                  To onboard and verify independent local mechanics or garages applying as service
                  partners.
                </li>
                <li>
                  To maintain platform safety, prevent misuse, and improve application reliability.
                </li>
              </ul>

              <h2>4. Sharing With Independent Service Partners</h2>
              <p>
                VAHAAN CARE connects customers with independent third-party mechanics and garages
                and does not own workshops or employ mechanics directly. Relevant request
                details—such as your name, contact number, breakdown location, and vehicle
                issue—are shared strictly with independent service partners necessary to fulfill your
                request. We do not sell your personal information to advertisers or third-party
                data brokers.
              </p>

              <h2>5. Data Retention &amp; Account Deletion</h2>
              <p>
                We retain your information only as long as needed to provide assistance services,
                maintain active accounts, or satisfy legal obligations. You can request deletion
                of your VAHAAN CARE account and personal data at any time through our dedicated{' '}
                <Link href="/data-deletion" className="legal-doc-link">
                  Account &amp; Data Deletion page
                </Link>
                .
              </p>

              <h2>6. Contact Us</h2>
              <p>
                If you have questions about this Privacy Policy or how your data is handled, please
                reach out to us at <strong>vahaancare.official@gmail.com</strong>,{' '}
                <strong>+91 6353902240</strong>, or <strong>+91 9978660163</strong>.
              </p>
            </article>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
