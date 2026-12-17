'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useVahaanModals } from './VahaanProvider';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'how-it-works', label: 'How It Works' },
  { id: 'partner', label: 'Become a Partner' },
  { id: 'contact', label: 'Contact' },
];

export function SiteHeader() {
  const pathname = usePathname();
  const isHome = pathname === '/';
  const { openAssistance } = useVahaanModals();

  const [activeId, setActiveId] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  const scrollLockUntilRef = useRef(0);

  useEffect(() => {
    if (!drawerOpen) {
      document.body.style.overflow = '';
      return;
    }
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [drawerOpen]);

  useEffect(() => {
    if (!isHome || typeof IntersectionObserver === 'undefined') return;

    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el)
    );
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (Date.now() < scrollLockUntilRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      { rootMargin: '-25% 0px -60% 0px' }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [isHome]);

  function handleAnchorClick(event: React.MouseEvent<HTMLAnchorElement>, targetId: string) {
    setDrawerOpen(false);
    if (!isHome) return;

    const targetEl = document.getElementById(targetId);
    if (!targetEl) return;

    event.preventDefault();
    setActiveId(targetId);
    scrollLockUntilRef.current = Date.now() + 750;

    const headerHeight = headerRef.current?.getBoundingClientRect().height ?? 76;
    const targetTop = targetEl.getBoundingClientRect().top + window.scrollY - headerHeight;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    window.scrollTo({
      top: Math.max(0, targetTop),
      behavior: prefersReducedMotion ? 'auto' : 'smooth',
    });

    if (window.history && typeof window.history.replaceState === 'function') {
      window.history.replaceState(null, '', `#${targetId}`);
    }
  }

  return (
    <>
      <header className="site-header" id="site-header" ref={headerRef}>
        <div className="container header-inner">
          <Link
            href="/#home"
            className="brand-link"
            aria-label="VAHAAN CARE Home"
            onClick={(e) => handleAnchorClick(e, 'home')}
          >
            <img
              src="/assets/aistudio/Vahaan_Care_Teal_V_Icon_249732ba.png"
              alt="VAHAAN CARE Official Logo"
              className="brand-logo"
              width={42}
              height={42}
              referrerPolicy="no-referrer"
            />
            <span className="brand-name">
              VAHAAN <span className="brand-name-accent">CARE</span>
            </span>
          </Link>

          <nav className="primary-nav" aria-label="Primary Navigation">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.id}
                href={`/#${item.id}`}
                className={`nav-link ${isHome && activeId === item.id ? 'is-active' : ''}`}
                onClick={(e) => handleAnchorClick(e, item.id)}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="btn btn-primary btn-sm"
              onClick={() => openAssistance('emergency')}
            >
              Get Assistance
            </button>
            <button
              type="button"
              className="mobile-menu-toggle"
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              onClick={() => setDrawerOpen(true)}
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
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {drawerOpen && (
        <div
          className="mobile-drawer-backdrop"
          onClick={() => setDrawerOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        className={`mobile-drawer ${drawerOpen ? 'is-open' : ''}`}
        id="mobile-drawer"
        aria-label="Mobile Navigation"
        aria-hidden={!drawerOpen}
      >
        <div className="mobile-drawer-header">
          <Link
            href="/#home"
            className="brand-link"
            onClick={(e) => handleAnchorClick(e, 'home')}
          >
            <img
              src="/assets/aistudio/Vahaan_Care_Teal_V_Icon_249732ba.png"
              alt="VAHAAN CARE Official Logo"
              className="brand-logo"
              width={36}
              height={36}
              referrerPolicy="no-referrer"
            />
            <span className="brand-name">
              VAHAAN <span className="brand-name-accent">CARE</span>
            </span>
          </Link>
          <button
            type="button"
            className="icon-close-btn"
            ref={closeBtnRef}
            aria-label="Close navigation menu"
            onClick={() => setDrawerOpen(false)}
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

        <nav className="mobile-nav-links" aria-label="Mobile Menu Links">
          {NAV_ITEMS.map((item) => (
            <Link
              key={item.id}
              href={`/#${item.id}`}
              className="mobile-nav-link"
              onClick={(e) => handleAnchorClick(e, item.id)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div>
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => {
              setDrawerOpen(false);
              openAssistance('emergency');
            }}
          >
            Get Assistance
          </button>
        </div>
      </aside>
    </>
  );
}
