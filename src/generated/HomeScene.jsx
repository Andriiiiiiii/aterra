import { useEffect, useRef } from "react";
import { useHomeServicesBindings } from "../cms/useHomeServicesBindings";
import { useCmsContent } from "../cms/CmsContentContext";
import { formatContactsText } from "../cms/cmsAdapters";
import { getButtonLikeProps, scrollToPageTop } from "../components/navigation/navigationUtils";
import ServiceCard from "../components/services/ServiceCard.jsx";
import useFigmaScale from "../hooks/useFigmaScale";
import useHomeServiceIllustrations from "../hooks/useHomeServiceIllustrations";
import useServiceResultScrollReveal from "../hooks/useServiceResultScrollReveal";
import YandexLocationMap from "../components/maps/YandexLocationMap";
import ContactBackdrop from "../components/contacts/ContactBackdrop";
import HomeServiceSection from "./HomeServiceSection";
import "./homescene.css";
import SiteHeader from "./SiteHeader";

const DESKTOP_SERVICE_TITLE_SELECTOR = ".node-services--_-_-_-296-912";
const DESKTOP_SERVICE_DESCRIPTION_SELECTOR =
  ".node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-296-913";
const DESKTOP_SERVICE_TITLE_DESCRIPTION_GAP = 20;
const DESKTOP_SERVICES_FOOTER_GAP = 20;

function getServiceImageSrc(image) {
  return image?.src || image?.desktopSrc || image?.mobileSrc || "";
}

export default function HomeScene() {
  const rootRef = useRef(null);
  const { contacts, services } = useCmsContent();
  const contactsText = formatContactsText(contacts);
  const extraServices = services.slice(3);
  const extraSectionCount = extraServices.length;
  const serviceRevealKey = services.map((service) => service.id).join("|");

  useHomeServicesBindings(rootRef, "desktop");
  useFigmaScale(rootRef);
  useHomeServiceIllustrations(rootRef, "desktop");
  useServiceResultScrollReveal(rootRef, "desktop", serviceRevealKey);

  useEffect(() => {
    const previousBodyOverflowY = document.body.style.overflowY;
    const previousDocumentOverflowY = document.documentElement.style.overflowY;

    document.body.style.overflowY = "auto";
    document.documentElement.style.overflowY = "auto";

    return () => {
      document.body.style.overflowY = previousBodyOverflowY;
      document.documentElement.style.overflowY = previousDocumentOverflowY;
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    let frameId = 0;

    const updateDescriptionOffsets = () => {
      frameId = 0;
      const scale =
        parseFloat(getComputedStyle(root).getPropertyValue("--figma-scale")) || 1;

      root.querySelectorAll(DESKTOP_SERVICE_TITLE_SELECTOR).forEach((titleElement) => {
        const container = titleElement.closest(".service-extra-wrapper") || root;
        const descriptionElement =
          container === root
            ? Array.from(root.children).find((child) =>
              child.matches?.(DESKTOP_SERVICE_DESCRIPTION_SELECTOR)
            )
            : container.querySelector(DESKTOP_SERVICE_DESCRIPTION_SELECTOR);

        if (!descriptionElement) {
          return;
        }

        const titleTop = titleElement.offsetTop / scale;
        const titleHeight = titleElement.getBoundingClientRect().height / scale;
        const descriptionTop =
          titleTop + titleHeight + DESKTOP_SERVICE_TITLE_DESCRIPTION_GAP;

        descriptionElement.style.top = `calc(${descriptionTop.toFixed(3)} * var(--figma-scale))`;
      });
    };

    const scheduleUpdate = () => {
      if (frameId) {
        return;
      }
      frameId = window.requestAnimationFrame(updateDescriptionOffsets);
    };

    scheduleUpdate();

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    root.querySelectorAll(DESKTOP_SERVICE_TITLE_SELECTOR).forEach((titleElement) => {
      resizeObserver.observe(titleElement);
    });
    window.addEventListener("resize", scheduleUpdate);

    return () => {
      if (frameId) {
        window.cancelAnimationFrame(frameId);
      }
      resizeObserver.disconnect();
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, [services]);

  useEffect(() => {
    const raw = sessionStorage.getItem("aterra-scroll-to-service");
    if (!raw) return;
    sessionStorage.removeItem("aterra-scroll-to-service");
    const idx = parseInt(raw, 10);
    if (!idx) return;
    // figma-unit top positions for each service section
    const SERVICE_TOPS = [0, 1437, 2908];
    const figmaTop = SERVICE_TOPS[idx] ?? 0;
    if (!figmaTop) return;
    // Read --figma-scale from root element after layout
    const applyScroll = () => {
      const root = rootRef.current;
      const scale = root
        ? parseFloat(getComputedStyle(root).getPropertyValue("--figma-scale")) || 1
        : 1;
      window.scrollTo({ top: figmaTop * scale, behavior: "smooth" });
    };
    // Delay to let layout settle
    const id = setTimeout(applyScroll, 80);
    return () => clearTimeout(id);
  }, []);

  return (
    <main className="figma-page">
      <div ref={rootRef} data-figma-mode="desktop" className="figma-root figma-node figma-home-root scene-root-296-782" title={"services (296:782)"} style={{ '--extra-sections-height': extraSectionCount * 1471 + DESKTOP_SERVICES_FOOTER_GAP }}>
        <SiteHeader />
        <div className="figma-node node-services-photo_2026-04-10_12-04-50_1-296-911" title={"photo_2026-04-10_12-04-50 1 (296:911)"} />
        <div className="figma-node node-services-rectangle_111-296-897" title={"Rectangle 111 (296:897)"} />
        <div className="figma-node node-services-vector_5-296-898" title={"Vector 5 (296:898)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-vector_5-296-898-vec-d" src="/generated-assets/vectors/296_898.png" alt={"Vector 5"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-vector_5-296-898-vec-m" src="/generated-assets/vectors/677_2254.png" alt={"Vector 5"} />
        </div>
        <div className="figma-node figma-hero-divider figma-hero-divider-home" aria-hidden="true" />
        <p className="figma-node node-services--_-296-896" title={"ключевые услуги (296:896)"}>{"ключевые услуги"}</p>
        <p className="figma-node node-services--_-_-_-_-_-_-_-_-296-907" title={"Решения для бурения, капитального ремонта и повышения эффективности скважин (296:907)"}>{"Решения для бурения, капитального ремонта и повышения эффективности скважин"}</p>
        <div className="figma-node figma-hero-divider figma-hero-divider-home-2" aria-hidden="true" />
        <div className="figma-node figma-hero-divider figma-hero-divider-home-3" aria-hidden="true" />
        <HomeServiceSection variant="desktop" section={1} service={services[0]} />
        {services[1] ? (
          <div
            className="service-extra-wrapper"
            style={{ transform: `translateY(calc(1437 * var(--figma-scale)))` }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'visible' }}>
              <div className="figma-node node-services-vector_5-296-898">
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-vector_5-296-898-vec-d" src="/generated-assets/vectors/296_898.png" alt="Vector 5" />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-vector_5-296-898-vec-m" src="/generated-assets/vectors/677_2254.png" alt="Vector 5" />
              </div>
            </div>
            <ServiceCard
              variant="desktop"
              title={services[1].title}
              description={services[1].description}
              goalText={services[1].goal}
              approachItems={services[1].approach}
              resultItems={services[1].results}
              resultImageSrc={services[1].resultImageSrc}
              toolsDescription={services[1].toolsDescription}
              buttonLabel={services[1].toolsButtonLabel}
              buttonLink={services[1].toolsLink}
              images={services[1].equipmentImages.map(getServiceImageSrc)}
              displayMode={services[1].equipmentDisplayMode}
            />
          </div>
        ) : null}
        {services[2] ? (
          <div
            className="service-extra-wrapper"
            style={{ transform: `translateY(calc(2908 * var(--figma-scale)))` }}
          >
            <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', overflow: 'visible' }}>
              <div className="figma-node node-services-vector_5-296-898">
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-vector_5-296-898-vec-d" src="/generated-assets/vectors/296_898.png" alt="Vector 5" />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-vector_5-296-898-vec-m" src="/generated-assets/vectors/677_2254.png" alt="Vector 5" />
              </div>
            </div>
            <ServiceCard
              variant="desktop"
              title={services[2].title}
              description={services[2].description}
              goalText={services[2].goal}
              approachItems={services[2].approach}
              resultItems={services[2].results}
              resultImageSrc={services[2].resultImageSrc}
              toolsDescription={services[2].toolsDescription}
              buttonLabel={services[2].toolsButtonLabel}
              buttonLink={services[2].toolsLink}
              images={services[2].equipmentImages.map(getServiceImageSrc)}
              displayMode={services[2].equipmentDisplayMode}
            />
          </div>
        ) : null}
        {extraServices.map((service, extraIndex) => (
          <div
            key={service.id}
            className="service-extra-wrapper"
            style={{ transform: `translateY(calc(${2899 + 1471 * (extraIndex + 1)} * var(--figma-scale)))` }}
          >
            <ServiceCard
              variant="desktop"
              title={service.title}
              description={service.description}
              goalText={service.goal}
              approachItems={service.approach}
              resultItems={service.results}
              resultImageSrc={service.resultImageSrc}
              toolsDescription={service.toolsDescription}
              buttonLabel={service.toolsButtonLabel}
              buttonLink={service.toolsLink}
              images={service.equipmentImages.map(getServiceImageSrc)}
              displayMode={service.equipmentDisplayMode}
            />
          </div>
        ))}
        <div
          className="services-footer-wrapper"
          style={{ transform: `translateY(calc(${extraSectionCount * 1471 + DESKTOP_SERVICES_FOOTER_GAP} * var(--figma-scale)))` }}
        >
        <ContactBackdrop className="node-services-image_41-669-465" title="image 41 (669:465)" />
        <div className="services-contact-transition" aria-hidden="true" />
        <img loading="lazy" decoding="async" className="figma-node node-services-vector_8-681-2321" title={"Vector 8 (681:2321)"} src="/generated-assets/vectors/681_2321.png" alt={"Vector 8"} />
        <p className="figma-node node-services-296-1080" title={"Контакты (296:1080)"}>{"Контакты"}</p>
        <p className="figma-node node-services--79999999999_email-mail-ru_-tg12345_-_---_-_12-296-1081" title={contactsText}>{contactsText}</p>
        <YandexLocationMap className="figma-node node-services-rectangle_127-296-1082" title={"Rectangle 127 (296:1082)"} />
        <div className="figma-node node-services-rectangle_126-296-1083" title={"Rectangle 126 (296:1083)"} />
        <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-674-2229" title={"Разрядка скважин после ГРП Работы с применением верхнего силового привода Инженерное сопровождение спуска обсадных колонн (674:2229)"}>{"Разрядка скважин после ГРП\n\nРаботы с применением верхнего силового привода\n\nИнженерное сопровождение спуска обсадных колонн"}</p>
        <div
          className="figma-node node-services-frame_40-296-1087"
          title={"Frame 40 (296:1087)"}
          {...getButtonLikeProps(scrollToPageTop, { label: "Наверх" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-services-frame_40-296-1088" title={"Наверх (296:1088)"}>{"Наверх"}</p>
        </div>
        <div className="figma-node node-services-menu-677-2270" title={"Menu (677:2270)"}>
          <img loading="lazy" decoding="async" className="figma-node node-services-menu-vector_7-677-2271" title={"Vector 7 (677:2271)"} src="/generated-assets/vectors/677_2271.png" alt={"Vector 7"} />
          <img loading="lazy" decoding="async" className="figma-node node-services-menu-vector_8-677-2272" title={"Vector 8 (677:2272)"} src="/generated-assets/vectors/677_2272.png" alt={"Vector 8"} />
          <img loading="lazy" decoding="async" className="figma-node node-services-menu-vector_9-677-2273" title={"Vector 9 (677:2273)"} src="/generated-assets/vectors/677_2273.png" alt={"Vector 9"} />
        </div>
        <div className="figma-node node-services-rectangle_186-681-2332" title={"Rectangle 186 (681:2332)"} />
        <div className="figma-node node-services-rectangle_183-677-2285" title={"Rectangle 183 (677:2285)"} />
        <div className="figma-node node-services-rectangle_187-681-2335" title={"Rectangle 187 (681:2335)"} />
        <div className="figma-node node-services-rectangle_184-677-2288" title={"Rectangle 184 (677:2288)"} />
        <div className="figma-node node-services-rectangle_188-681-2336" title={"Rectangle 188 (681:2336)"} />
        <div className="figma-node node-services-rectangle_185-677-2291" title={"Rectangle 185 (677:2291)"} />
        <div className="figma-node node-services-rectangle_189-681-2337" title={"Rectangle 189 (681:2337)"} />
        <div className="figma-node node-services-rectangle_190-681-2363" title={"Rectangle 190 (681:2363)"} />
        <div className="figma-node node-services-rectangle_191-681-2366" title={"Rectangle 191 (681:2366)"} />
        <div className="figma-node node-services-rectangle_192-681-2367" title={"Rectangle 192 (681:2367)"} />
        <div className="figma-node node-services-rectangle_193-681-2368" title={"Rectangle 193 (681:2368)"} />
        <div className="figma-node node-services-group_41-718-882" title={"Group 41 (718:882)"}>
          <div className="figma-node node-services-group_41-vector_11-718-883" title={"Vector 11 (718:883)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-group_41-vector_11-718-883-vec-d" src="/generated-assets/vectors/718_883.png" alt={"Vector 11"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-group_41-vector_11-718-883-vec-m" src="/generated-assets/vectors/718_1017.png" alt={"Vector 11"} />
          </div>
          <div className="figma-node node-services-group_41-718-884" title={"АТЕРРА (718:884)"}>
            <div className="figma-node node-group_41----_-_-718-885" title={"Сила русской земли (718:885)"}>
              <div className="figma-node node-_-_--vector-718-886" title={"Vector (718:886)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-886-vec-d" src="/generated-assets/vectors/718_886.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-886-vec-m" src="/generated-assets/vectors/718_1020.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-887" title={"Vector (718:887)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-887-vec-d" src="/generated-assets/vectors/718_887.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-887-vec-m" src="/generated-assets/vectors/718_1021.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-888" title={"Vector (718:888)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-888-vec-d" src="/generated-assets/vectors/718_888.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-888-vec-m" src="/generated-assets/vectors/718_1022.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-889" title={"Vector (718:889)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-889-vec-d" src="/generated-assets/vectors/718_889.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-889-vec-m" src="/generated-assets/vectors/718_1023.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-890" title={"Vector (718:890)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-890-vec-d" src="/generated-assets/vectors/718_890.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-890-vec-m" src="/generated-assets/vectors/718_1024.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-891" title={"Vector (718:891)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-891-vec-d" src="/generated-assets/vectors/718_891.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-891-vec-m" src="/generated-assets/vectors/718_1025.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-892" title={"Vector (718:892)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-892-vec-d" src="/generated-assets/vectors/718_892.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-892-vec-m" src="/generated-assets/vectors/718_1026.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-893" title={"Vector (718:893)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-893-vec-d" src="/generated-assets/vectors/718_893.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-893-vec-m" src="/generated-assets/vectors/718_1027.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-894" title={"Vector (718:894)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-894-vec-d" src="/generated-assets/vectors/718_894.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-894-vec-m" src="/generated-assets/vectors/718_1028.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-895" title={"Vector (718:895)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-895-vec-d" src="/generated-assets/vectors/718_895.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-895-vec-m" src="/generated-assets/vectors/718_1029.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-896" title={"Vector (718:896)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-896-vec-d" src="/generated-assets/vectors/718_896.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-896-vec-m" src="/generated-assets/vectors/718_1030.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-897" title={"Vector (718:897)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-897-vec-d" src="/generated-assets/vectors/718_897.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-897-vec-m" src="/generated-assets/vectors/718_1031.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-898" title={"Vector (718:898)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-898-vec-d" src="/generated-assets/vectors/718_898.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-898-vec-m" src="/generated-assets/vectors/718_1032.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-899" title={"Vector (718:899)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-899-vec-d" src="/generated-assets/vectors/718_899.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-899-vec-m" src="/generated-assets/vectors/718_1033.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-900" title={"Vector (718:900)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-900-vec-d" src="/generated-assets/vectors/718_900.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-900-vec-m" src="/generated-assets/vectors/718_1034.png" alt={"Vector"} />
              </div>
              <div className="figma-node node-_-_--vector-718-901" title={"Vector (718:901)"}>
                <img loading="lazy" decoding="async" className="figma-vec-desktop node-_-_--vector-718-901-vec-d" src="/generated-assets/vectors/718_901.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-vec-mobile node-_-_--vector-718-901-vec-m" src="/generated-assets/vectors/718_1035.png" alt={"Vector"} />
              </div>
            </div>
            <div className="figma-node node-group_41---vector-718-902" title={"Vector (718:902)"}>
              <img loading="lazy" decoding="async" className="figma-vec-desktop node-group_41---vector-718-902-vec-d" src="/generated-assets/vectors/718_902.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-vec-mobile node-group_41---vector-718-902-vec-m" src="/generated-assets/vectors/718_1036.png" alt={"Vector"} />
            </div>
            <div className="figma-node node-group_41---vector-718-903" title={"Vector (718:903)"}>
              <img loading="lazy" decoding="async" className="figma-vec-desktop node-group_41---vector-718-903-vec-d" src="/generated-assets/vectors/718_903.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-vec-mobile node-group_41---vector-718-903-vec-m" src="/generated-assets/vectors/718_1037.png" alt={"Vector"} />
            </div>
            <div className="figma-node node-group_41---vector-718-904" title={"Vector (718:904)"}>
              <img loading="lazy" decoding="async" className="figma-vec-desktop node-group_41---vector-718-904-vec-d" src="/generated-assets/vectors/718_904.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-vec-mobile node-group_41---vector-718-904-vec-m" src="/generated-assets/vectors/718_1038.png" alt={"Vector"} />
            </div>
            <div className="figma-node node-group_41---vector-718-905" title={"Vector (718:905)"}>
              <img loading="lazy" decoding="async" className="figma-vec-desktop node-group_41---vector-718-905-vec-d" src="/generated-assets/vectors/718_905.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-vec-mobile node-group_41---vector-718-905-vec-m" src="/generated-assets/vectors/718_1039.png" alt={"Vector"} />
            </div>
            <div className="figma-node node-group_41---vector-718-906" title={"Vector (718:906)"}>
              <img loading="lazy" decoding="async" className="figma-vec-desktop node-group_41---vector-718-906-vec-d" src="/generated-assets/vectors/718_906.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-vec-mobile node-group_41---vector-718-906-vec-m" src="/generated-assets/vectors/718_1040.png" alt={"Vector"} />
            </div>
            <div className="figma-node node-group_41---vector-718-907" title={"Vector (718:907)"}>
              <img loading="lazy" decoding="async" className="figma-vec-desktop node-group_41---vector-718-907-vec-d" src="/generated-assets/vectors/718_907.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-vec-mobile node-group_41---vector-718-907-vec-m" src="/generated-assets/vectors/718_1041.png" alt={"Vector"} />
            </div>
          </div>
        </div>
        </div>
      </div>
    </main>
  );
}
