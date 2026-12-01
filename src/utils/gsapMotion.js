import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Initialize scoped GSAP + ScrollTrigger motion choreography on existing
 * DOM elements without altering DOM structure, classes, or React state.
 * Returns a cleanup callback that reverts all GSAP timelines & ScrollTriggers.
 */
export function initSiteMotion(containerElement, currentPage = 'home') {
  if (!containerElement || typeof window === 'undefined') {
    return () => {};
  }

  const ctx = gsap.context(() => {
    const mm = gsap.matchMedia();

    mm.add(
      {
        isDesktop: '(min-width: 1024px) and (prefers-reduced-motion: no-preference)',
        isTabletMobile: '(max-width: 1023px) and (prefers-reduced-motion: no-preference)',
        reduceMotion: '(prefers-reduced-motion: reduce)',
      },
      (context) => {
        const { isDesktop, reduceMotion } = context.conditions;

        // WCAG 2.2 / Reduced Motion compliance: keep all content immediately static
        if (reduceMotion) {
          return;
        }

        // 1. Sticky Navigation Scroll-State Elevation
        const navbar = containerElement.querySelector('.navbar');
        if (navbar) {
          ScrollTrigger.create({
            trigger: containerElement,
            start: '24px top',
            end: 'max',
            toggleClass: { targets: navbar, className: 'is-scrolled' },
          });
        }

        if (currentPage === 'home') {
          setupHomeHeroMotion(containerElement, isDesktop);
          setupPhilosophyStorytelling(containerElement, isDesktop);
          setupFacilitiesMotion(containerElement, isDesktop);
          setupCoachSpotlightMotion(containerElement);
          setupTransformationsPreviewMotion(containerElement);
          setupScheduleHeaderMotion(containerElement);
          setupMembershipMotion(containerElement, isDesktop);
          setupTestimonialsMotion(containerElement);
        } else {
          setupSubpageMotion(containerElement);
        }

        setupFooterMotion(containerElement);
      }
    );
  }, containerElement);

  // Recalculate ScrollTrigger geometry once condensed webfonts finish rendering
  let cancelled = false;
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => {
      if (!cancelled) {
        ScrollTrigger.refresh();
      }
    });
  }

  return () => {
    cancelled = true;
    ctx.revert();
  };
}

function setupHomeHeroMotion(root, isDesktop) {
  const hero = root.querySelector('.hero');
  if (!hero) return;

  const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

  const headline = hero.querySelector('.headline-group h1');
  const subTitle = hero.querySelector('.hero-text-block h2');
  const subCopy = hero.querySelector('.hero-text-block p');
  const avatarsRow = hero.querySelector('.hero-avatars-row');
  const heroFrame = hero.querySelector('.hero-image');
  const heroImg = hero.querySelector('.hero-image img');
  const galleryCards = hero.querySelectorAll('.gallery-card');
  const badgeControls = hero.querySelectorAll('.gallery-expand, .gallery-arrow, .start-button');

  // Keep LCP headline, hero photo, and primary START CTA at opacity: 1 immediately
  if (headline) {
    tl.from(headline, {
      y: 16,
      duration: isDesktop ? 0.75 : 0.5,
      clearProps: 'transform',
    });
  }

  const subTargets = [subTitle, subCopy, avatarsRow].filter(Boolean);
  if (subTargets.length) {
    tl.from(
      subTargets,
      {
        y: 12,
        duration: 0.55,
        stagger: 0.08,
        clearProps: 'transform',
      },
      '-=0.55'
    );
  }

  if (heroFrame) {
    tl.from(
      heroFrame,
      {
        scale: 0.985,
        duration: 0.75,
        clearProps: 'transform',
      },
      '<'
    );
  }

  if (heroImg && isDesktop) {
    tl.from(
      heroImg,
      {
        scale: 1.06,
        duration: 0.9,
        ease: 'power2.out',
        clearProps: 'transform',
      },
      '<'
    );
  }

  if (galleryCards.length) {
    tl.from(
      galleryCards,
      {
        y: 18,
        duration: 0.6,
        stagger: 0.1,
        clearProps: 'transform',
      },
      '-=0.45'
    );
  }

  if (badgeControls.length) {
    tl.from(
      badgeControls,
      {
        scale: 0.94,
        duration: 0.45,
        stagger: 0.06,
        ease: 'back.out(1.2)',
        clearProps: 'transform',
      },
      '-=0.4'
    );
  }

  // Desktop-only continuous scroll parallax & gentle hero depth exit
  if (isDesktop) {
    if (heroImg) {
      gsap.fromTo(
        heroImg,
        { scale: 1, yPercent: -3 },
        {
          scale: 1.09,
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: hero,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    }

    const gallery = hero.querySelector('.image-gallery');
    if (gallery) {
      gsap.to(gallery, {
        y: -26,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }

    const heroContent = hero.querySelector('.hero-content');
    if (heroContent) {
      gsap.to(heroContent, {
        yPercent: 6,
        opacity: 0.4,
        ease: 'none',
        scrollTrigger: {
          trigger: hero,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      });
    }
  }
}

function revealSectionHeader(section, triggerSelector = null) {
  if (!section) return;
  const triggerEl = triggerSelector ? section.querySelector(triggerSelector) : section;
  const badge = section.querySelector('span.inline-block');
  const heading = section.querySelector('h2, h1');
  const copy = section.querySelector('p');

  if (heading) {
    gsap.from(heading, {
      clipPath: 'inset(0% 0% 100% 0%)',
      y: 28,
      duration: 0.85,
      ease: 'power3.out',
      clearProps: 'clipPath,transform',
      scrollTrigger: {
        trigger: triggerEl || heading,
        start: 'top 88%',
        once: true,
      },
    });
  }

  const accents = [badge, copy].filter(Boolean);
  if (accents.length) {
    gsap.from(accents, {
      y: 18,
      autoAlpha: 0,
      duration: 0.65,
      stagger: 0.1,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: triggerEl || accents[0],
        start: 'top 88%',
        once: true,
      },
    });
  }
}

function setupPhilosophyStorytelling(root, isDesktop) {
  const section = root.querySelector('#philosophy');
  if (!section) return;

  revealSectionHeader(section);

  const leftCol = section.querySelector('.lg\\:col-span-5');
  if (leftCol) {
    const quote = leftCol.querySelector('blockquote');
    const footerMeta = leftCol.querySelector('.pt-2');
    const items = [quote, footerMeta].filter(Boolean);
    if (items.length) {
      gsap.from(items, {
        y: 24,
        autoAlpha: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: leftCol,
          start: 'top 82%',
          once: true,
        },
      });
    }
  }

  // Synchronized sticky storytelling highlight as each numbered pillar enters reading zone
  const pillars = section.querySelectorAll('.lg\\:col-span-7 > div');
  if (isDesktop && pillars.length) {
    pillars.forEach((pillar) => {
      ScrollTrigger.create({
        trigger: pillar,
        start: 'top 62%',
        end: 'bottom 38%',
        toggleClass: 'is-pillar-active',
      });
    });
  }
}

function setupFacilitiesMotion(root, isDesktop) {
  const section = root.querySelector('#facilities');
  if (!section) return;

  revealSectionHeader(section);

  // Subtle scrubbed depth parallax inside bento photography without colliding with card motion.div
  if (isDesktop) {
    const cardImages = section.querySelectorAll('.grid > div img');
    cardImages.forEach((img) => {
      gsap.fromTo(
        img,
        { yPercent: -5, scale: 1.08 },
        {
          yPercent: 5,
          scale: 1.0,
          ease: 'none',
          scrollTrigger: {
            trigger: img.closest('.group') || img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );
    });
  }

  const bottomBanner = section.querySelector('.mt-12');
  if (bottomBanner) {
    gsap.from(bottomBanner, {
      y: 28,
      scale: 0.98,
      autoAlpha: 0,
      duration: 0.75,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: bottomBanner,
        start: 'top 90%',
        once: true,
      },
    });
  }
}

function setupCoachSpotlightMotion(root) {
  const section = root.querySelector('#trainers');
  if (!section) return;

  revealSectionHeader(section);

  const details = section.querySelectorAll('.md\\:col-span-7 > *');
  if (details.length) {
    gsap.from(details, {
      y: 14,
      duration: 0.4,
      stagger: 0.05,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: section.querySelector('.md\\:col-span-7') || details[0],
        start: 'top 95%',
        once: true,
      },
    });
  }
}

function setupTransformationsPreviewMotion(root) {
  const section = root.querySelector('#trainers + section');
  if (!section) return;

  revealSectionHeader(section);

  const ctaBtn = section.querySelector('.flex.flex-col > button');
  if (ctaBtn) {
    gsap.from(ctaBtn, {
      y: 16,
      autoAlpha: 0,
      duration: 0.6,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: ctaBtn,
        start: 'top 90%',
        once: true,
      },
    });
  }

  const photos = section.querySelectorAll('.grid > div img');
  photos.forEach((img) => {
    gsap.from(img, {
      scale: 1.07,
      duration: 0.8,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: img.closest('.group') || img,
        start: 'top 88%',
        once: true,
      },
    });
  });
}

function setupScheduleHeaderMotion(root) {
  const section = root.querySelector('#schedule');
  if (!section) return;

  revealSectionHeader(section);

  const controls = section.querySelector('.space-y-6.mb-12');
  if (controls) {
    gsap.from(controls, {
      y: 20,
      autoAlpha: 0,
      duration: 0.65,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: controls,
        start: 'top 88%',
        once: true,
      },
    });
  }
}

function setupMembershipMotion(root, isDesktop) {
  const section = root.querySelector('#membership');
  if (!section) return;

  revealSectionHeader(section);

  const prices = section.querySelectorAll('.font-display.font-black.text-5xl');
  if (prices.length) {
    gsap.from(prices, {
      y: 16,
      scale: 0.94,
      duration: 0.6,
      stagger: 0.08,
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: section.querySelector('.grid'),
        start: 'top 85%',
        once: true,
      },
    });
  }

  const ptBanner = section.querySelector('.rounded-\\[36px\\]');
  if (ptBanner) {
    gsap.from(ptBanner, {
      y: 34,
      scale: 0.98,
      autoAlpha: 0,
      duration: 0.8,
      ease: 'power3.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: ptBanner,
        start: 'top 88%',
        once: true,
      },
    });

    if (isDesktop) {
      const poster = ptBanner.querySelector('img');
      if (poster) {
        gsap.from(poster, {
          scale: 1.06,
          duration: 0.9,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: ptBanner,
            start: 'top 85%',
            once: true,
          },
        });
      }
    }
  }
}

function setupTestimonialsMotion(root) {
  const section = root.querySelector('#membership + section');
  if (!section) return;

  revealSectionHeader(section);

  const controlsRow = section.querySelector('.mt-8');
  const bottomCta = section.querySelector('.mt-14');
  const items = [controlsRow, bottomCta].filter(Boolean);
  if (items.length) {
    gsap.from(items, {
      y: 22,
      autoAlpha: 0,
      duration: 0.65,
      stagger: 0.12,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: controlsRow || bottomCta,
        start: 'top 90%',
        once: true,
      },
    });
  }
}

function setupSubpageMotion(root) {
  const sections = root.querySelectorAll('.flex-1 section');
  sections.forEach((sec, index) => {
    if (index > 0) {
      revealSectionHeader(sec);
    }

    // Stagger pure HTML card grids on AboutTrainerPage & TransformationsPage (excluding Framer Motion filter grids)
    const pureCards = sec.querySelectorAll('.md\\:grid-cols-2 > div, .lg\\:grid-cols-4 > div');
    if (pureCards.length) {
      gsap.from(pureCards, {
        y: 28,
        scale: 0.97,
        autoAlpha: 0,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform,opacity,visibility',
        scrollTrigger: {
          trigger: pureCards[0].parentElement,
          start: 'top 86%',
          once: true,
        },
      });
    }
  });
}

function setupFooterMotion(root) {
  const footer = root.querySelector('footer');
  if (!footer) return;

  const cols = footer.querySelectorAll('.grid > div');
  if (cols.length) {
    gsap.from(cols, {
      y: 24,
      autoAlpha: 0,
      duration: 0.7,
      stagger: 0.09,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: footer,
        start: 'top 90%',
        once: true,
      },
    });
  }

  const legalRow = footer.querySelector('.pt-8');
  if (legalRow) {
    gsap.from(legalRow, {
      autoAlpha: 0,
      y: 12,
      duration: 0.55,
      ease: 'power2.out',
      clearProps: 'transform,opacity,visibility',
      scrollTrigger: {
        trigger: legalRow,
        start: 'top 95%',
        once: true,
      },
    });
  }
}
