import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

/**
 * Resilient scroll-reveal.
 *
 * Adds the `in` class to `.reveal` elements as they enter the viewport. Unlike a
 * one-shot effect, this keeps a persistent IntersectionObserver and a
 * MutationObserver so elements added *after* the initial render — lazy-loaded
 * routes, filtered/paginated lists — are always picked up. A safety timer
 * guarantees content is never left hidden if observers are unavailable.
 */
export default function useScrollReveal() {
  const { pathname } = useLocation();

  useEffect(() => {
    const supported = 'IntersectionObserver' in window;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const revealAll = () =>
      document.querySelectorAll('.reveal:not(.in)').forEach((el) => el.classList.add('in'));

    if (!supported || reduced) {
      revealAll();
      return undefined;
    }

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('in');
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -8% 0px' }
    );

    const scan = () => {
      document.querySelectorAll('.reveal:not(.in)').forEach((el) => {
        if (el.dataset.ioWatched) return;
        el.dataset.ioWatched = '1';
        // Elements already within the viewport on first paint reveal immediately.
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          el.classList.add('in');
        } else {
          io.observe(el);
        }
      });
    };

    // Initial scan + a couple of microtask/raf retries for lazy content.
    scan();
    const raf = requestAnimationFrame(scan);
    const t1 = setTimeout(scan, 150);

    // Watch for DOM changes (route swaps, filtered lists) and re-scan.
    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    // Safety net: never leave content hidden.
    const safety = setTimeout(revealAll, 2500);

    return () => {
      io.disconnect();
      mo.disconnect();
      cancelAnimationFrame(raf);
      clearTimeout(t1);
      clearTimeout(safety);
    };
  }, [pathname]);
}
