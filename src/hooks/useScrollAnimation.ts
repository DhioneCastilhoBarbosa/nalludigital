import { useEffect } from 'react';

export function useScrollAnimation() {
  useEffect(() => {
    const els = document.querySelectorAll('[data-animate], [data-animate-left], [data-animate-right]');

    const markVisibleIfInView = (el: Element) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        el.classList.add('visible');
      }
    };

    els.forEach(markVisibleIfInView);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
          }
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -30px 0px' }
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);
}
