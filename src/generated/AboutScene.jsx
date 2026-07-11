import { useEffect, useRef, useState } from "react";
import { useCmsContent } from "../cms/CmsContentContext";
import { buildPartnerLogos, formatContactsText } from "../cms/cmsAdapters";
import {
  getButtonLikeProps,
  navigateToService,
  scrollToPageTop,
} from "../components/navigation/navigationUtils";
import { getVisibleServices } from "../cms/useHomeServicesBindings";
import useFigmaScale from "../hooks/useFigmaScale";
import useMediaQuery from "../hooks/useMediaQuery";
import usePartnersMarquee from "../hooks/usePartnersMarquee";
import "./aboutscene.css";
import SiteHeader from "./SiteHeader";
import TeamMemberCard from "../components/about/TeamMemberCard";
import YandexLocationMap from "../components/maps/YandexLocationMap";
import ContactBackdrop from "../components/contacts/ContactBackdrop";

const defaultPartnerLogos = [
  {
    src: "/generated-assets/partners/partn1.png",
    alt: "Partner 1",
    left: 0,
    top: 14.9366,
    width: 335.0004,
    height: 96.4827,
  },
  {
    src: "/generated-assets/partners/partn2.png",
    alt: "Partner 2",
    left: 384.945,
    top: 29.1978,
    width: 226.8662,
    height: 67.9604,
  },
  {
    src: "/generated-assets/partners/partn3.png",
    alt: "Partner 3",
    left: 661.7558,
    top: 42.8724,
    width: 226.8672,
    height: 40.6111,
  },
  {
    src: "/generated-assets/partners/partn4.png",
    alt: "Partner 4",
    left: 938.5676,
    top: 18.5137,
    width: 226.8662,
    height: 89.3286,
  },
  {
    src: "/generated-assets/partners/partn5.png",
    alt: "Partner 5",
    left: 1215.3784,
    top: 27.73,
    width: 226.8662,
    height: 70.8958,
  },
  {
    src: "/generated-assets/partners/partn6.png",
    alt: "Partner 6",
    left: 1492.1892,
    top: 44.6868,
    width: 226.8662,
    height: 36.9824,
  },
  {
    src: "/generated-assets/partners/partn7.png",
    alt: "Partner 7",
    left: 1769,
    top: 5.213,
    width: 226.8662,
    height: 115.9299,
  },
];

const defaultTeamMembers = [
  {
    key: "member-1",
    photoClass: "node-about-rectangle_154-337-190",
    name: "иванов иван",
    role: "Должность",
  },
  {
    key: "member-2",
    photoClass: "node-about-rectangle_155-337-191",
    name: "петров петр",
    role: "Должность",
  },
  {
    key: "member-3",
    photoClass: "node-about-rectangle_156-337-192",
    name: "сидоров сидор",
    role: "Должность",
  },
  {
    key: "member-4",
    photoClass: "node-about-rectangle_157-337-194",
    name: "кузнецов кузьма",
    role: "Должность",
  },
];

const defaultCertificateItems = [
  {
    key: "certificate-tu-amk",
    className: "figma-node node-about--_-_page_1_1-718-1070",
    title: "ТУ АМК",
  },
  {
    key: "certificate-lab-registration",
    className: "figma-node node-about--_-_-_-_page_1_1-718-1071",
    title: "Свидетельство о регистрации электролаборатории",
  },
  {
    key: "certificate-rectangle-159",
    className: "figma-node node-about-rectangle_159-340-257",
    title: "Сертификат 3",
  },
  {
    key: "certificate-rectangle-160",
    className: "figma-node node-about-rectangle_160-340-258",
    title: "Сертификат 4",
  },
  {
    key: "certificate-rectangle-161",
    className: "figma-node node-about-rectangle_161-340-259",
    title: "Сертификат 5",
  },
  {
    key: "certificate-rectangle-162",
    className: "figma-node node-about-rectangle_162-340-260",
    title: "Сертификат 6",
  },
];

const CERT_CARDS_VISIBLE_DESKTOP = 5;
// Step between cert cards in figma units (card 0→1 distance = 255)
const CERT_CARD_STEP = 255;
// Mobile: card width=157, gap=20 -> step=177, 2 cards visible at a time
const CERT_CARD_STEP_MOBILE = 177;
const CERT_CARDS_VISIBLE_MOBILE = 2;
const CERT_DESKTOP_BASE_POSITIONS = [0, 255, 529, 779, 1029, 1279];
const CERT_MOBILE_BASE_POSITIONS = [0, 177, 354, 531, 708, 885];
const CERT_DESKTOP_CARD_WIDTHS = [235, 254, 230, 230, 230, 230];
const CERT_CARD_WIDTH_DESKTOP_FALLBACK = 230;
const CERT_CARD_WIDTH_MOBILE = 157;
const CERT_CARD_HEIGHT_DESKTOP = 332;
const CERT_CARD_HEIGHT_MOBILE = 222;

function wrapIndex(index, length) {
  if (length <= 0) {
    return 0;
  }

  return ((index % length) + length) % length;
}

export default function AboutScene() {
  const rootRef = useRef(null);
  const partnersTrackRef = useRef(null);
  const partnersStripRef = useRef(null);
  const { contacts, partners, teamMembers, certificates, services } = useCmsContent();
  const visibleTeamMembers = teamMembers.filter((member) => member.photoSrc || member.photoClass);
  const visibleCertificates = certificates.filter((certificate) => certificate.imageSrc);
  const contactsText = formatContactsText(contacts);
  const footerServiceLinks = getVisibleServices(services ?? []);
  const TEAM_CARDS_TOTAL = visibleTeamMembers.length;
  const TEAM_CARDS_VISIBLE_DESKTOP = 3;
  const TEAM_CARDS_VISIBLE_MOBILE = 1;
  const TEAM_CARD_STEP_DESKTOP = 407;
  const TEAM_CARD_STEP_MOBILE = 298;
  const TEAM_CAROUSEL_WIDTH_MOBILE = 355;
  const [teamCarouselOffset, setTeamCarouselOffset] = useState(0);
  const [certCarouselOffset, setCertCarouselOffset] = useState(0);
  const [selectedCertIndex, setSelectedCertIndex] = useState(null);
  const { logos: partnerLogos, stripWidth: partnersStripWidth } = buildPartnerLogos(partners, defaultPartnerLogos);

  useFigmaScale(rootRef);
  const isMobile = useMediaQuery("(max-width: 1024px)");
  const teamCardStep = isMobile ? TEAM_CARD_STEP_MOBILE : TEAM_CARD_STEP_DESKTOP;
  const teamCardMaxOffset = Math.max(0, TEAM_CARDS_TOTAL - (isMobile ? TEAM_CARDS_VISIBLE_MOBILE : TEAM_CARDS_VISIBLE_DESKTOP));
  const teamCarouselTranslate = isMobile
    ? Math.min(teamCarouselOffset * TEAM_CARD_STEP_MOBILE, Math.max(0, TEAM_CARDS_TOTAL * TEAM_CARD_STEP_MOBILE - TEAM_CAROUSEL_WIDTH_MOBILE))
    : teamCarouselOffset * TEAM_CARD_STEP_DESKTOP;
  const certCardStep = isMobile ? CERT_CARD_STEP_MOBILE : CERT_CARD_STEP;
  const certCardsTotal = visibleCertificates.length;
  const certCardMaxOffset = Math.max(
    0,
    certCardsTotal - (isMobile ? CERT_CARDS_VISIBLE_MOBILE : CERT_CARDS_VISIBLE_DESKTOP),
  );
  const certBasePositions = isMobile ? CERT_MOBILE_BASE_POSITIONS : CERT_DESKTOP_BASE_POSITIONS;
  const certFallbackCardWidth = isMobile ? CERT_CARD_WIDTH_MOBILE : CERT_CARD_WIDTH_DESKTOP_FALLBACK;
  const certLastBaseLeft = certBasePositions[certCardsTotal - 1] ?? Math.max(0, certCardsTotal - 1) * certCardStep;
  const certBaseTrackWidth = Math.max(
    isMobile ? 1165 : 1509,
    certLastBaseLeft + certFallbackCardWidth,
  );
  usePartnersMarquee({
    rootRef,
    trackRef: partnersTrackRef,
    stripRef: partnersStripRef,
    mode: isMobile ? "mobile" : "desktop",
    baseSpeedPxPerSecond: 96,
  });

  useEffect(() => {
    setTeamCarouselOffset((current) => Math.min(current, teamCardMaxOffset));
  }, [teamCardMaxOffset]);

  useEffect(() => {
    setCertCarouselOffset((current) => Math.min(current, certCardMaxOffset));
    setSelectedCertIndex((current) => (
      current !== null && current >= certCardsTotal ? null : current
    ));
  }, [certCardMaxOffset, certCardsTotal]);

  const handleTeamSlideStep = (direction) => {
    setTeamCarouselOffset((prev) => Math.max(0, Math.min(teamCardMaxOffset, prev + direction)));
  };

  const handleCertificateSlideStep = (direction) => {
    setSelectedCertIndex(null);
    setCertCarouselOffset((prev) => Math.max(0, Math.min(certCardMaxOffset, prev + direction)));
  };

  return (
    <main className={`figma-page${isMobile ? " figma-mobile-page" : ""}`}>
      <div ref={rootRef} data-figma-mode={isMobile ? "mobile" : "desktop"} className="figma-root figma-node figma-about-root scene-root-336-77" title={"about (336:77)"}>
        <SiteHeader />
        <div className="figma-node node-about-photo_2026-04-10_12-04-50_1-336-153" title={"photo_2026-04-10_12-04-50 1 (336:153)"} />
        <ContactBackdrop className="node-about-image_41-669-467" title="image 41 (669:467)" />
        <img loading="lazy" decoding="async" className="figma-node node-about-subtract-336-180" title={"Subtract (336:180)"} src={isMobile ? "/generated-assets/optimized/about-hero-mobile.webp" : "/generated-assets/optimized/about-hero-desktop.webp"} alt={"Subtract"} />
        <img loading="lazy" decoding="async" className="figma-node node-about-vector_34-338-251" title={"Vector 34 (338:251)"} src="/generated-assets/optimized/about-timeline.webp" alt={"Vector 34"} />
        <div className="figma-node node-about-group_14-337-247" title={"Group 14 (337:247)"}>
          <div className="figma-node node-about-group_14-20210406_080333-photoroom_1-337-244" title={"20210406_080333-Photoroom 1 (337:244)"} />
        </div>
        <p className="figma-node node-about--_-336-164" title={"о компании (336:164)"}>{"о компании"}</p>
        <div className="node-about-back-1" aria-hidden="true" />
        <p className="figma-node node-about--_-_-336-170" title={"миссия и ценности (336:170)"}>{"миссия и ценности"}</p>
        <p className="figma-node node-about--_-_-336-172" title={"история и вехи (336:172)"}>{"история и вехи"}</p>
        <p className="figma-node node-about-336-186" title={"Команда (336:186)"}>{"Команда"}</p>
        <p className="figma-node node-about-337-195" title={"партнеры (337:195)"}>{"партнеры"}</p>
        <p className="figma-node node-about-337-209" title={"сертификаты (337:209)"}>{"сертификаты"}</p>
        <p className="figma-node node-about--_-336-184" title={"производственная база (336:184)"}>{"производственная база"}</p>
        <p className="figma-node node-about--_-_-_-336-165" title={"Описание, подробнее раскрывающее заголовок (336:165)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-about--_-_-_-336-171" title={"Описание, подробнее раскрывающее заголовок (336:171)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-about--_-_-_-_2021_-_-_-_-_-_-_-337-187" title={"ООО «АТЕРРА» основана в 2021 году. Компания зарегистрирована в ХМАО г. Нефтеюганске (337:187)"}>{"ООО «АТЕРРА» основана в 2021 году. Компания зарегистрирована в ХМАО г. Нефтеюганске"}</p>
        <p className="figma-node node-about--_18-11-2024-_-_-_-_-_---_-_-_-_-_-_-_-_-_-_-_-_-_178-_-_-_-_-_-337-189" title={"С 18.11.2024г заключен договор с ООО «РН-Юганскнефтегаз» на оказание услуг по техническому и технологическому сопровождению спуска обсадных колонн диаметром 178мм в скважинах со сложными условиями. (337:189)"}>{"С 18.11.2024г заключен договор с ООО «РН-Юганскнефтегаз» на оказание услуг по техническому и технологическому сопровождению спуска обсадных колонн диаметром 178мм в скважинах\r\nсо сложными условиями. "}</p>
        <p className="figma-node node-about--_01-05-2024-_-_-_-_-_---_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_---_14_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-337-188" title={"С 01.05.2024г заключены договора с ООО «РН-Юганскнефтегаз» на выполнение работ по разрядке скважин с целью снижения пластового давления после проведения гидроразрыва пласта. Подготовлены к выполнению работ на месторождениях ООО «РН-Юганскнефтегаз» 14 комплексных звеньев по разрядке скважин, полностью укомплектованных необходимым оборудованием, транспортом и материалами для выполнения поставленных задач. (337:188)"}>{"С 01.05.2024г заключены договора с ООО «РН-Юганскнефтегаз» на выполнение работ по разрядке скважин с целью снижения пластового давления после проведения гидроразрыва пласта. Подготовлены к выполнению работ на месторождениях ООО «РН-Юганскнефтегаз» 14 комплексных звеньев по разрядке скважин, полностью укомплектованных необходимым\r\nоборудованием, транспортом и материалами для выполнения поставленных задач."}</p>
        <p className="figma-node node-about--_-_-_-336-185" title={"Описание, подробнее раскрывающее заголовок (336:185)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <div className="figma-node node-about-rectangle_153-336-176" title={"Rectangle 153 (336:176)"} />
        <div className="team-carousel-wrapper">
          <div
            className="team-carousel-track"
            style={{ transform: `translateX(calc(-${teamCarouselTranslate} * var(--figma-scale)))`, transition: "transform 0.35s ease" }}
          >
            {visibleTeamMembers.map((member, idx) => (
              <TeamMemberCard
                key={member.id}
                photoClassName={`figma-node ${member.photoClass}`}
                photoSrc={member.photoSrc}
                name={member.name}
                role={member.role}
                style={{ left: `calc(${idx * teamCardStep} * var(--figma-scale))`, top: 0 }}
              />
            ))}
          </div>
        </div>
        <div className="figma-node node-about-rectangle_152-336-175" title={"Rectangle 152 (336:175)"} />
        <p className="figma-node node-about-2024-336-179" title={"2024 (336:179)"}>{"2024"}</p>
        <p className="figma-node node-about-2024-336-178" title={"2024 (336:178)"}>{"2024"}</p>
        <div className="figma-node node-about-group_6-337-196" title={"Group 6 (337:196)"}>
          <div ref={partnersTrackRef} className="partners-marquee__track">
            <div ref={partnersStripRef} className="partners-marquee__strip" style={{ "--partners-strip-width": partnersStripWidth }}>
              {partnerLogos.map((logo, logoIndex) => (
                <img loading="lazy" decoding="async"
                  key={`${logo.alt}-${logoIndex}`}
                  className="figma-node partners-marquee__logo"
                  title={logo.title ?? logo.alt}
                  src={logo.src}
                  alt={logo.alt}
                  style={{
                    "--partners-logo-left": logo.left,
                    "--partners-logo-top": logo.top,
                    "--partners-logo-width": logo.width,
                    "--partners-logo-height": logo.height,
                  }}
                />
              ))}
            </div>
            <div className="partners-marquee__strip" aria-hidden="true" style={{ "--partners-strip-width": partnersStripWidth }}>
              {partnerLogos.map((logo, logoIndex) => (
                <img loading="lazy" decoding="async"
                  key={`${logo.alt}-${logoIndex}-duplicate`}
                  className="figma-node partners-marquee__logo"
                  title={logo.title ?? logo.alt}
                  src={logo.src}
                  alt=""
                  aria-hidden="true"
                  style={{
                    "--partners-logo-left": logo.left,
                    "--partners-logo-top": logo.top,
                    "--partners-logo-width": logo.width,
                    "--partners-logo-height": logo.height,
                  }}
                />
              ))}
            </div>
          </div>
          {false && (
            <>
              <img loading="lazy" decoding="async" className="figma-node node-about-group_6-logo-337-197" title={"LOGO (337:197)"} src="/generated-assets/vectors/337_197.png" alt={"LOGO"} />
              <img loading="lazy" decoding="async" className="figma-node node-about-group_6-vector-337-198" title={"Vector (337:198)"} src="/generated-assets/vectors/337_198.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-about-group_6-logo_company-337-199" title={"LOGO company (337:199)"} src="/generated-assets/vectors/337_199.png" alt={"LOGO company"} />
              <img loading="lazy" decoding="async" className="figma-node node-about-group_6-logocompany-337-200" title={"logocompany (337:200)"} src="/generated-assets/vectors/337_200.png" alt={"logocompany"} />
              <img loading="lazy" decoding="async" className="figma-node node-about-group_6-loogle-337-201" title={"Loogle (337:201)"} src="/generated-assets/vectors/337_201.png" alt={"Loogle"} />
              <img loading="lazy" decoding="async" className="figma-node node-about-group_6-vector-337-202" title={"Vector (337:202)"} src="/generated-assets/vectors/337_202.png" alt={"Vector"} />
              <div className="figma-node node-about-group_6-group_5-337-203" title={"Group 5 (337:203)"}>
                <img loading="lazy" decoding="async" className="figma-node node-group_6-group_5-logofy-337-204" title={"Logofy (337:204)"} src="/generated-assets/vectors/337_204.png" alt={"Logofy"} />
                <img loading="lazy" decoding="async" className="figma-node node-group_6-group_5-vector-337-205" title={"Vector (337:205)"} src="/generated-assets/vectors/337_205.png" alt={"Vector"} />
                <img loading="lazy" decoding="async" className="figma-node node-group_6-group_5-vector-337-206" title={"Vector (337:206)"} src="/generated-assets/vectors/337_206.png" alt={"Vector"} />
              </div>
              <img loading="lazy" decoding="async" className="figma-node node-about-group_6-vector-337-207" title={"Vector (337:207)"} src="/generated-assets/vectors/337_207.png" alt={"Vector"} />
            </>
          )}
        </div>
        <div className="cert-carousel-wrapper">
          <div
            className="cert-carousel-track"
            style={{
              width: `calc(${certBaseTrackWidth} * var(--figma-scale))`,
              transform: `translateX(calc(${-certCarouselOffset} * ${certCardStep} * var(--figma-scale)))`,
              transition: "transform 0.35s ease",
            }}
          >
            {visibleCertificates.map((cert, idx) => {
              const certStep = isMobile ? CERT_CARD_STEP_MOBILE : CERT_CARD_STEP;
              const baseLeft = certBasePositions[idx] ?? idx * certStep;
              const isSelected = selectedCertIndex === idx;
              const isFallbackCertCard = !cert.className?.includes("node-about-");
              const fallbackCardClassName = isFallbackCertCard && !cert.className?.includes("cms-cert-card--fallback")
                ? " cms-cert-card--fallback"
                : "";
              const fallbackCardStyle = isFallbackCertCard
                ? {
                    position: "absolute",
                    display: "block",
                    width: `calc(${isMobile ? CERT_CARD_WIDTH_MOBILE : CERT_CARD_WIDTH_DESKTOP_FALLBACK} * var(--figma-scale))`,
                    height: `calc(${isMobile ? CERT_CARD_HEIGHT_MOBILE : CERT_CARD_HEIGHT_DESKTOP} * var(--figma-scale))`,
                    boxSizing: "border-box",
                  }
                : {};

              return (
                <div
                  key={cert.id || cert.key}
                  className={`${cert.className || "figma-node"}${fallbackCardClassName}`}
                  title={cert.title}
                  role="button"
                  tabIndex={0}
                  aria-label={`Открыть информацию: ${cert.title}`}
                  aria-pressed={isSelected}
                  style={{
                    ...fallbackCardStyle,
                    ...(cert.imageSrc ? { backgroundImage: `url("${cert.imageSrc}")`, backgroundSize: "contain", backgroundRepeat: "no-repeat", backgroundPosition: "center" } : {}),
                    left: `calc(${baseLeft} * var(--figma-scale))`,
                    top: 0,
                    cursor: "pointer",
                  }}
                  onClick={() => setSelectedCertIndex(isSelected ? null : idx)}
                  onKeyDown={(event) => {
                    if (event.key !== "Enter" && event.key !== " ") return;
                    event.preventDefault();
                    setSelectedCertIndex(isSelected ? null : idx);
                  }}
                />
              );
            })}
            {selectedCertIndex !== null && (() => {
              const certStep = isMobile ? CERT_CARD_STEP_MOBILE : CERT_CARD_STEP;
              const baseLeft = certBasePositions[selectedCertIndex] ?? selectedCertIndex * certStep;
              const cert = visibleCertificates[selectedCertIndex];
              if (!cert) return null;
              const cardWidth = isMobile ? CERT_CARD_WIDTH_MOBILE : (CERT_DESKTOP_CARD_WIDTHS[selectedCertIndex] ?? CERT_CARD_WIDTH_DESKTOP_FALLBACK);

              return (
                <div
                  key="cert-info-panel"
                  className={`cert-info-panel${isMobile ? " cert-info-panel--mobile" : ""}`}
                  style={{ left: `calc(${baseLeft} * var(--figma-scale))`, width: `calc(${cardWidth} * var(--figma-scale))` }}
                >
                  <button type="button" className="cert-info-panel__close" onClick={() => setSelectedCertIndex(null)} aria-label="Закрыть">×</button>
                  <p className="cert-info-panel__title">{cert.title}</p>
                  <p className="cert-info-panel__desc">{cert.description || ""}</p>
                  {(cert.downloadSrc || cert.imageSrc) ? (
                    <a
                      className="cert-info-panel__download"
                      href={cert.downloadSrc || cert.imageSrc}
                      download
                      target="_blank"
                      rel="noreferrer"
                    >
                      Скачать
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M7 1v8M4 6l3 3 3-3" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2 11h10" stroke="white" strokeWidth="1.5" strokeLinecap="round"/>
                      </svg>
                    </a>
                  ) : null}
                </div>
              );
            })()}
          </div>
        </div>
        <div
          className="figma-node node-about-group_8-337-214"
          title={"Group 8 (337:214)"}
          {...getButtonLikeProps(() => handleTeamSlideStep(-1), {
            disabled: teamCarouselOffset <= 0,
            label: "Предыдущие сотрудники",
          })}
          style={{ cursor: teamCarouselOffset > 0 ? "pointer" : "default", opacity: teamCarouselOffset > 0 ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }} src="/generated-assets/left_button.png" alt="влево" />
        </div>
        <div
          className="figma-node node-about-group_9-337-221"
          title={"Group 9 (337:221)"}
          {...getButtonLikeProps(() => handleCertificateSlideStep(-1), {
            disabled: certCarouselOffset <= 0,
            label: "Предыдущие сертификаты",
          })}
          style={{ cursor: certCarouselOffset > 0 ? "pointer" : "default", opacity: certCarouselOffset > 0 ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }} src="/generated-assets/left_button.png" alt="влево (сертификаты)" />
        </div>
        <div
          className="figma-node node-about-group_7-337-217"
          title={"Group 7 (337:217)"}
          {...getButtonLikeProps(() => handleTeamSlideStep(1), {
            disabled: teamCarouselOffset >= teamCardMaxOffset,
            label: "Следующие сотрудники",
          })}
          style={{ cursor: teamCarouselOffset < teamCardMaxOffset ? "pointer" : "default", opacity: teamCarouselOffset < teamCardMaxOffset ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }} src="/generated-assets/right_button.png" alt="вправо" />
        </div>
        <div
          className="figma-node node-about-group_10-337-224"
          title={"Group 10 (337:224)"}
          {...getButtonLikeProps(() => handleCertificateSlideStep(1), {
            disabled: certCarouselOffset >= certCardMaxOffset,
            label: "Следующие сертификаты",
          })}
          style={{ cursor: certCarouselOffset < certCardMaxOffset ? "pointer" : "default", opacity: certCarouselOffset < certCardMaxOffset ? 1 : 0.45 }}
        >
          <img loading="lazy" decoding="async" style={{ width: "100%", height: "100%", display: "block", objectFit: "contain" }} src="/generated-assets/right_button.png" alt="вправо (сертификаты)" />
        </div>
        <p className="figma-node node-about-337-228" title={"Контакты (337:228)"}>{"Контакты"}</p>
        <p className="figma-node node-about--79999999999_email-mail-ru_-tg12345_-_---_-_12-337-229" title={contactsText}>{contactsText}</p>
        <YandexLocationMap className="figma-node node-about-rectangle_127-337-230" title={"Rectangle 127 (337:230)"} />
        <div className="figma-node node-about-rectangle_126-337-231" title={"Rectangle 126 (337:231)"} />
        <p className="figma-node node-about--_-_-_-_-_-_-_-_-_-_-674-2227" title={"Миссия и ценности История и вехи Производственная база Команда Партнеры Сертификаты (674:2227)"}>{"Миссия и ценности\n\nИстория и вехи\n\nПроизводственная база\n\nКоманда\n\nПартнеры\n\nСертификаты"}</p>
        <div
          className="figma-node node-about-frame_40-337-235"
          title={"Frame 40 (337:235)"}
          {...getButtonLikeProps(scrollToPageTop, { label: "Наверх" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-about-frame_40-337-236" title={"Наверх (337:236)"}>{"Наверх"}</p>
        </div>

        <p className="figma-node node-about-2021-336-177" title={"2021 (336:177)"}>{"2021"}</p>

        <div className="figma-node node-about-group_25-716-396" title={"Group 25 (716:396)"}>
          <div className="figma-node node-about-group_25-vector_12-716-397" title={"Vector 12 (716:397)"} />
          <div className="figma-node node-about-group_25-rectangle_123-716-398" title={"Rectangle 123 (716:398)"} />
        </div>
        <div className="figma-node node-about-group_26-716-399" title={"Group 26 (716:399)"}>
          <div className="figma-node node-about-group_26-vector_13-716-400" title={"Vector 13 (716:400)"} />
          <div className="figma-node node-about-group_26-rectangle_124-716-401" title={"Rectangle 124 (716:401)"} />
        </div>
        <div className="figma-node node-about-vector_35-716-378" title={"Vector 35 (716:378)"} />
        <div className="figma-node node-about-vector_36-716-386" title={"Vector 36 (716:386)"} />
        <p className="figma-node node-about--_-716-379" title={"иванов иван (716:379)"}>{"иванов иван"}</p>
        <p className="figma-node node-about-716-380" title={"Должность (716:380)"}>{"Должность"}</p>
        <p className="figma-node node-about--_-_-_-_-_-_-_-_-_-_-_-_-_-_-716-410" title={"Разрядка скважин после ГРП Работы с применением верхнего силового привода Инженерное сопровождение спуска обсадных колонн (716:410)"}>{"Разрядка скважин после ГРП\n\nРаботы с применением верхнего силового привода\n\nИнженерное сопровождение спуска обсадных колонн"}</p>
        <nav
          className="figma-node node-about-footer-service-links"
          title={footerServiceLinks.map((service) => service?.title).filter(Boolean).join(" ")}
          aria-label="Ссылки на услуги"
        >
          {footerServiceLinks.map((service, index) => (
            <a
              key={service.id || index}
              className="about-footer-service-link"
              href="#services"
              onClick={(event) => {
                event.preventDefault();
                navigateToService(index);
              }}
            >
              {service.title}
            </a>
          ))}
        </nav>
        <div className="figma-node node-about-group_40-718-511" title={"Group 40 (718:511)"}>
          <div className="figma-node node-about-group_40-5198690c-cda0-4bac-9f3d-37a7fda4dc7c-photoroom_1-718-512" title={"5198690c-cda0-4bac-9f3d-37a7fda4dc7c-Photoroom 1 (718:512)"} />
          <div className="figma-node node-about-group_40-ef5f2e111b7dcb279c5a376a41d43307_xl-photoroom_1-718-513" title={"ef5f2e111b7dcb279c5a376a41d43307_XL-Photoroom 1 (718:513)"} />
          <div className="figma-node node-about-group_40-group_35-718-514" title={"Group 35 (718:514)"}>
            <div className="figma-node node-group_40-group_35-vector_141-718-515" title={"Vector 141 (718:515)"} />
            <div className="figma-node node-group_40-group_35-rn-yuganskneftegaz-photoroom_1-718-516" title={"rn-yuganskneftegaz-Photoroom 1 (718:516)"} />
            <div className="figma-node node-group_40-group_35-mask_group-718-517" title={"Mask group (718:517)"}>
              <div className="figma-node node-group_35-mask_group-rn-yuganskneftegaz-photoroom_2-mask-718-518-mask" title={"Mask wrapper for rn-yuganskneftegaz-Photoroom 2"}>
                <div className="figma-node node-group_35-mask_group-rectangle_194-718-519" title={"Rectangle 194 (718:519)"} />
              </div>
            </div>
          </div>
          <div className="figma-node node-about-group_40-group_36-718-520" title={"Group 36 (718:520)"}>
            <div className="figma-node node-group_40-group_36-i-photoroom_-1-_1-718-521" title={"i-Photoroom (1) 1 (718:521)"} />
            <div className="figma-node node-group_40-group_36-i-photoroom_-1-_2-718-522" title={"i-Photoroom (1) 2 (718:522)"} />
          </div>
          <div className="figma-node node-about-group_40-group_37-718-523" title={"Group 37 (718:523)"}>
            <div className="figma-node node-group_40-group_37-lnsd8rysnans4kikjjr1htgcgotf_ayedpvvzdp5gtrnyukh0_ayzf6ojywpbzx3_p8e0yjm-photoroom_1-718-524" title={"LnSd8RySnANs4KIkJJr1hTgcGOTf_AYedPVvzdp5gtRNyUkH0_Ayzf6oJYWpBZX3_p8E0yjM-Photoroom 1 (718:524)"} />
            <div className="figma-node node-group_40-group_37-mask_group-718-525" title={"Mask group (718:525)"}>
              <div className="figma-node node-group_37-mask_group-lnsd8rysnans4kikjjr1htgcgotf_ayedpvvzdp5gtrnyukh0_ayzf6ojywpbzx3_p8e0yjm-photoroom_2-mask-718-526-mask" title={"Mask wrapper for LnSd8RySnANs4KIkJJr1hTgcGOTf_AYedPVvzdp5gtRNyUkH0_Ayzf6oJYWpBZX3_p8E0yjM-Photoroom 2"}>
                <div className="figma-node node-group_37-mask_group-rectangle_195-718-527" title={"Rectangle 195 (718:527)"} />
              </div>
            </div>
          </div>
          <div className="figma-node node-about-group_40-idhi8l9nyp_1776875031633_1-718-528" title={"idHI8l9nyP_1776875031633 1 (718:528)"} />
          <div className="figma-node node-about-group_40-mask_group-718-529" title={"Mask group (718:529)"}>
            <div className="figma-node node-group_40-mask_group-i-photoroom_-2-_1-mask-718-530-mask" title={"Mask wrapper for i-Photoroom (2) 1"}>
              <div className="figma-node node-group_40-mask_group-rectangle_196-718-531" title={"Rectangle 196 (718:531)"} />
            </div>
          </div>
        </div>
        <div className="figma-node node-about-group_41-718-909" title={"Group 41 (718:909)"}>
          <img loading="lazy" decoding="async" className="figma-node node-about-group_41-vector_11-718-910" title={"Vector 11 (718:910)"} src="/generated-assets/vectors/718_910.png" alt={"Vector 11"} />
          <div className="figma-node node-about-group_41-718-911" title={"АТЕРРА (718:911)"}>
            <div className="figma-node node-group_41----_-_-718-912" title={"Сила русской земли (718:912)"}>
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-913" title={"Vector (718:913)"} src="/generated-assets/vectors/718_913.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-914" title={"Vector (718:914)"} src="/generated-assets/vectors/718_914.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-915" title={"Vector (718:915)"} src="/generated-assets/vectors/718_915.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-916" title={"Vector (718:916)"} src="/generated-assets/vectors/718_916.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-917" title={"Vector (718:917)"} src="/generated-assets/vectors/718_917.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-918" title={"Vector (718:918)"} src="/generated-assets/vectors/718_918.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-919" title={"Vector (718:919)"} src="/generated-assets/vectors/718_919.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-920" title={"Vector (718:920)"} src="/generated-assets/vectors/718_920.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-921" title={"Vector (718:921)"} src="/generated-assets/vectors/718_921.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-922" title={"Vector (718:922)"} src="/generated-assets/vectors/718_922.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-923" title={"Vector (718:923)"} src="/generated-assets/vectors/718_923.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-924" title={"Vector (718:924)"} src="/generated-assets/vectors/718_924.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-925" title={"Vector (718:925)"} src="/generated-assets/vectors/718_925.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-926" title={"Vector (718:926)"} src="/generated-assets/vectors/718_926.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-927" title={"Vector (718:927)"} src="/generated-assets/vectors/718_927.png" alt={"Vector"} />
              <img loading="lazy" decoding="async" className="figma-node node-_-_--vector-718-928" title={"Vector (718:928)"} src="/generated-assets/vectors/718_928.png" alt={"Vector"} />
            </div>
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-718-929" title={"Vector (718:929)"} src="/generated-assets/vectors/718_929.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-718-930" title={"Vector (718:930)"} src="/generated-assets/vectors/718_930.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-718-931" title={"Vector (718:931)"} src="/generated-assets/vectors/718_931.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-718-932" title={"Vector (718:932)"} src="/generated-assets/vectors/718_932.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-718-933" title={"Vector (718:933)"} src="/generated-assets/vectors/718_933.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_41---vector-718-934" title={"Vector (718:934)"} src="/generated-assets/vectors/718_934.png" alt={"Vector"} />
          </div>
        </div>

      </div>
    </main>
  );
}
