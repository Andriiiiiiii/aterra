import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { preloadPageScene } from "../../pagePreload";
import { navigateToPage } from "../../pageRouting";
import "./mobile-drawer-menu.css";

const MENU_ITEMS = [
  { page: "services", label: "\u0423\u0441\u043b\u0443\u0433\u0438" },
  { page: "equipment", label: "\u041e\u0431\u043e\u0440\u0443\u0434\u043e\u0432\u0430\u043d\u0438\u0435" },
  { page: "about", label: "\u041e \u043a\u043e\u043c\u043f\u0430\u043d\u0438\u0438" },
];

const PANEL_WIDTH = 192.896484375;
const MOBILE_BASE_WIDTH = 375;
const MENU_BUTTON_BASE_SIZE = 44;
const FIGMA_MENU_SIZE = 24;
const FIGMA_MENU_LEFT = 149.78515625;
const FIGMA_MENU_TOP = 17.992919921875;
const FIGMA_MENU_CENTER_Y = FIGMA_MENU_TOP + (FIGMA_MENU_SIZE / 2);
const FIGMA_MENU_CENTER_RIGHT = PANEL_WIDTH - FIGMA_MENU_LEFT - (FIGMA_MENU_SIZE / 2);

export default function MobileDrawerMenu({ isOpen, onClose, closeButtonStyle = null }) {
  const closeButtonRef = useRef(null);
  const panelRef = useRef(null);

  useEffect(() => {
    if (!isOpen) {
      return undefined;
    }

    const previousBodyOverflow = document.body.style.overflow;
    const previousBodyTouchAction = document.body.style.touchAction;
    const previousHtmlOverflow = document.documentElement.style.overflow;

    const focusableElements = () => [
      closeButtonRef.current,
      ...Array.from(panelRef.current?.querySelectorAll("button, [href], [tabindex]:not([tabindex='-1'])") || []),
    ].filter((element) => element instanceof HTMLElement && !element.hasAttribute("disabled"));

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onClose();
        return;
      }

      if (event.key !== "Tab") {
        return;
      }

      const elements = focusableElements();
      if (elements.length === 0) {
        event.preventDefault();
        return;
      }

      const first = elements[0];
      const last = elements[elements.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const handleHashChange = () => {
      onClose();
    };

    document.body.style.overflow = "hidden";
    document.body.style.touchAction = "none";
    document.documentElement.style.overflow = "hidden";

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("hashchange", handleHashChange);
    const focusFrameId = window.requestAnimationFrame(() => {
      focusableElements()[0]?.focus();
    });

    return () => {
      window.cancelAnimationFrame(focusFrameId);
      document.body.style.overflow = previousBodyOverflow;
      document.body.style.touchAction = previousBodyTouchAction;
      document.documentElement.style.overflow = previousHtmlOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("hashchange", handleHashChange);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") {
    return null;
  }

  const handleNavigate = (page) => {
    onClose();
    void preloadPageScene(page);
    navigateToPage(page);
  };

  const drawerScale = closeButtonStyle?.scale
    ?? ((window.innerWidth || document.documentElement.clientWidth) / MOBILE_BASE_WIDTH);
  const closeButtonSize = closeButtonStyle?.size ?? (MENU_BUTTON_BASE_SIZE * drawerScale);
  const panelStyle = closeButtonStyle ? {
    top: `${closeButtonStyle.top + (closeButtonSize / 2) - (FIGMA_MENU_CENTER_Y * drawerScale)}px`,
    right: `${closeButtonStyle.right + (closeButtonSize / 2) - (FIGMA_MENU_CENTER_RIGHT * drawerScale)}px`,
  } : undefined;

  return createPortal(
    (
      <div className="mobile-menu-drawer__overlay" onClick={onClose} role="presentation">
        <button
          ref={closeButtonRef}
          type="button"
          className="mobile-menu-drawer__close"
          style={closeButtonStyle ? {
            top: `${closeButtonStyle.top}px`,
            right: `${closeButtonStyle.right}px`,
            width: `${closeButtonSize}px`,
            height: `${closeButtonSize}px`,
          } : undefined}
          onClick={onClose}
          aria-label="Закрыть меню"
        >
          <span className="mobile-menu-drawer__close-line" />
          <span className="mobile-menu-drawer__close-line" />
        </button>
        <div
          ref={panelRef}
          className="mobile-menu-drawer__panel"
          style={panelStyle}
          onClick={(event) => event.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label="Меню"
        >
          <div className="mobile-menu-drawer__nav">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.page}
                type="button"
                className="mobile-menu-drawer__item"
                onClick={() => handleNavigate(item.page)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    ),
    document.body,
  );
}
