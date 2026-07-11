import React, { useEffect, useState } from "react";
import ReactDOM from "react-dom/client";
import { CmsContentProvider } from "./cms/CmsContentContext";
import CmsPanel from "./components/cms/CmsPanel";
import CmsLogin from "./components/cms/CmsLogin";
import { apiCheckSession, apiLogout, CMS_UNAUTHORIZED_EVENT, getStoredToken } from "./cms/cmsApi";
import "./fonts.css";
import "./cms/cms-global.css";

function CmsApp() {
  const [authState, setAuthState] = useState(() => (getStoredToken() ? "checking" : "anonymous"));

  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const previousHtmlOverflowY = html.style.overflowY;
    const previousBodyOverflowY = body.style.overflowY;
    const previousBodyHeight = body.style.height;

    html.style.overflowY = "auto";
    body.style.overflowY = "auto";
    body.style.height = "auto";

    return () => {
      html.style.overflowY = previousHtmlOverflowY;
      body.style.overflowY = previousBodyOverflowY;
      body.style.height = previousBodyHeight;
    };
  }, []);

  useEffect(() => {
    const handleUnauthorizedEvent = () => setAuthState("anonymous");
    window.addEventListener(CMS_UNAUTHORIZED_EVENT, handleUnauthorizedEvent);
    return () => window.removeEventListener(CMS_UNAUTHORIZED_EVENT, handleUnauthorizedEvent);
  }, []);

  useEffect(() => {
    if (authState !== "checking") return undefined;
    let active = true;
    apiCheckSession()
      .then((valid) => {
        if (active) setAuthState(valid ? "authenticated" : "anonymous");
      })
      .catch(() => {
        if (active) setAuthState("anonymous");
      });
    return () => { active = false; };
  }, [authState]);

  const handleLogin = () => setAuthState("authenticated");
  const handleLogout = async () => {
    await apiLogout();
    setAuthState("anonymous");
  };
  const handleUnauthorized = async () => {
    await apiLogout();
    setAuthState("anonymous");
  };

  if (authState === "checking") {
    return <main className="cms-page cms-login-page"><div className="cms-loading">Проверка сессии...</div></main>;
  }

  if (authState !== "authenticated") {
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
