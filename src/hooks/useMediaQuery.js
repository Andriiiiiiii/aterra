import { useEffect, useState } from "react";

function canUseMatchMedia() {
  return typeof window !== "undefined" && typeof window.matchMedia === "function";
}

export default function useMediaQuery(
  query,
  { defaultValue = false, getMatch = null, watchLocation = false } = {},
) {
  const resolveMatch = () => {
    if (typeof getMatch === "function") {
      const resolved = getMatch();
      if (typeof resolved === "boolean") {
        return resolved;
      }
    }

    if (!canUseMatchMedia()) {
      return defaultValue;
    }

    return window.matchMedia(query).matches;
  };

  const [matches, setMatches] = useState(resolveMatch);

  useEffect(() => {
    const updateMatch = () => {
      setMatches(resolveMatch());
    };

    updateMatch();

    const mediaQuery = canUseMatchMedia() ? window.matchMedia(query) : null;

    if (mediaQuery) {
      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", updateMatch);
      } else {
        mediaQuery.addListener(updateMatch);
      }
    }

    if (watchLocation) {
      window.addEventListener("hashchange", updateMatch);
      window.addEventListener("popstate", updateMatch);
    }

    return () => {
      if (mediaQuery) {
        if (typeof mediaQuery.removeEventListener === "function") {
          mediaQuery.removeEventListener("change", updateMatch);
        } else {
          mediaQuery.removeListener(updateMatch);
        }
      }

      if (watchLocation) {
        window.removeEventListener("hashchange", updateMatch);
        window.removeEventListener("popstate", updateMatch);
      }
    };
  }, [defaultValue, getMatch, query, watchLocation]);

  return matches;
}
