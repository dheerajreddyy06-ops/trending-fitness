import React, { useState, useEffect, useRef, useCallback, lazy, Suspense } from 'react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import Hero from './components/sections/Hero';
import Philosophy from './components/sections/Philosophy';
import FacilitiesBento from './components/sections/FacilitiesBento';
import TrainersDirectory from './components/sections/TrainersDirectory';
import HomeTransformationsPreview from './components/sections/HomeTransformationsPreview';
import ScheduleExplorer from './components/sections/ScheduleExplorer';
import MembershipTiers from './components/sections/MembershipTiers';
import Testimonials from './components/sections/Testimonials';
import { initSiteMotion } from './utils/gsapMotion';

const TransformationsPage = lazy(() => import('./components/pages/TransformationsPage'));
const AboutTrainerPage = lazy(() => import('./components/pages/AboutTrainerPage'));
const TourBookingModal = lazy(() => import('./components/modals/TourBookingModal'));
const ClassBookingModal = lazy(() => import('./components/modals/ClassBookingModal'));

const ROUTE_META = {
  home: {
    path: '/',
    title: 'TRENDING FITNESS | High Performance Athletic Training Club',
    description:
      'A premier high performance training club in Moinabad. Heavy strength training under Coach Akshay, functional athletic conditioning, and transformative personal training.',
  },
  transformations: {
    path: '/transformations',
    title: 'Transformations & Case Studies | TRENDING FITNESS',
    description:
      'Explore documented member transformations, body recomposition results, and coaching case studies at Trending Fitness Moinabad.',
  },
  'about-trainer': {
    path: '/about-trainer',
    title: 'Coach Akshay — Head Coach & Founder | TRENDING FITNESS',
    description:
      'Meet Coach Akshay, Founder and Head Strength Coach at Trending Fitness. Strength training methodology, coaching philosophy, and 1:1 consultation.',
  },
};

function resolvePageFromLocation() {
  if (typeof window === 'undefined') return 'home';

  const hashClean = window.location.hash.replace(/^#\/?/, '').split('?')[0];
  if (hashClean === 'transformations') return 'transformations';
  if (hashClean === 'about-trainer') return 'about-trainer';

  const pathClean = window.location.pathname.replace(/^\/+|\/+$/g, '');
  if (pathClean === 'transformations') return 'transformations';
  if (pathClean === 'about-trainer') return 'about-trainer';

  return 'home';
}

function LazyPageShell({ onMounted, children }) {
  const onMountedRef = useRef(onMounted);
  onMountedRef.current = onMounted;

  useEffect(() => {
    onMountedRef.current?.();
  }, []);

  return children;
}

export default function App() {
  const siteRef = useRef(null);
  const [currentPage, setCurrentPage] = useState(resolvePageFromLocation);
  const [motionRevision, setMotionRevision] = useState(0);
  const handleLazyMounted = useCallback(() => {
    setMotionRevision((r) => r + 1);
  }, []);

  const [tourModalOpen, setTourModalOpen] = useState(false);
  const [hasLoadedTourModal, setHasLoadedTourModal] = useState(false);
  const [tourInterest, setTourInterest] = useState('Private Tour & Walkthrough');
  const [selectedCoach, setSelectedCoach] = useState(null);

  const [classModalOpen, setClassModalOpen] = useState(false);
  const [hasLoadedClassModal, setHasLoadedClassModal] = useState(false);
  const [selectedSession, setSelectedSession] = useState(null);

  // Sync clean URL paths (/transformations, /about-trainer) and legacy hash routes (#/...)
  useEffect(() => {
    if (typeof window !== 'undefined' && 'scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }

    const syncFromLocation = () => {
      const next = resolvePageFromLocation();
      setCurrentPage(next);
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    };

    syncFromLocation();
    window.addEventListener('popstate', syncFromLocation);
    window.addEventListener('hashchange', syncFromLocation);
    return () => {
      window.removeEventListener('popstate', syncFromLocation);
      window.removeEventListener('hashchange', syncFromLocation);
    };
  }, []);

  // Update per-route document title, meta description, and Open Graph tags
  useEffect(() => {
    const meta = ROUTE_META[currentPage] || ROUTE_META.home;
    document.title = meta.title;

    const descEl = document.querySelector('meta[name="description"]');
    if (descEl) descEl.setAttribute('content', meta.description);

    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', meta.title);

    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', meta.description);
  }, [currentPage]);

  // Scoped GSAP ScrollTrigger choreography lifecycle
  useEffect(() => {
    const cleanup = initSiteMotion(siteRef.current, currentPage);
    return cleanup;
  }, [currentPage, motionRevision]);

  const handleNavigate = (page) => {
    const targetPage = ROUTE_META[page] ? page : 'home';
    const nextPath = ROUTE_META[targetPage].path;

    setCurrentPage(targetPage);
    if (window.location.pathname !== nextPath || window.location.hash) {
      window.history.pushState(null, '', nextPath);
    }
    // Route transitions should land at the top immediately so lazy sections/ScrollTrigger don't settle mid-scroll
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  };

  const handleOpenTour = (interest = 'Private Tour & Walkthrough', coach = null) => {
    setHasLoadedTourModal(true);
    setTourInterest(interest);
    setSelectedCoach(coach);
    setTourModalOpen(true);
  };

  const handleCloseTour = () => {
    setTourModalOpen(false);
    setSelectedCoach(null);
  };

  const handleSelectCoach = (coach) => {
    if (coach.id === 'akshay') {
      handleNavigate('about-trainer');
    } else {
      handleOpenTour(`1:1 Master Consultation with ${coach.name}`, coach);
    }
  };

  const handleApplyMembership = (tier) => {
    handleOpenTour(`Membership Application: ${tier.name} Tier`, null);
  };

  const handleBookClass = (session) => {
    setHasLoadedClassModal(true);
    setSelectedSession(session);
    setClassModalOpen(true);
  };

  const handleCloseClassModal = () => {
    setClassModalOpen(false);
    setSelectedSession(null);
  };

  const handleScrollTo = (id) => {
    const cleanId = id.replace('#', '');
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const behavior = reduced ? 'auto' : 'smooth';

    if (currentPage !== 'home') {
      handleNavigate('home');
      setTimeout(() => {
        const el = document.getElementById(cleanId);
        if (el) el.scrollIntoView({ behavior });
      }, 120);
    } else {
      const el = document.getElementById(cleanId);
      if (el) el.scrollIntoView({ behavior });
    }
  };

  return (
    <div className="min-h-screen bg-[#080808] text-white flex flex-col font-sans selection:bg-[#D7FF36] selection:text-[#080808]">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div ref={siteRef} className="site-wrapper">
        {/* Global Navigation Landmark */}
        <Navbar
          onOpenTourModal={(interest) => handleOpenTour(interest || 'Private Tour & Walkthrough')}
          currentPage={currentPage}
          onNavigate={handleNavigate}
          onScrollTo={handleScrollTo}
        />

        {/* Primary Document Content Landmark */}
        <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-none">
          {currentPage === 'home' && (
            <>
              <Hero
                onOpenTourModal={(interest) => handleOpenTour(interest || 'Founding Member Invitation')}
                onScrollTo={handleScrollTo}
                onNavigate={handleNavigate}
              />

              <Philosophy />

              <FacilitiesBento onOpenTourModal={(interest) => handleOpenTour(interest || 'Facilities Exploration')} />

              <TrainersDirectory onSelectCoach={handleSelectCoach} />

              <HomeTransformationsPreview
                onNavigate={handleNavigate}
                onOpenTourModal={(interest) => handleOpenTour(interest || 'Transformation Consultation')}
              />

              <ScheduleExplorer onBookClass={handleBookClass} />

              <MembershipTiers onApplyMembership={handleApplyMembership} />

              <Testimonials onNavigate={handleNavigate} />
            </>
          )}

          {currentPage === 'transformations' && (
            <Suspense
              fallback={
                <div className="min-h-[60vh] bg-[#080808] flex items-center justify-center text-white/60 text-sm">
                  Loading transformations...
                </div>
              }
            >
              <LazyPageShell onMounted={handleLazyMounted}>
                <TransformationsPage
                  onOpenTourModal={(interest) => handleOpenTour(interest || 'Client Transformation Inquiry')}
                  onNavigate={handleNavigate}
                />
              </LazyPageShell>
            </Suspense>
          )}

          {currentPage === 'about-trainer' && (
            <Suspense
              fallback={
                <div className="min-h-[60vh] bg-[#080808] flex items-center justify-center text-white/60 text-sm">
                  Loading Coach Akshay profile...
                </div>
              }
            >
              <LazyPageShell onMounted={handleLazyMounted}>
                <AboutTrainerPage
                  onOpenTourModal={(interest) => handleOpenTour(interest || '1:1 Consultation with Coach Akshay')}
                  onNavigate={handleNavigate}
                />
              </LazyPageShell>
            </Suspense>
          )}
        </main>

        {/* Global Footer Landmark */}
        <Footer
          onOpenTourModal={(interest) => handleOpenTour(interest || 'Private Club Tour')}
          onNavigate={handleNavigate}
          onScrollTo={handleScrollTo}
        />
      </div>

      {/* Lazy-Loaded Accessible Native Dialog Modals */}
      {(hasLoadedTourModal || tourModalOpen) && (
        <Suspense fallback={null}>
          <TourBookingModal
            isOpen={tourModalOpen}
            onClose={handleCloseTour}
            defaultInterest={tourInterest}
            defaultCoach={selectedCoach}
          />
        </Suspense>
      )}

      {(hasLoadedClassModal || classModalOpen) && (
        <Suspense fallback={null}>
          <ClassBookingModal
            isOpen={classModalOpen}
            onClose={handleCloseClassModal}
            session={selectedSession}
          />
        </Suspense>
      )}
    </div>
  );
}
