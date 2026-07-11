import { preloadPageScene } from "./pagePreload";

export function getHashPage() {
  return window.location.hash.replace(/^#\/?/, "").split("?")[0];
}

// Page key aliases: "and"/"brand" → main page (no hash), "home"/"services" → services
const PAGE_ALIAS = {
  and: "",
  brand: "",
  aterra_and: "",
  home: "services",
};

export function navigateToPage(page) {
  const requestedPage = page || "";
  const nextPage = PAGE_ALIAS[requestedPage] ?? requestedPage;

  if (getHashPage() === nextPage) {
    const mobileContainer = document.querySelector(".figma-mobile-page, .figma-and-mobile-page");
    if (mobileContainer instanceof HTMLElement) {
      mobileContainer.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    return;
  }

  void preloadPageScene(nextPage);
  if (nextPage === "") {
    // Navigate to root — clear the hash
    const url = window.location.pathname + window.location.search;
    window.history.pushState(null, "", url);
    window.dispatchEvent(new HashChangeEvent("hashchange"));
  } else {
    window.location.hash = nextPage;
  }
}
