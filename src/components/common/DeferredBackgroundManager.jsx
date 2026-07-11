import { useLayoutEffect } from "react";

const NODE_SELECTOR = ".figma-node";
const READY_CLASS = "figma-background-ready";
const PRELOAD_VIEWPORTS = 1.25;

export default function DeferredBackgroundManager() {
  useLayoutEffect(() => {
    const applicationRoot = document.getElementById("root");
    if (!applicationRoot) return undefined;

    const pendingElements = new Set();
    const viewportHeight = () => window.visualViewport?.height || window.innerHeight || 0;

    const markReady = (element) => {
      element.classList.add(READY_CLASS);
      pendingElements.delete(element);
    };

    const isNearViewport = (element) => {
      const rect = element.getBoundingClientRect();
      if (rect.width <= 0 && rect.height <= 0) return false;
      const preloadDistance = viewportHeight() * PRELOAD_VIEWPORTS;
      return rect.bottom >= -preloadDistance && rect.top <= viewportHeight() + preloadDistance;
    };

    let intersectionObserver = null;
    if (typeof IntersectionObserver === "function") {
      intersectionObserver = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting && entry.intersectionRatio <= 0) return;
          markReady(entry.target);
          intersectionObserver.unobserve(entry.target);
        });
      }, {
        root: null,
        rootMargin: `${PRELOAD_VIEWPORTS * 100}% 0px`,
        threshold: 0.01,
      });
    }

    const registerElement = (element) => {
      if (!(element instanceof HTMLElement) || element.classList.contains(READY_CLASS)) return;
      if (!intersectionObserver || isNearViewport(element)) {
        markReady(element);
        return;
      }
      pendingElements.add(element);
      intersectionObserver.observe(element);
    };

    const registerTree = (node) => {
      if (!(node instanceof Element)) return;
      if (node.matches(NODE_SELECTOR)) registerElement(node);
      node.querySelectorAll(NODE_SELECTOR).forEach(registerElement);
    };

    const unregisterTree = (node) => {
      if (!(node instanceof Element) || !intersectionObserver) return;
      if (node.matches(NODE_SELECTOR)) {
        intersectionObserver.unobserve(node);
        pendingElements.delete(node);
      }
      node.querySelectorAll(NODE_SELECTOR).forEach((element) => {
        intersectionObserver.unobserve(element);
        pendingElements.delete(element);
      });
    };

    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach(registerTree);
        mutation.removedNodes.forEach(unregisterTree);
      });
    });

    const refreshPendingElements = () => {
      pendingElements.forEach((element) => {
        if (!element.isConnected) {
          pendingElements.delete(element);
          return;
        }
        if (isNearViewport(element)) {
          markReady(element);
          intersectionObserver?.unobserve(element);
        }
      });
    };

    registerTree(applicationRoot);
    mutationObserver.observe(applicationRoot, { childList: true, subtree: true });
    window.addEventListener("resize", refreshPendingElements, { passive: true });
    window.visualViewport?.addEventListener("resize", refreshPendingElements, { passive: true });

    return () => {
      mutationObserver.disconnect();
      intersectionObserver?.disconnect();
      pendingElements.clear();
      window.removeEventListener("resize", refreshPendingElements);
      window.visualViewport?.removeEventListener("resize", refreshPendingElements);
    };
  }, []);

  return null;
}
