import { useEffect, useRef, useState } from "react";

// Fades in its children the first time they scroll into view.
// `from` sets the direction it slides in from: "up" (default), "down", "left" or "right".
// Each instance watches itself, so elements reveal one by one as the user scrolls.
const hiddenClasses = {
  up: "opacity-0 translate-y-8",
  down: "opacity-0 -translate-y-12",
  left: "opacity-0 -translate-x-16",
  right: "opacity-0 translate-x-16",
};

const Reveal = ({ children, delay = 0, from = "up", className = "" }) => {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (!("IntersectionObserver" in window)) {
      setShown(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShown(true);
          observer.disconnect();
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -60px 0px" }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-out motion-reduce:transition-none motion-reduce:opacity-100 motion-reduce:translate-x-0 motion-reduce:translate-y-0 ${
        shown ? "opacity-100 translate-x-0 translate-y-0" : hiddenClasses[from]
      } ${className}`}
    >
      {children}
    </div>
  );
};

export default Reveal;
