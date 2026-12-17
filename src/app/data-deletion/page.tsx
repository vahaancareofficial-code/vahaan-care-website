import type { Metadata } from 'next';
import Link from 'next/link';
import { DeleteAccountForm } from '@/components/DeleteAccountForm';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';

export const metadata: Metadata = {
  title: 'Account & Data Deletion — VAHAAN CARE',
  description:
    'Request permanent deletion of your VAHAAN CARE app account and associated personal data.',
};

export default function DataDeletionPage() {
  return (
    <>
      <SiteHeader />

      <main id="main-content">
        <section className="legal-page-hero">
          <div className="container">
            <Link href="/" className="legal-breadcrumb">
              &larr; Back to VAHAAN CARE Home
            </Link>
            <h1 className="legal-page-title">Account &amp; Data Deletion</h1>
            <p className="legal-page-subtitle">
              Submit a request to permanently delete your VAHAAN CARE app account and associated
              personal data.
            </p>
          </div>
        </section>

        <section className="legal-page-section">
          <div className="container legal-page-grid legal-page-grid-split">
            <article className="legal-page-card">
              <h2>How Data Deletion Works</h2>
              <p>
                If you have created an account on the VAHAAN CARE mobile application and want your
                account and personal information removed, you can submit your request using the
                form on this page or by emailing <strong>vahaancare.official@gmail.com</strong> from
                your registered email address.
              </p>

              <h2>Data That Will Be Deleted</h2>
              <ul className="legal-doc-list">
                <li>
                  Your VAHAAN CARE user or service partner profile (name, phone number, and email
                  address).
                </li>
                <li>Saved two-wheeler vehicle information and service preferences.</li>
                <li>Saved location addresses and active assistance request details.</li>
              </ul>

              <h2>Retention Exceptions &amp; Processing Timeline</h2>
              <p>
                Completed requests are processed within <strong>[7–14 business days]</strong>.
                Certain transactional or compliance records required by applicable law, dispute
                resolution, or fraud prevention may be retained securely only for the legally
                required period and will not be used for marketing or active service operations.
              </p>
              <p>
                For more details on how your information is handled, see our{' '}
                <Link href="/privacy-policy" className="legal-doc-link">
                  Privacy Policy
                </Link>
                .
              </p>
            </article>

            <div className="contact-form-card">
              <DeleteAccountForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
