import { useCallback, useEffect, useRef, useState } from "react";
import MobileDrawerMenu from "../components/navigation/MobileDrawerMenu";
import { navigateToBrandPage, scrollToPageBottom } from "../components/navigation/navigationUtils";
import SiteHeader from "./SiteHeader";
import { getVisibleServices, getVisibleServicesListText } from "../cms/useHomeServicesBindings";
import { useCmsContent } from "../cms/CmsContentContext";
import ServiceCard from "../components/services/ServiceCard.jsx";
import {
  MOBILE_SERVICE_STACK_STEP,
  MOBILE_SERVICES_FOOTER_SHIFT,
} from "../components/services/mobileServiceLayout";
import useFigmaScale from "../hooks/useFigmaScale";
import useHomeServiceIllustrations from "../hooks/useHomeServiceIllustrations";
import useServiceResultScrollReveal from "../hooks/useServiceResultScrollReveal";
import ContactsSlide from "../components/contacts/ContactsSlide";
import "./homemobilev2scene.css";

function getServiceImageSrc(image) {
  return image?.src || image?.desktopSrc || image?.mobileSrc || "";
}

export default function HomeMobileV2Scene() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { services } = useCmsContent();
  const visibleServices = getVisibleServices(services);
  const extraServices = services.slice(3);
  const extraWrapperBaseZIndex = extraServices.length + 4;
  const footerText = getVisibleServicesListText(visibleServices);
  const footerOffset = MOBILE_SERVICES_FOOTER_SHIFT + extraServices.length * MOBILE_SERVICE_STACK_STEP;
  const serviceRevealKey = services.map((service) => service.id).join("|");

  const handleContactClick = useCallback(() => {
    scrollToPageBottom();
  }, []);

  const handleMenuOpen = useCallback(() => {
    setMenuOpen(true);
  }, []);

  const handleMenuClose = useCallback(() => {
    setMenuOpen(false);
  }, []);

  useFigmaScale(rootRef);
  useHomeServiceIllustrations(rootRef, "mobile");
  useServiceResultScrollReveal(rootRef, "mobile", serviceRevealKey);

  useEffect(() => {
    const resetHorizontalScroll = () => {
      document.scrollingElement.scrollLeft = 0;
      document.documentElement.scrollLeft = 0;
      document.body.scrollLeft = 0;
      rootRef.current?.parentElement?.scrollTo?.({ left: 0 });
    };

    resetHorizontalScroll();
    const timeoutId = window.setTimeout(resetHorizontalScroll, 80);
    window.addEventListener("resize", resetHorizontalScroll);
    window.visualViewport?.addEventListener("resize", resetHorizontalScroll);

    return () => {
      window.clearTimeout(timeoutId);
      window.removeEventListener("resize", resetHorizontalScroll);
      window.visualViewport?.removeEventListener("resize", resetHorizontalScroll);
    };
  }, []);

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
    const raw = sessionStorage.getItem("aterra-scroll-to-service");
    if (!raw) return;
    sessionStorage.removeItem("aterra-scroll-to-service");
    const idx = parseInt(raw, 10);
    if (!idx) return;
    const figmaTop = idx * MOBILE_SERVICE_STACK_STEP;
    const applyScroll = () => {
      const root = rootRef.current;
      const scale = root
        ? parseFloat(getComputedStyle(root).getPropertyValue("--figma-scale")) || 1
        : 1;
      const scrollContainer = root?.closest(".figma-services-page");
      if (scrollContainer) {
        scrollContainer.scrollTo({ top: figmaTop * scale, behavior: "smooth" });
      } else {
        window.scrollTo({ top: figmaTop * scale, behavior: "smooth" });
      }
    };
    const id = setTimeout(applyScroll, 80);
    return () => clearTimeout(id);
  }, []);

  return (
    <>
      <main className="figma-page figma-mobile-page figma-services-page">
        <div
          ref={rootRef}
          data-figma-mode="mobile"
          className="figma-root figma-node figma-services-root scene-root-2-12"
          title={"services (2:12)"}
          style={{ "--extra-sections-height": footerOffset }}
        >
          <SiteHeader />
          <div className="figma-node node-services-slide1-2-55" title={"slide1 (2:55)"}>
          <div className="figma-node node-services-slide1-photo_2026-04-10_12-04-50_1-2-56" title={"photo_2026-04-10_12-04-50 1 (2:56)"} />
          <div className="figma-node node-services-slide1-rectangle_111-2-57" title={"Rectangle 111 (2:57)"} />
          <p className="figma-node node-services-slide1--_-2-58" title={"ключевые услуги (2:58)"}>{"ключевые услуги"}</p>
          <p className="figma-node node-services-slide1--_-_-_-_-_-_-_-_-2-59" title={"Решения для бурения, капитального ремонта и повышения эффективности скважин (2:59)"}>{"Решения для бурения, капитального ремонта и повышения эффективности скважин"}</p>
          <div className="figma-node node-services-slide1-group_23-2-60" title={"Group 23 (2:60)"}>
            <p className="figma-node node-slide1-group_23-2-61" title={"Услуги (2:61)"}>{"Услуги"}</p>
            <p className="figma-node node-slide1-group_23-2-62" title={"Оборудование (2:62)"}>{"Оборудование"}</p>
            <p className="figma-node node-slide1-group_23--_-2-63" title={"О компании (2:63)"}>{"О компании"}</p>
          </div>
          <div
            className="figma-node node-services-slide1-frame_30-2-64"
            title={"Frame 30 (2:64)"}
            onClick={handleContactClick}
            style={{ cursor: "pointer" }}
          >
            <p className="figma-node node-slide1-frame_30-2-65" title={"Связаться (2:65)"}>{"Связаться"}</p>
          </div>
          <div
            className="figma-node node-services-slide1-menu-2-342"
            title={"Menu (2:342)"}
            onClick={handleMenuOpen}
            style={{ cursor: "pointer" }}
          >
            <div className="figma-node node-slide1-menu-vector_7-2-343" title={"Vector 7 (2:343)"} />
            <div className="figma-node node-slide1-menu-vector_8-2-344" title={"Vector 8 (2:344)"} />
            <div className="figma-node node-slide1-menu-vector_9-2-345" title={"Vector 9 (2:345)"} />
          </div>
          <div
            className="figma-node node-services-slide1-logo-2-66"
            title={"logo (2:66)"}
            onClick={navigateToBrandPage}
            style={{ cursor: "pointer" }}
          >
            <div className="figma-node node-slide1-logo-vector_11-2-67" title={"Vector 11 (2:67)"} />
            <div className="figma-node node-slide1-logo-2-68" title={"АТЕРРА (2:68)"}>
              <div className="figma-node node-logo----_-_-2-69" title={"Сила русской земли (2:69)"}>
                <div className="figma-node node-_-_--vector-2-70" title={"Vector (2:70)"} />
                <div className="figma-node node-_-_--vector-2-71" title={"Vector (2:71)"} />
                <div className="figma-node node-_-_--vector-2-72" title={"Vector (2:72)"} />
                <div className="figma-node node-_-_--vector-2-73" title={"Vector (2:73)"} />
                <div className="figma-node node-_-_--vector-2-74" title={"Vector (2:74)"} />
                <div className="figma-node node-_-_--vector-2-75" title={"Vector (2:75)"} />
                <div className="figma-node node-_-_--vector-2-76" title={"Vector (2:76)"} />
                <div className="figma-node node-_-_--vector-2-77" title={"Vector (2:77)"} />
                <div className="figma-node node-_-_--vector-2-78" title={"Vector (2:78)"} />
                <div className="figma-node node-_-_--vector-2-79" title={"Vector (2:79)"} />
                <div className="figma-node node-_-_--vector-2-80" title={"Vector (2:80)"} />
                <div className="figma-node node-_-_--vector-2-81" title={"Vector (2:81)"} />
                <div className="figma-node node-_-_--vector-2-82" title={"Vector (2:82)"} />
                <div className="figma-node node-_-_--vector-2-83" title={"Vector (2:83)"} />
                <div className="figma-node node-_-_--vector-2-84" title={"Vector (2:84)"} />
                <div className="figma-node node-_-_--vector-2-85" title={"Vector (2:85)"} />
              </div>
              <div className="figma-node node-logo---vector-2-86" title={"Vector (2:86)"} />
              <div className="figma-node node-logo---vector-2-87" title={"Vector (2:87)"} />
              <div className="figma-node node-logo---vector-2-88" title={"Vector (2:88)"} />
              <div className="figma-node node-logo---vector-2-89" title={"Vector (2:89)"} />
              <div className="figma-node node-logo---vector-2-90" title={"Vector (2:90)"} />
              <div className="figma-node node-logo---vector-2-91" title={"Vector (2:91)"} />
            </div>
          </div>
        </div>
        <ServiceCard
          variant="mobile"
          title={visibleServices[0].title}
          description={visibleServices[0].description}
          goalText={visibleServices[0].goal}
          approachItems={visibleServices[0].approach}
          resultItems={visibleServices[0].results}
          resultImage={visibleServices[0].resultImage}
          resultImageSrc={visibleServices[0].resultImageSrc}
          toolsDescription={visibleServices[0].toolsDescription}
          buttonLabel={visibleServices[0].toolsButtonLabel}
          buttonLink={visibleServices[0].toolsLink}
          images={visibleServices[0].equipmentImages.map(getServiceImageSrc)}
          displayMode={visibleServices[0].equipmentDisplayMode}
        />
        <div
          className="service-extra-wrapper"
          style={{ transform: `translateY(calc(${MOBILE_SERVICE_STACK_STEP} * var(--figma-scale)))`, zIndex: extraWrapperBaseZIndex }}
        >
          <ServiceCard
            variant="mobile"
            title={visibleServices[1].title}
            description={visibleServices[1].description}
            goalText={visibleServices[1].goal}
            approachItems={visibleServices[1].approach}
            resultItems={visibleServices[1].results}
            resultImage={visibleServices[1].resultImage}
            resultImageSrc={visibleServices[1].resultImageSrc}
            toolsDescription={visibleServices[1].toolsDescription}
            buttonLabel={visibleServices[1].toolsButtonLabel}
            buttonLink={visibleServices[1].toolsLink}
            images={visibleServices[1].equipmentImages.map(getServiceImageSrc)}
            displayMode={visibleServices[1].equipmentDisplayMode}
          />
        </div>
        <div
          className="service-extra-wrapper"
          style={{ transform: `translateY(calc(${MOBILE_SERVICE_STACK_STEP * 2} * var(--figma-scale)))`, zIndex: extraWrapperBaseZIndex - 1 }}
        >
          <ServiceCard
            variant="mobile"
            title={visibleServices[2].title}
            description={visibleServices[2].description}
            goalText={visibleServices[2].goal}
            approachItems={visibleServices[2].approach}
            resultItems={visibleServices[2].results}
            resultImage={visibleServices[2].resultImage}
            resultImageSrc={visibleServices[2].resultImageSrc}
            toolsDescription={visibleServices[2].toolsDescription}
            buttonLabel={visibleServices[2].toolsButtonLabel}
            buttonLink={visibleServices[2].toolsLink}
            images={visibleServices[2].equipmentImages.map(getServiceImageSrc)}
            displayMode={visibleServices[2].equipmentDisplayMode}
          />
        </div>
        {extraServices.map((service, extraIndex) => (
          <div
            key={service.id}
            className="service-extra-wrapper"
            style={{
              transform: `translateY(calc(${MOBILE_SERVICE_STACK_STEP * (extraIndex + 3)} * var(--figma-scale)))`,
              zIndex: extraWrapperBaseZIndex - 2 - extraIndex,
            }}
          >
            <ServiceCard
              variant="mobile"
              title={service.title}
              description={service.description}
              goalText={service.goal}
              approachItems={service.approach}
              resultItems={service.results}
              resultImage={service.resultImage}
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
            style={{ transform: `translateY(calc(${footerOffset} * var(--figma-scale)))` }}
          >
            <div className="figma-node node-services-slide11-2-175" title={"slide11 (2:175)"}>
              <ContactsSlide variant="and" footerText={footerText} />
            </div>
          </div>
        </div>
      </main>
      <MobileDrawerMenu isOpen={menuOpen} onClose={handleMenuClose} />
    </>
  );
}
