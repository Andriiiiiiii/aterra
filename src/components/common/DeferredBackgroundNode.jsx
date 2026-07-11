import { useEffect, useRef, useState } from "react";

const DEFAULT_ROOT_MARGIN = "900px 0px";

export default function DeferredBackgroundNode({
  className,
  title,
  style,
  backgroundSrc = "",
  rootMargin = DEFAULT_ROOT_MARGIN,
}) {
  const elementRef = useRef(null);
  const [shouldLoad, setShouldLoad] = useState(() => !backgroundSrc);

  useEffect(() => {
    if (!backgroundSrc) {
      setShouldLoad(false);
      return undefined;
    }

    const element = elementRef.current;
    if (!element) {
      return undefined;
    }

    if (typeof window === "undefined" || typeof IntersectionObserver !== "function") {
      setShouldLoad(true);
      return undefined;
    }

    const viewportHeight = window.visualViewport?.height || window.innerHeight || 0;
    const rect = element.getBoundingClientRect();

    if (rect.top <= viewportHeight + 900) {
      setShouldLoad(true);
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting || entry.intersectionRatio > 0)) {
        setShouldLoad(true);
        observer.disconnect();
      }
    }, {
      root: null,
      rootMargin,
      threshold: 0.01,
    });

    observer.observe(element);

    return () => {
      observer.disconnect();
    };
  }, [backgroundSrc, rootMargin]);

  const nextStyle = shouldLoad && backgroundSrc
    ? { ...style, backgroundImage: `url("${backgroundSrc}")` }
    : { ...style, backgroundImage: "none" };

  return (
    <div
      ref={elementRef}
      className={className}
      title={title}
      style={nextStyle}
    />
  );
}
