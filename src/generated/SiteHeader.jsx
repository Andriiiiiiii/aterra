import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import MobileDrawerMenu from "../components/navigation/MobileDrawerMenu";
import { preloadPageScene } from "../pagePreload";
import { navigateToPage } from "../pageRouting";
import {
  getButtonLikeProps,
  navigateToBrandPage,
  scrollToPageBottom,
} from "../components/navigation/navigationUtils";
import "./siteheader.css";

const MOBILE_MENU_QUERY = "(max-width: 1024px)";
const MOBILE_BASE_WIDTH = 375;
const MOBILE_MENU_BUTTON_BASE_SIZE = 44;

function shouldShowMobileMenuButton(headerElement) {
  if (typeof window === "undefined") {
    return false;
  }

  const rootElement = headerElement?.closest?.(".figma-root");
  const pageElement = headerElement?.closest?.(".figma-page");
  const isMobileScene = (
    rootElement?.dataset?.figmaMode === "mobile"
    || pageElement?.classList?.contains("figma-mobile-page")
    || pageElement?.classList?.contains("figma-and-mobile-page")
  );
  const isMobileViewport = (
    typeof window.matchMedia === "function"
    && window.matchMedia(MOBILE_MENU_QUERY).matches
  );

  return Boolean(isMobileScene || isMobileViewport);
}

export default function SiteHeader() {
  const headerRef = useRef(null);
  const mobileMenuButtonRef = useRef(null);
  const restoreMenuFocusRef = useRef(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showMobileMenuButton, setShowMobileMenuButton] = useState(false);
  const [mobileMenuButtonStyle, setMobileMenuButtonStyle] = useState(null);

  useEffect(() => {
    const headerElement = headerRef.current;
    if (!headerElement) {
      return undefined;
    }

    let frameId = 0;
    const scrollContainer = headerElement.closest(".figma-page");

    const getScrollOffset = () => {
      const containerOffset = scrollContainer instanceof HTMLElement ? scrollContainer.scrollTop : 0;
      return Math.max(window.scrollY, containerOffset);
    };

    const updateScrolled = () => {
      frameId = 0;
      const nextScrolled = getScrollOffset() > 10;
      setScrolled((current) => (current === nextScrolled ? current : nextScrolled));
    };

    const handleScroll = () => {
      if (frameId !== 0) {
        return;
      }

      frameId = window.requestAnimationFrame(updateScrolled);
    };

    updateScrolled();
    window.addEventListener("scroll", handleScroll, { passive: true });
    if (scrollContainer instanceof HTMLElement) {
      scrollContainer.addEventListener("scroll", handleScroll, { passive: true });
    }

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("scroll", handleScroll);
      if (scrollContainer instanceof HTMLElement) {
        scrollContainer.removeEventListener("scroll", handleScroll);
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!showMobileMenuButton || typeof window === "undefined") {
      setMobileMenuButtonStyle(null);
      return undefined;
    }

    const headerElement = headerRef.current;
    const contactElement = headerElement?.querySelector?.(".sh-contact");
    if (!(contactElement instanceof HTMLElement)) {
      setMobileMenuButtonStyle(null);
      return undefined;
    }

    let frameId = 0;

    const updatePosition = () => {
      frameId = 0;

      const contactRect = contactElement.getBoundingClientRect();
      const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
      const mobileScale = viewportWidth / MOBILE_BASE_WIDTH;
      const menuButtonSize = MOBILE_MENU_BUTTON_BASE_SIZE * mobileScale;
      const equalGap = (viewportWidth - contactRect.right - menuButtonSize) / 2;
      const nextStyle = {
        top: Math.max(0, contactRect.top + ((contactRect.height - menuButtonSize) / 2)),
        right: Math.max(0, equalGap),
        size: menuButtonSize,
        scale: mobileScale,
      };

      setMobileMenuButtonStyle((currentStyle) => {
        if (
          currentStyle
          && Math.abs(currentStyle.top - nextStyle.top) < 0.5
          && Math.abs(currentStyle.right - nextStyle.right) < 0.5
          && Math.abs(currentStyle.size - nextStyle.size) < 0.5
        ) {
          return currentStyle;
        }

        return nextStyle;
      });
    };

    const requestPositionUpdate = () => {
      if (frameId !== 0) {
        return;
      }

      frameId = window.requestAnimationFrame(updatePosition);
    };

    const scrollContainer = headerElement?.closest?.(".figma-page");
    const resizeObserver = typeof ResizeObserver !== "undefined"
      ? new ResizeObserver(requestPositionUpdate)
      : null;

    requestPositionUpdate();
    window.addEventListener("resize", requestPositionUpdate, { passive: true });
    window.addEventListener("scroll", requestPositionUpdate, { passive: true });
    if (scrollContainer instanceof HTMLElement) {
      scrollContainer.addEventListener("scroll", requestPositionUpdate, { passive: true });
    }
    resizeObserver?.observe(contactElement);

    return () => {
      if (frameId !== 0) {
        window.cancelAnimationFrame(frameId);
      }
      window.removeEventListener("resize", requestPositionUpdate);
      window.removeEventListener("scroll", requestPositionUpdate);
      if (scrollContainer instanceof HTMLElement) {
        scrollContainer.removeEventListener("scroll", requestPositionUpdate);
      }
      resizeObserver?.disconnect();
    };
  }, [showMobileMenuButton, menuOpen]);

  useEffect(() => {
    if (typeof window === "undefined") {
      return undefined;
    }

    const updateVisibility = () => {
      setShowMobileMenuButton(shouldShowMobileMenuButton(headerRef.current));
    };

    updateVisibility();

    const mediaQuery = typeof window.matchMedia === "function" ? window.matchMedia(MOBILE_MENU_QUERY) : null;
    const rootElement = headerRef.current?.closest?.(".figma-root");
    const pageElement = headerRef.current?.closest?.(".figma-page");
    const observer = typeof MutationObserver !== "undefined"
      ? new MutationObserver(updateVisibility)
      : null;

    window.addEventListener("resize", updateVisibility, { passive: true });
    if (typeof mediaQuery?.addEventListener === "function") {
      mediaQuery.addEventListener("change", updateVisibility);
    } else {
      mediaQuery?.addListener?.(updateVisibility);
    }
    if (rootElement) {
      observer?.observe(rootElement, { attributes: true, attributeFilter: ["data-figma-mode", "class"] });
    }
    if (pageElement) {
      observer?.observe(pageElement, { attributes: true, attributeFilter: ["class"] });
    }

    return () => {
      window.removeEventListener("resize", updateVisibility);
      if (typeof mediaQuery?.removeEventListener === "function") {
        mediaQuery.removeEventListener("change", updateVisibility);
      } else {
        mediaQuery?.removeListener?.(updateVisibility);
      }
      observer?.disconnect();
    };
  }, []);

  const handleContactClick = useCallback(() => {
    scrollToPageBottom();
  }, []);

  const handleMenuOpen = useCallback(() => {
    restoreMenuFocusRef.current = true;
    setMenuOpen(true);
  }, []);

  const handleMenuClose = useCallback(() => {
    setMenuOpen(false);
  }, []);

  const prefetchHome = useCallback(() => {
    void preloadPageScene("services");
  }, []);

  const prefetchEquipment = useCallback(() => {
    void preloadPageScene("equipment");
  }, []);

  const prefetchAbout = useCallback(() => {
    void preloadPageScene("about");
  }, []);

  const prefetchBrand = useCallback(() => {
    void preloadPageScene("");
  }, []);

  useEffect(() => {
    if (menuOpen || !restoreMenuFocusRef.current) {
      return undefined;
    }

    restoreMenuFocusRef.current = false;
    const frameId = window.requestAnimationFrame(() => {
      mobileMenuButtonRef.current?.focus();
    });

    return () => window.cancelAnimationFrame(frameId);
  }, [menuOpen]);

  const mobileMenuButton = showMobileMenuButton && !menuOpen && typeof document !== "undefined"
    ? createPortal(
      <button
        ref={mobileMenuButtonRef}
        type="button"
        className="sh-menu sh-menu--floating"
        style={mobileMenuButtonStyle ? {
          top: `${mobileMenuButtonStyle.top}px`,
          right: `${mobileMenuButtonStyle.right}px`,
          width: `${mobileMenuButtonStyle.size}px`,
          height: `${mobileMenuButtonStyle.size}px`,
        } : undefined}
        onClick={handleMenuOpen}
        aria-expanded={menuOpen}
        aria-label="Открыть меню"
      >
        <span className="sh-menu-line" />
        <span className="sh-menu-line" />
        <span className="sh-menu-line" />
      </button>,
      document.body,
    )
    : null;

  return (
    <>
      <div ref={headerRef} className={`figma-siteheader${scrolled ? " scrolled" : ""}`}>
        <img loading="eager" decoding="async" fetchpriority="high"
          className="sh-logo"
          src="/generated-assets/vectors/718_692.png"
          alt="logo"
          {...getButtonLikeProps(navigateToBrandPage, { label: "На главную" })}
          onMouseEnter={prefetchBrand}
          onFocus={prefetchBrand}
          style={{ cursor: "pointer" }}
        />
        <div className="sh-nav">
          <button type="button" className="sh-nav-btn" onClick={() => navigateToPage("services")} onMouseEnter={prefetchHome} onFocus={prefetchHome}>{"\u0423\u0441\u043b\u0443\u0433\u0438"}</button>
          <button type="button" className="sh-nav-btn" onClick={() => navigateToPage("equipment")} onMouseEnter={prefetchEquipment} onFocus={prefetchEquipment}>{"\u041e\u0431\u043e\u0440\u0443\u0434\u043e\u0432\u0430\u043d\u0438\u0435"}</button>
          <button type="button" className="sh-nav-btn" onClick={() => navigateToPage("about")} onMouseEnter={prefetchAbout} onFocus={prefetchAbout}>{"\u041e \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438"}</button>
        </div>
        <div
          className="sh-contact"
          {...getButtonLikeProps(handleContactClick, { label: "Связаться" })}
          style={{ cursor: "pointer" }}
        >
          <span className="sh-contact-text">{"\u0421\u0432\u044f\u0437\u0430\u0442\u044c\u0441\u044f"}</span>
        </div>
      </div>
      {mobileMenuButton}
      <MobileDrawerMenu
        isOpen={menuOpen}
        onClose={handleMenuClose}
        closeButtonStyle={mobileMenuButtonStyle}
      />
    </>
  );
}
