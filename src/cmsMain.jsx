import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { CmsContentProvider } from "./cms/CmsContentContext";
import CmsPanel from "./components/cms/CmsPanel";
import CmsLogin from "./components/cms/CmsLogin";
import { getStoredToken, apiLogout } from "./cms/cmsApi";
import "./fonts.css";
import "./cms/cms-global.css";

function CmsApp() {
  const [authed, setAuthed] = useState(() => Boolean(getStoredToken()));

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflowY = html.style.overflowY;
    const previousBodyOverflowY = body.style.overflowY;
    const previousBodyHeight = body.style.height;

    html.style.overflowY = "auto";
    body.style.overflowY = "auto";
    body.style.height = "auto";

    const isScrollableElement = (element) => {
      const style = window.getComputedStyle(element);
      return /(auto|scroll|overlay)/.test(style.overflowY) && element.scrollHeight > element.clientHeight;
    };

    const handleWheel = (event) => {
      if (event.defaultPrevented || event.deltaY === 0) {
        return;
      }

      let current = event.target instanceof Element ? event.target : null;
      while (current && current !== body && current !== html) {
        if (isScrollableElement(current)) {
          return;
        }
        current = current.parentElement;
      }

      const scrollTarget = document.scrollingElement || html;
      const maxScrollTop = scrollTarget.scrollHeight - scrollTarget.clientHeight;
      if (maxScrollTop <= 0) {
        return;
      }

      event.preventDefault();
      scrollTarget.scrollTop = Math.max(0, Math.min(maxScrollTop, scrollTarget.scrollTop + event.deltaY));
    };

    window.addEventListener("wheel", handleWheel, { capture: true, passive: false });

    return () => {
      window.removeEventListener("wheel", handleWheel, true);
      html.style.overflowY = previousHtmlOverflowY;
      body.style.overflowY = previousBodyOverflowY;
      body.style.height = previousBodyHeight;
    };
  }, []);

  const handleLogin = () => setAuthed(true);
  const handleLogout = async () => {
    await apiLogout();
    setAuthed(false);
  };
  const handleUnauthorized = async () => {
    await apiLogout();
    setAuthed(false);
  };

  if (!authed) {
    return <CmsLogin onLogin={handleLogin} />;
  }

  return (
    <CmsContentProvider editable onUnauthorized={handleUnauthorized}>
      <CmsPanel onLogout={handleLogout} />
    </CmsContentProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <CmsApp />
  </React.StrictMode>
);
