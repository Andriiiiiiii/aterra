import "./contacts-slide.css";
import { useCmsContent } from "../../cms/CmsContentContext";
import { formatContactsText } from "../../cms/cmsAdapters";
import YandexLocationMap from "../maps/YandexLocationMap";
import ContactBackdrop from "./ContactBackdrop";

const DEFAULT_VARIANT = "and";
const DEFAULT_FOOTER_TEXT =
  "О нас\n\nУслуги\n\nОборудование \n\nПерспективные проекты\n\nПочему выбирают нас\n\nВакансии";

function scrollToTop() {
  const mobileContainer = document.querySelector(".figma-mobile-page, .figma-and-mobile-page");
  const overflowY = mobileContainer ? window.getComputedStyle(mobileContainer).overflowY : "";
  const canScroll = ["auto", "scroll", "overlay"].includes(overflowY);

  if (canScroll && mobileContainer.scrollHeight > mobileContainer.clientHeight) {
    mobileContainer.scrollTo({ top: 0, behavior: "smooth" });
  } else {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

export default function ContactsSlide({ variant = DEFAULT_VARIANT, footerText = DEFAULT_FOOTER_TEXT }) {
  const { contacts } = useCmsContent();
  const detailsText = formatContactsText(contacts);

  return (
    <div className={`contacts-slide contacts-slide--${variant}`}>
      <ContactBackdrop className="contacts-slide__bg" title="image 41" />
      <p className="contacts-slide__title">Контакты</p>
      <p className="contacts-slide__details">{detailsText}</p>
      <YandexLocationMap className="contacts-slide__map" title="Контакты" />
      <div className="contacts-slide__footer-bg" />
      <button type="button" className="contacts-slide__up-btn" onClick={scrollToTop}>
        <span className="contacts-slide__up-btn-label">Наверх</span>
      </button>
      <img loading="lazy" decoding="async"
        className="contacts-slide__logo"
        src="/generated-assets/vectors/1_1034.png"
        alt="ATERRA"
      />
      <p className="contacts-slide__nav">{footerText}</p>
    </div>
  );
}
