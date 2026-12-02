import React, { useState, useEffect, useId } from 'react';
import { X, ArrowUpRight, Menu, Calendar, MessageCircle } from 'lucide-react';
import { CLUB_INFO } from '../../data/clubData';
import NativeDialog from '../ui/NativeDialog';

export default function Navbar({ onOpenTourModal, currentPage = 'home', onNavigate, onScrollTo }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const drawerTitleId = useId();

  useEffect(() => {
    if (currentPage !== 'home') {
      setActiveSection(currentPage);
      return undefined;
    }

    const sectionIds = ['philosophy', 'facilities', 'schedule', 'membership', 'transformations'];
    const observedEls = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const visibleRatios = new Map();
    let rafId = 0;

    const updateTopSection = () => {
      rafId = 0;
      if (window.scrollY < 180) {
        setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
      }
    };

    const handleScroll = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateTopSection);
      }
    };

    const observer =
      typeof IntersectionObserver !== 'undefined' && observedEls.length
        ? new IntersectionObserver(
            (entries) => {
              for (const entry of entries) {
                visibleRatios.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0);
              }
              if (window.scrollY < 180) {
                setActiveSection((prev) => (prev === 'home' ? prev : 'home'));
                return;
              }
              let bestId = '';
              let bestRatio = 0;
              for (const id of sectionIds) {
                const ratio = visibleRatios.get(id) || 0;
                if (ratio > bestRatio) {
                  bestRatio = ratio;
                  bestId = id;
                }
              }
              if (bestId) {
                setActiveSection((prev) => (prev === bestId ? prev : bestId));
              }
            },
            { rootMargin: '-18% 0px -55% 0px', threshold: [0, 0.15, 0.35, 0.6] }
          )
        : null;

    observedEls.forEach((el) => observer?.observe(el));
    window.addEventListener('scroll', handleScroll, { passive: true });
    updateTopSection();

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      observer?.disconnect();
      window.removeEventListener('scroll', handleScroll);
    };
  }, [currentPage]);

  const navLinks = [
    { name: 'Home', href: '/', id: 'home', isPage: true },
    { name: 'Programs', href: '/#schedule', id: 'schedule', isPage: false },
    { name: 'Facilities', href: '/#facilities', id: 'facilities', isPage: false },
    { name: 'Membership', href: '/#membership', id: 'membership', isPage: false },
    { name: 'Transformations', href: '/transformations', id: 'transformations', isPage: true },
    { name: 'About Coach', href: '/about-trainer', id: 'about-trainer', isPage: true },
  ];

  const isNavLinkActive = (link) => {
    if (link.id === 'home') {
      return currentPage === 'home' && activeSection === 'home';
    }
    return link.isPage
      ? currentPage === link.id
      : currentPage === 'home' && activeSection === link.id;
  };

  const handleLinkClick = (e, link) => {
    e.preventDefault();
    const wasDrawerOpen = mobileMenuOpen;
    setMobileMenuOpen(false);

    if (link.isPage) {
      if (onNavigate) onNavigate(link.id);
      return;
    }

    if (onScrollTo) {
      if (wasDrawerOpen) {
        setTimeout(() => onScrollTo(link.id), 45);
      } else {
        onScrollTo(link.id);
      }
    }
  };

  return (
    <>
      <header className="navbar">
        {/* Left: Book Tour Quick Action Button */}
        <button
          type="button"
          onClick={() => onOpenTourModal('Schedule Club Tour & Consultation')}
          className="search-icon"
          aria-label="Book a club tour"
          title="Book a Club Tour"
        >
          <Calendar className="w-4 h-4" aria-hidden="true" />
        </button>

        {/* Brand: Official Crest + Wordmark Lockup */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, { id: 'home', isPage: true })}
          className="brand-badge"
          aria-label="Trending Fitness Home"
        >
          <img
            src="/images/brand/trending-fitness-crest.webp"
            alt=""
            aria-hidden="true"
            width="240"
            height="163"
            decoding="async"
            className="brand-crest"
          />
          <img
            src="/images/brand/trending-fitness-wordmark-compact.webp"
            alt="Trending Fitness"
            width="480"
            height="85"
            decoding="async"
            className="brand-wordmark"
          />
        </a>

        {/* Center: Navigation Capsule Dock (Desktop) */}
        <nav className="navigation" aria-label="Main navigation">
          {navLinks.map((link) => {
            const isActive = isNavLinkActive(link);

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link)}
                className={isActive ? 'active' : ''}
                aria-current={isActive ? 'page' : undefined}
              >
                {link.name}
              </a>
            );
          })}
        </nav>

        {/* Right: Nav Actions */}
        <div className="nav-actions">
          <a
            href={`https://wa.me/${CLUB_INFO.whatsappRaw}?text=${encodeURIComponent('Hello Coach Akshay, I would like to join Trending Fitness.')}`}
            target="_blank"
            rel="noopener noreferrer"
            className="profile-icon"
            aria-label="Message Coach Akshay on WhatsApp"
            title="Message on WhatsApp"
          >
            <MessageCircle className="w-4 h-4" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => onOpenTourModal('Membership Enrollment')}
            className="join-button"
          >
            JOIN NOW
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            className="mobile-menu-toggle"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label="Open navigation menu"
          >
            <Menu className="w-5 h-5" aria-hidden="true" />
          </button>
        </div>
      </header>

      {/* Accessible Native Top-Layer Mobile Navigation Drawer */}
      <NativeDialog
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        labelledBy={drawerTitleId}
        className="tf-drawer p-5 sm:p-8 bg-[#080808] text-white border-l border-white/15 rounded-none shadow-2xl"
      >
        <div id="mobile-nav-drawer" className="flex flex-col justify-between min-h-full gap-6">
          <div>
            <div className="flex items-center justify-between gap-3 pb-5 border-b border-white/15">
              <div id={drawerTitleId} className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/images/brand/trending-fitness-crest.webp"
                  alt=""
                  aria-hidden="true"
                  width="240"
                  height="163"
                  decoding="async"
                  className="h-9 w-auto shrink-0"
                />
                <img
                  src="/images/brand/trending-fitness-wordmark.webp"
                  alt="Trending Fitness — Stronger Today, Better Tomorrow"
                  width="560"
                  height="120"
                  loading="lazy"
                  decoding="async"
                  className="h-8 w-auto min-w-0 object-contain"
                />
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="w-11 h-11 rounded-full border border-white/20 text-white hover:bg-white/10 flex items-center justify-center transition-colors shrink-0"
                aria-label="Close navigation menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="mt-5 flex flex-col gap-1.5" aria-label="Mobile navigation">
              {navLinks.map((link) => {
                const isActive = isNavLinkActive(link);

                return (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={(e) => handleLinkClick(e, link)}
                    aria-current={isActive ? 'page' : undefined}
                    className={`text-sm font-extrabold uppercase tracking-wider transition-colors flex items-center justify-between py-3 px-4 rounded-xl ${
                      isActive
                        ? 'bg-[#D7FF36] text-[#080808]'
                        : 'text-white/85 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    <span>{link.name}</span>
                    <ArrowUpRight className="w-4 h-4 shrink-0" />
                  </a>
                );
              })}
            </nav>
          </div>

          <div className="pt-5 border-t border-white/15 space-y-3">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTourModal('Membership Enrollment');
              }}
              className="w-full py-3.5 rounded-full font-black text-sm uppercase tracking-wider bg-[#D7FF36] hover:bg-white text-[#080808] shadow-md transition-colors flex items-center justify-center gap-2"
            >
              <span>JOIN NOW</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenTourModal('Schedule Club Tour & Consultation');
                }}
                className="py-3 px-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
              >
                <Calendar className="w-3.5 h-3.5 text-[#D7FF36] shrink-0" aria-hidden="true" />
                <span>Book Tour</span>
              </button>
              <a
                href={`https://wa.me/${CLUB_INFO.whatsappRaw}?text=${encodeURIComponent('Hello Coach Akshay, I would like to join Trending Fitness.')}`}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 px-3 rounded-xl border border-white/20 bg-white/5 hover:bg-white/10 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors"
              >
                <MessageCircle className="w-3.5 h-3.5 text-[#D7FF36] shrink-0" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>

            <p className="text-xs text-center tracking-wider uppercase font-semibold text-white/70 pt-1">
              Moinabad, Telangana • 2nd Floor, Rajput Haveli
            </p>
          </div>
        </div>
      </NativeDialog>
    </>
  );
}
