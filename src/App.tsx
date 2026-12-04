import { useEffect } from "react";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import { About } from "./components/About";
import Gallery from "./components/Gallery";
import Footer from "./components/Footer";

export default function App() {
  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const root = document.documentElement;
    const supportsScrollTimeline =
      typeof CSS !== "undefined" &&
      CSS.supports?.("animation-timeline", "scroll()");

    let removeScrollListener: (() => void) | undefined;
    if (!prefersReduced && !supportsScrollTimeline) {
      const updateProgress = () => {
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const ratio = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        root.style.setProperty("--scroll-progress", String(ratio));
      };
      updateProgress();
      window.addEventListener("scroll", updateProgress, { passive: true });
      removeScrollListener = () =>
        window.removeEventListener("scroll", updateProgress);
    }

    if (prefersReduced || !("IntersectionObserver" in window)) {
      return () => removeScrollListener?.();
    }

    root.classList.add("js-motion");

    const targets = Array.from(
      document.querySelectorAll<HTMLElement>("[data-reveal]"),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -20px 0px" },
    );

    targets.forEach((el) => {
      const rect = el.getBoundingClientRect();
      if (rect.top < window.innerHeight) {
        el.classList.add("is-visible");
      } else {
        observer.observe(el);
      }
    });

    return () => {
      observer.disconnect();
      removeScrollListener?.();
      root.classList.remove("js-motion");
    };
  }, []);

  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <a className="skip-link" href="#services">
        Aller au contenu principal
      </a>
      <Header />
      <main>
        <Hero />
        <Services />
        <About />
        <Gallery />
      </main>
      <Footer />
    </>
  );
}
