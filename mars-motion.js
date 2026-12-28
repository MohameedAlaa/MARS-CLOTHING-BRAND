/* ==========================================================================
   MARS — GSAP 3 + SCROLLTRIGGER EDITORIAL MOTION CHOREOGRAPHY
   Gracefully degrades if GSAP CDN is offline or prefers-reduced-motion is set.
   ========================================================================== */

(function (global) {
  const prefersReducedMotion =
    window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function hasGSAP() {
    return typeof global.gsap !== 'undefined' && !prefersReducedMotion;
  }

  function initHeaderScrollState() {
    const header = document.getElementById('header');
    if (!header) return;
    const sync = () => {
      if (window.scrollY > 24) {
        header.classList.add('is-scrolled');
      } else {
        header.classList.remove('is-scrolled');
      }
    };
    sync();
    window.addEventListener('scroll', sync, { passive: true });
  }

  function initHeroEntrance() {
    if (!hasGSAP()) return;
    const gsap = global.gsap;

    const heroLines = document.querySelectorAll('.hero-reveal-line');
    const heroFadeItems = document.querySelectorAll('.hero-reveal-fade');
    const heroPlate = document.querySelector('.hero-editorial-plate');

    if (heroLines.length) {
      gsap.from(heroLines, {
        yPercent: 108,
        opacity: 0,
        duration: 1.05,
        stagger: 0.11,
        ease: 'power4.out',
        clearProps: 'transform,opacity'
      });
    }

    if (heroFadeItems.length) {
      gsap.from(heroFadeItems, {
        y: 20,
        opacity: 0,
        duration: 0.85,
        delay: 0.25,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }

    if (heroPlate) {
      gsap.from(heroPlate, {
        y: 34,
        opacity: 0,
        duration: 1.05,
        delay: 0.22,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      });
    }
  }

  function initScrollChoreography() {
    if (!hasGSAP() || typeof global.ScrollTrigger === 'undefined') return;

    const gsap = global.gsap;
    const ScrollTrigger = global.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Subtle parallax on lookbook / campaign photography
    document.querySelectorAll('[data-parallax]').forEach((img) => {
      const amount = Number(img.getAttribute('data-parallax')) || 10;
      gsap.fromTo(
        img,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: 'none',
          scrollTrigger: {
            trigger: img.parentElement || img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.8
          }
        }
      );
    });

    // Editorial section header reveals
    document.querySelectorAll('[data-reveal="up"]').forEach((el) => {
      gsap.from(el, {
        y: 26,
        opacity: 0,
        duration: 0.8,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      });
    });

    // Staggered grid children (product cards, pillars, lookbook cards)
    document.querySelectorAll('[data-stagger-grid]').forEach((grid) => {
      const items = grid.querySelectorAll(':scope > *');
      if (!items.length) return;
      gsap.from(items, {
        y: 28,
        opacity: 0,
        duration: 0.72,
        stagger: 0.07,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: grid,
          start: 'top 88%',
          once: true
        }
      });
    });
  }

  function animateGridRefresh(container) {
    if (!container || !hasGSAP()) return;
    const cards = container.querySelectorAll('.pro-card');
    if (!cards.length) return;

    global.gsap.fromTo(
      cards,
      { y: 18, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.45,
        stagger: 0.045,
        ease: 'power3.out',
        clearProps: 'transform,opacity'
      }
    );
  }

  global.MarsMotion = {
    animateGridRefresh
  };

  document.addEventListener('DOMContentLoaded', () => {
    initHeaderScrollState();
    initHeroEntrance();
    initScrollChoreography();
  });
})(window);
