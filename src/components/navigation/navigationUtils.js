import { navigateToPage } from "../../pageRouting";

export function navigateToBrandPage() {
  navigateToPage("");
}

export function navigateToAboutPage() {
  navigateToPage("about");
}

export function navigateToHomePage() {
  navigateToPage("services");
}

export function navigateToService(serviceIndex) {
  if (serviceIndex > 0) {
    sessionStorage.setItem("aterra-scroll-to-service", String(serviceIndex));
  }
  navigateToPage("services");
}

export function navigateToEquipmentPage() {
  navigateToPage("equipment");
}

// Returns the actual scroll container for mobile pages, otherwise null (use window)
function getScrollContainer() {
  const mobileContainer = document.querySelector(".figma-mobile-page, .figma-and-mobile-page");
  if (!mobileContainer) {
    return null;
  }

  const overflowY = window.getComputedStyle(mobileContainer).overflowY;
  const canScroll = ["auto", "scroll", "overlay"].includes(overflowY);
  if (canScroll && mobileContainer.scrollHeight > mobileContainer.clientHeight) {
    return mobileContainer;
  }

  return null;
}

export function scrollToPageBottom() {
  const container = getScrollContainer();
  if (container) {
    container.scrollTo({ top: container.scrollHeight, left: 0, behavior: "smooth" });
  } else {
    const scrollHeight = Math.max(
      document.body?.scrollHeight || 0,
      document.documentElement?.scrollHeight || 0,
    );
    window.scrollTo({ top: scrollHeight, left: 0, behavior: "smooth" });
  }
}

export function scrollToPageTop() {
  const container = getScrollContainer();
  if (container) {
    container.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, left: 0, behavior: "smooth" });
  }
}
