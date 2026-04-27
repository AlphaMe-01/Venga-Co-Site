import { useEffect } from "react";
import { useLocation } from "react-router-dom";

function MotionObserver() {
  const location = useLocation();

  useEffect(() => {
    const elements = Array.from(document.querySelectorAll("[data-reveal]"));

    if (elements.length === 0) {
      return undefined;
    }

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const revealElement = (element) => {
      element.classList.add("is-visible");
    };

    if (prefersReducedMotion) {
      elements.forEach(revealElement);
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            revealElement(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.16,
        rootMargin: "0px 0px -12% 0px",
      },
    );

    const frame = window.requestAnimationFrame(() => {
      elements.forEach((element) => {
        element.classList.remove("is-visible");

        const rect = element.getBoundingClientRect();

        if (rect.top < window.innerHeight * 0.88) {
          revealElement(element);
          return;
        }

        observer.observe(element);
      });
    });

    return () => {
      window.cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [location.pathname]);

  return null;
}

export default MotionObserver;
