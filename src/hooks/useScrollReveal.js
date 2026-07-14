import { useEffect, useRef } from 'react';

export function useScrollReveal(threshold = 0.15) {
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold, rootMargin: '0px 0px -50px 0px' }
    );

    const el = ref.current;
    if (el) {
      const animatedElements = el.querySelectorAll(
        '.animate-fade-up, .animate-fade-down, .animate-fade-left, .animate-fade-right, .animate-scale, .animate-fade-in'
      );
      animatedElements.forEach((child) => observer.observe(child));
    }

    return () => observer.disconnect();
  }, [threshold]);

  return ref;
}
