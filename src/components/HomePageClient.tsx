'use client';

import React, { useState } from 'react';
import { ContactForm } from './ContactForm';
import { SiteFooter } from './SiteFooter';
import { SiteHeader } from './SiteHeader';
import { useVahaanModals } from './VahaanProvider';

type PreviewMode = 'roadside' | 'scheduled';

const PREVIEW_CONTENT: Record<
  PreviewMode,
  { kicker: string; title: string; btnText: string; modalMode: 'emergency' | 'scheduled' }
> = {
  roadside: {
    kicker: 'Emergency Breakdown Flow',
    title: 'Share your location & issue in seconds',
    btnText: 'Start Request',
    modalMode: 'emergency',
  },
  scheduled: {
    kicker: 'Scheduled Servicing Flow',
    title: 'Pick your preferred date & time slot',
    btnText: 'Book Slot',
    modalMode: 'scheduled',
  },
};

export function HomePageClient() {
  const { openAssistance, openPartner } = useVahaanModals();
  const [previewMode, setPreviewMode] = useState<PreviewMode>('roadside');
  const activePreview = PREVIEW_CONTENT[previewMode];

  return (
    <>
      <SiteHeader />

      <main id="main-content">
        {/* HERO SECTION */}
        <section className="hero-section" id="home">
          <div className="container hero-grid">
            <div className="hero-copy">
              <p className="hero-slogan">
                VAHAAN CARE <span aria-hidden="true">&middot;</span> Fix It Fast, Fix It Right.
              </p>
              <h1 className="hero-title">Your Ride Deserves Reliable Care.</h1>
              <p className="hero-description">
                Stranded with a scooter breakdown or planning routine maintenance? Share your
                location and vehicle issue to connect with nearby independent mechanics and local
                service partners for roadside help or scheduled servicing.
              </p>
              <div className="hero-cta-group">
                <button
                  type="button"
                  className="btn btn-primary btn-lg"
                  onClick={() => openAssistance('emergency')}
                >
                  Get Roadside Help
                </button>
                <button
                  type="button"
                  className="btn btn-outline-light btn-lg"
                  onClick={() => openAssistance('scheduled')}
                >
                  Schedule a Service
                </button>
              </div>
              <p className="hero-footnote">
                Connecting two-wheeler riders with independent local mechanics and neighborhood
                garages.
              </p>
            </div>

            <div className="hero-visual">
              <div
                className="visual-stage"
                aria-label="Scooter roadside assistance and scheduled service interactive preview"
              >
                <div className="visual-stage-top">
                  <div className="visual-brand-lockup">
                    <img
                      src="/assets/aistudio/Vahaan_Care_Teal_V_Icon_249732ba.png"
                      alt="VAHAAN CARE emblem"
                      className="visual-emblem"
                      width={44}
                      height={44}
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <p className="visual-label">Assistance Preview</p>
                      <p className="visual-sublabel">Scooters &amp; Two-Wheelers</p>
                    </div>
                  </div>

                  <div className="mode-switch" role="tablist" aria-label="Preview request type">
                    <button
                      type="button"
                      className={`mode-tab ${previewMode === 'roadside' ? 'is-active' : ''}`}
                      role="tab"
                      aria-selected={previewMode === 'roadside'}
                      onClick={() => setPreviewMode('roadside')}
                    >
                      Roadside
                    </button>
                    <button
                      type="button"
                      className={`mode-tab ${previewMode === 'scheduled' ? 'is-active' : ''}`}
                      role="tab"
                      aria-selected={previewMode === 'scheduled'}
                      onClick={() => setPreviewMode('scheduled')}
                    >
                      Scheduled
                    </button>
                  </div>
                </div>

                <div className="scooter-illustration-wrap">
                  <svg
                    className="scooter-scene-svg"
                    viewBox="0 0 540 270"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    role="img"
                    aria-label="Illustration of a modern scooter assisted on the roadside with a service route connecting to a local mechanic"
                  >
                    <defs>
                      <linearGradient id="roadGlow" x1="0" y1="0" x2="540" y2="0" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#00E5DC" stopOpacity="0" />
                        <stop offset="0.5" stopColor="#00E5DC" stopOpacity="0.7" />
                        <stop offset="1" stopColor="#00E5DC" stopOpacity="0" />
                      </linearGradient>
                      <linearGradient id="scooterBody" x1="150" y1="90" x2="360" y2="210" gradientUnits="userSpaceOnUse">
                        <stop offset="0" stopColor="#FFFFFF" />
                        <stop offset="1" stopColor="#DCEAF5" />
                      </linearGradient>
                      <linearGradient id="tealAccent" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#00F0E0" />
                        <stop offset="1" stopColor="#00A8B5" />
                      </linearGradient>
                      <radialGradient id="ambientHalo" cx="0.5" cy="0.5" r="0.5">
                        <stop offset="0" stopColor="#00E5DC" stopOpacity="0.22" />
                        <stop offset="1" stopColor="#031026" stopOpacity="0" />
                      </radialGradient>
                    </defs>

                    <ellipse cx="270" cy="145" rx="220" ry="105" fill="url(#ambientHalo)" />
                    <path
                      d="M38 206V138H68V206M82 206V116H118V206M412 206V128H452V206M464 206V152H498V206"
                      stroke="#183A66"
                      strokeWidth="1.5"
                    />
                    <path
                      d="M116 92C168 38 352 38 416 98"
                      stroke="#00E5DC"
                      strokeWidth="2"
                      strokeDasharray="6 6"
                      opacity="0.8"
                    />
                    <g transform="translate(88, 66)">
                      <path
                        d="M22 0C12 0 4 8 4 18C4 31 22 46 22 46C22 46 40 31 40 18C40 8 32 0 22 0Z"
                        fill="#072247"
                        stroke="#00E5DC"
                        strokeWidth="2"
                      />
                      <circle cx="22" cy="18" r="6" fill="#00E5DC" />
                    </g>
                    <g transform="translate(402, 74)">
                      <rect
                        x="0"
                        y="0"
                        width="44"
                        height="44"
                        rx="12"
                        fill="#072247"
                        stroke="#00E5DC"
                        strokeWidth="2"
                      />
                      <path
                        d="M28.5 14.2a5.5 5.5 0 0 0-7.2 7.2l-6.4 6.4a1.8 1.8 0 0 0 2.5 2.5l6.4-6.4a5.5 5.5 0 0 0 7.2-7.2l-2.6 2.6-2.5-2.5 2.6-2.6z"
                        fill="#FFFFFF"
                      />
                    </g>
                    <line x1="24" y1="208" x2="516" y2="208" stroke="url(#roadGlow)" strokeWidth="2.5" />
                    <line x1="90" y1="222" x2="155" y2="222" stroke="#183A66" strokeWidth="2" strokeLinecap="round" />
                    <line x1="225" y1="222" x2="315" y2="222" stroke="#183A66" strokeWidth="2" strokeLinecap="round" />
                    <line x1="380" y1="222" x2="445" y2="222" stroke="#183A66" strokeWidth="2" strokeLinecap="round" />
                    <g transform="translate(132, 78)">
                      <circle cx="56" cy="100" r="28" fill="#04152D" stroke="#9BB3CA" strokeWidth="4" />
                      <circle cx="56" cy="100" r="16" fill="#0A2B54" stroke="#00E5DC" strokeWidth="2.5" />
                      <circle cx="56" cy="100" r="5" fill="#FFFFFF" />
                      <circle cx="218" cy="100" r="28" fill="#04152D" stroke="#9BB3CA" strokeWidth="4" />
                      <circle cx="218" cy="100" r="16" fill="#0A2B54" stroke="#00E5DC" strokeWidth="2.5" />
                      <circle cx="218" cy="100" r="5" fill="#FFFFFF" />
                      <path d="M56 100H110L128 84" stroke="#5B7898" strokeWidth="6" strokeLinecap="round" />
                      <rect x="22" y="88" width="44" height="10" rx="5" fill="#173862" />
                      <path
                        d="M36 66C36 52 52 44 76 44H122C136 44 146 56 150 74L154 92H84C62 92 42 84 36 66Z"
                        fill="url(#scooterBody)"
                      />
                      <path
                        d="M52 66C66 58 96 58 124 64"
                        stroke="url(#tealAccent)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                      />
                      <path
                        d="M54 44C62 34 94 34 126 38C136 39 142 44 138 48H52C49 48 50 45 54 44Z"
                        fill="#0D2D56"
                        stroke="#355C8A"
                        strokeWidth="1.5"
                      />
                      <path
                        d="M112 92H184L194 78H146"
                        stroke="#DCEAF5"
                        strokeWidth="7"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                      <path
                        d="M180 82L194 26C196 18 206 16 212 22L224 66C226 76 218 86 206 86H180Z"
                        fill="url(#scooterBody)"
                      />
                      <path d="M204 34L218 100" stroke="#7A96B5" strokeWidth="5" strokeLinecap="round" />
                      <path
                        d="M192 78C204 68 228 68 242 78"
                        stroke="url(#tealAccent)"
                        strokeWidth="5"
                        strokeLinecap="round"
                      />
                      <path d="M186 20H214" stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" />
                      <path d="M212 18C222 18 228 24 226 32H210V18Z" fill="#00E5DC" />
                      <path d="M228 22L268 12V40L228 30Z" fill="#00E5DC" opacity="0.18" />
                    </g>
                  </svg>
                </div>

                <div className="visual-stage-footer">
                  <div className="preview-detail">
                    <span className="preview-kicker">{activePreview.kicker}</span>
                    <strong className="preview-title">{activePreview.title}</strong>
                  </div>
                  <button
                    type="button"
                    className="btn btn-teal-ghost"
                    onClick={() => openAssistance(activePreview.modalMode)}
                  >
                    {activePreview.btnText}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section className="section section-light" id="services">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">What We Help With</p>
              <h2 className="section-title">Focused Care for Two-Wheelers &amp; Daily Rides</h2>
              <p className="section-subtitle">
                Whether your scooter stops unexpectedly mid-commute or needs planned maintenance,
                request support through our local independent partner network.
              </p>
            </div>

            <div className="services-grid">
              <article className="service-card">
                <div className="service-card-top">
                  <span className="service-index">01</span>
                  <div className="service-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </div>
                </div>
                <h3 className="service-title">Emergency Breakdown Assistance</h3>
                <p className="service-desc">
                  Immediate assistance requests when your scooter or two-wheeler breaks down—covering
                  flat tyres, starting trouble, battery drain, or sudden mechanical stalls.
                </p>
                <button
                  type="button"
                  className="card-action-link"
                  onClick={() => openAssistance('emergency', 'Emergency Breakdown Assistance')}
                >
                  Request Roadside Help <span aria-hidden="true">&rarr;</span>
                </button>
              </article>

              <article className="service-card">
                <div className="service-card-top">
                  <span className="service-index">02</span>
                  <div className="service-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <line x1="16" y1="2" x2="16" y2="6" />
                      <line x1="8" y1="2" x2="8" y2="6" />
                      <line x1="3" y1="10" x2="21" y2="10" />
                    </svg>
                  </div>
                </div>
                <h3 className="service-title">Scheduled Vehicle Servicing</h3>
                <p className="service-desc">
                  Book periodic servicing at a date and time that suits your schedule—oil changes,
                  brake pad inspections, filter cleaning, and general tune-ups.
                </p>
                <button
                  type="button"
                  className="card-action-link"
                  onClick={() => openAssistance('scheduled', 'Scheduled Vehicle Servicing')}
                >
                  Schedule Servicing <span aria-hidden="true">&rarr;</span>
                </button>
              </article>

              <article className="service-card">
                <div className="service-card-top">
                  <span className="service-index">03</span>
                  <div className="service-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="6.5" cy="17.5" r="3.5" />
                      <circle cx="18.5" cy="17.5" r="3.5" />
                      <path d="M15 6h3l2 5.5" />
                      <path d="M6.5 17.5L10 11h5l2.5 6.5" />
                    </svg>
                  </div>
                </div>
                <h3 className="service-title">Two-Wheeler Maintenance</h3>
                <p className="service-desc">
                  Practical preventive upkeep for scooters and motorcycles—from drive belt, chain,
                  and clutch adjustments to suspension and electrical checks.
                </p>
                <button
                  type="button"
                  className="card-action-link"
                  onClick={() => openAssistance('scheduled', 'Two-Wheeler Maintenance')}
                >
                  Book Maintenance <span aria-hidden="true">&rarr;</span>
                </button>
              </article>

              <article className="service-card">
                <div className="service-card-top">
                  <span className="service-index">04</span>
                  <div className="service-icon" aria-hidden="true">
                    <svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </div>
                </div>
                <h3 className="service-title">Local Mechanic Connection</h3>
                <p className="service-desc">
                  Easily find and connect with independent nearby mechanics and local garages equipped
                  for your two-wheeler issue without guessing who is available.
                </p>
                <button
                  type="button"
                  className="card-action-link"
                  onClick={() => openAssistance('emergency', 'Local Mechanic Connection')}
                >
                  Find Nearby Help <span aria-hidden="true">&rarr;</span>
                </button>
              </article>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="section section-tinted" id="how-it-works">
          <div className="container">
            <div className="section-header">
              <p className="section-eyebrow">Simple Process</p>
              <h2 className="section-title">How VAHAAN CARE Works</h2>
              <p className="section-subtitle">
                Four straightforward steps from requesting assistance to getting your vehicle back in
                running order.
              </p>
            </div>

            <ol className="steps-grid">
              <li className="step-card">
                <div className="step-num" aria-hidden="true">01</div>
                <h3 className="step-title">Request Assistance</h3>
                <p className="step-desc">
                  Choose emergency roadside help or scheduled servicing, pick your two-wheeler type,
                  and briefly describe the problem.
                </p>
              </li>

              <li className="step-card">
                <div className="step-num" aria-hidden="true">02</div>
                <h3 className="step-title">Share Your Location</h3>
                <p className="step-desc">
                  Provide your current spot, nearby landmark, or preferred service area so local
                  partners know where to assist you.
                </p>
              </li>

              <li className="step-card">
                <div className="step-num" aria-hidden="true">03</div>
                <h3 className="step-title">Connect With a Service Partner</h3>
                <p className="step-desc">
                  Your request is routed to an available independent mechanic or neighborhood service
                  partner suited to handle your issue.
                </p>
              </li>

              <li className="step-card">
                <div className="step-num" aria-hidden="true">04</div>
                <h3 className="step-title">Get Your Vehicle Serviced</h3>
                <p className="step-desc">
                  Receive on-the-spot breakdown support or complete your scheduled workshop checkup
                  with clear, direct coordination.
                </p>
              </li>
            </ol>
          </div>
        </section>

        {/* WHY VAHAAN CARE */}
        <section className="section section-light" id="why-vahaan-care">
          <div className="container why-layout">
            <div className="why-intro">
              <p className="section-eyebrow">Built Around Riders</p>
              <h2 className="section-title">Why Choose VAHAAN CARE</h2>
              <p className="section-subtitle">
                We focus on making two-wheeler assistance practical, approachable, and honest—putting
                local expertise within reach when you need it most.
              </p>
              <div className="why-note-box">
                <p>
                  <strong>Clear Platform Role:</strong> VAHAAN CARE acts as a digital bridge
                  connecting vehicle owners with independent local mechanics and garages. We do not
                  own workshops or claim that all mechanics are directly employed by us.
                </p>
              </div>
            </div>

            <div className="why-grid">
              <article className="why-card">
                <div className="why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
                    <line x1="12" y1="18" x2="12.01" y2="18" />
                  </svg>
                </div>
                <h3 className="why-title">Convenient Service Requests</h3>
                <p className="why-desc">
                  Submit a breakdown request or service booking from your phone in a few clear
                  fields—no endless searching through outdated listings.
                </p>
              </article>

              <article className="why-card">
                <div className="why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                </div>
                <h3 className="why-title">Local Service Partner Network</h3>
                <p className="why-desc">
                  Connect with independent mechanics and neighborhood workshops already familiar with
                  everyday scooters and commuter two-wheelers.
                </p>
              </article>

              <article className="why-card">
                <div className="why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <h3 className="why-title">Easy Scheduling</h3>
                <p className="why-desc">
                  Plan your two-wheeler maintenance around your work or study hours by choosing a
                  preferred date and time slot up front.
                </p>
              </article>

              <article className="why-card">
                <div className="why-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                </div>
                <h3 className="why-title">Customer-Focused Experience</h3>
                <p className="why-desc">
                  Designed around clarity, responsive communication, and straightforward assistance so
                  you always know what happens next.
                </p>
              </article>
            </div>
          </div>
        </section>

        {/* BECOME A SERVICE PARTNER */}
        <section className="section section-navy" id="partner">
          <div className="container partner-banner">
            <div className="partner-copy">
              <p className="section-eyebrow section-eyebrow-cyan">Partner With Us</p>
              <h2 className="section-title section-title-light">
                Are You an Independent Mechanic or Local Garage?
              </h2>
              <p className="partner-desc">
                Join VAHAAN CARE as an independent service partner to receive nearby breakdown
                assistance requests and scheduled two-wheeler servicing bookings from riders in your
                area—while staying in full control of your workshop.
              </p>
              <ul className="partner-benefits">
                <li>Connect with riders needing urgent roadside support nearby</li>
                <li>Accept scheduled two-wheeler maintenance bookings</li>
                <li>Operate independently under your own garage or technician profile</li>
              </ul>
            </div>

            <div className="partner-action-card">
              <h3 className="partner-card-title">Grow Your Local Reach</h3>
              <p className="partner-card-text">
                Share your workshop details, service area, and two-wheeler expertise. Our onboarding
                team will review your application and follow up.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-lg btn-full"
                onClick={openPartner}
              >
                Become a Partner
              </button>
            </div>
          </div>
        </section>

        {/* ABOUT US */}
        <section className="section section-light" id="about">
          <div className="container about-grid">
            <div className="about-brand-panel">
              <div className="about-logo-frame">
                <img
                  src="/assets/aistudio/Vahaan_Care_Teal_V_Icon_249732ba.png"
                  alt="VAHAAN CARE Official Logo"
                  className="about-logo-img"
                  width={200}
                  height={200}
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="about-logo-caption">
                <p className="about-brand-title">VAHAAN CARE</p>
                <p className="about-brand-slogan">FIX IT FAST, FIX IT RIGHT.</p>
              </div>
            </div>

            <div className="about-content">
              <p className="section-eyebrow">About Us</p>
              <h2 className="section-title">Bridging Riders and Independent Local Mechanics</h2>
              <p className="about-text">
                Everyday commuters rely heavily on scooters and two-wheelers, yet getting timely
                help during an unexpected roadside breakdown—or booking dependable routine
                servicing—can still feel fragmented and stressful.
              </p>
              <p className="about-text">
                VAHAAN CARE was created to simplify that connection. Our mission is to make finding
                reliable vehicle assistance as seamless as sending a single request, while
                supporting skilled independent mechanics and local garages in their neighborhoods.
              </p>
              <div className="about-transparency">
                <h3 className="about-transparency-title">Our Operating Model</h3>
                <p className="about-text">
                  VAHAAN CARE is a technology-enabled service connection platform. We connect
                  customers with independent third-party service partners and local mechanics; we do
                  not own garages or employ mechanics directly.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section className="section section-tinted" id="contact">
          <div className="container contact-grid">
            <div className="contact-info">
              <p className="section-eyebrow">Get In Touch</p>
              <h2 className="section-title">Contact VAHAAN CARE</h2>
              <p className="section-subtitle">
                Have a question about requesting assistance, scheduling two-wheeler maintenance, or
                partnering with our network? Send us a message and our team will respond.
              </p>

              <div className="contact-details-list">
                <div className="contact-detail-item">
                  <span className="contact-detail-label">Official Email</span>
                  <a href="mailto:vahaancare.official@gmail.com" className="contact-detail-value legal-doc-link">
                    vahaancare.official@gmail.com
                  </a>
                </div>
                <div className="contact-detail-item">
                  <span className="contact-detail-label">Helpline Mobile 1</span>
                  <a href="tel:+916353902240" className="contact-detail-value legal-doc-link">
                    +91 6353902240
                  </a>
                </div>
                <div className="contact-detail-item">
                  <span className="contact-detail-label">Helpline Mobile 2</span>
                  <a href="tel:+919978660163" className="contact-detail-value legal-doc-link">
                    +91 9978660163
                  </a>
                </div>
              </div>
            </div>

            <div className="contact-form-card">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
