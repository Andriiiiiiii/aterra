import EquipmentImageCarousel from "./EquipmentImageCarousel.jsx";
import {
  DEFAULT_SERVICE_ACTION_LINK,
  isExternalActionLink,
  normalizeActionLink,
} from "../../actionLinks";

export default function ServiceCard({
  variant = "desktop",
  title = "",
  description = "",
  goalText = "",
  approachItems = [{}, {}, {}],
  resultItems = [{}, {}, {}],
  resultImageSrc = "",
  numbers = ["1", "2", "3"],
  toolsDescription = "",
  buttonLabel = "\u041f\u043e\u0434\u0440\u043e\u0431\u043d\u0435\u0435",
  buttonLink = DEFAULT_SERVICE_ACTION_LINK,
  images = [],
  displayMode = "carousel",
}) {
  const unifiedResultImageSrc = resultImageSrc || "";

  const effectiveButtonLabel = typeof buttonLabel === "string" && buttonLabel.trim()
    ? buttonLabel.trim()
    : "Подробнее";
  const effectiveButtonLink = normalizeActionLink(buttonLink, DEFAULT_SERVICE_ACTION_LINK);
  const buttonProps = {
    href: effectiveButtonLink,
    "aria-label": `${effectiveButtonLabel}: ${title}`,
    ...(isExternalActionLink(effectiveButtonLink)
      ? { target: "_blank", rel: "noreferrer" }
      : {}),
    style: { cursor: "pointer", color: "inherit", textDecoration: "none" },
  };

  if (variant === "mobile") {
    return (
      <>
        <div className="figma-node node-services-slide2-2-92" title={"slide2 (2:92)"}>
          <div className="figma-node node-services-slide2-vector_5-2-93" title={"Vector 5 (2:93)"} />
          <div className="figma-node node-services-slide2-rectangle_130-2-94" title={"Rectangle 130 (2:94)"} />
          <div className="figma-node node-services-slide2-rectangle_131-2-95" title={"Rectangle 131 (2:95)"} />
          <div className="figma-node node-services-slide2-rectangle_132-2-96" title={"Rectangle 132 (2:96)"} />
          <div className="figma-node node-services-slide2-rectangle_133-2-97" title={"Rectangle 133 (2:97)"} />
          <p className="figma-node node-services-slide2--_-_-_-2-98" title={title}>{title}</p>
          <p className="figma-node node-services-slide2-2-99" title={"\u043f\u043e\u0434\u0445\u043e\u0434 (2:99)"}>{"\u043f\u043e\u0434\u0445\u043e\u0434"}</p>
          <p className="figma-node node-services-slide2--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-2-100" title={description}>{description}</p>
          <div className="figma-node node-services-slide2-vector_6-2-101" title={"Vector 6 (2:101)"} />
          <p className="figma-node node-services-slide2-2-102" title={"\u0446\u0435\u043b\u044c (2:102)"}>{"\u0446\u0435\u043b\u044c"}</p>
          <p className="figma-node node-services-slide2--_-_-2-106" title={goalText}>{goalText}</p>
          <div className="figma-node node-services-slide2-rectangle_183-2-270" title={"Rectangle 183 (2:270)"} />
          <div className="figma-node node-services-slide2-rectangle_184-2-271" title={"Rectangle 184 (2:271)"} />
          <div className="figma-node node-services-slide2-rectangle_185-2-272" title={"Rectangle 185 (2:272)"} />
          <p className="figma-node node-services-slide2--_-_-2-103" title={approachItems[0]?.title}>{approachItems[0]?.title}</p>
          <p className="figma-node node-services-slide2--_-2-104" title={approachItems[1]?.title}>{approachItems[1]?.title}</p>
          <p className="figma-node node-services-slide2--_-2-105" title={approachItems[2]?.title}>{approachItems[2]?.title}</p>
          <p className="figma-node node-services-slide2--_-_-_-_-_-2-107" title={approachItems[0]?.description}>{approachItems[0]?.description}</p>
          <p className="figma-node node-services-slide2--_-_-_-_-_-_-_-_-_-_-_-_-2-108" title={approachItems[1]?.description}>{approachItems[1]?.description}</p>
          <p className="figma-node node-services-slide2--_-_-_-_-_-_-_-_-_-_100-_-_-2-109" title={approachItems[2]?.description}>{approachItems[2]?.description}</p>
        </div>
        <div className="figma-node node-services-slide3-2-41" title={"slide3 (2:41)"}>
          <div className="figma-node node-services-slide3-subtract-2-42" title={"Subtract (2:42)"}>
            <div
              className="figma-node node-slide3-subtract-image_43-2-43"
              title={"Изображение результата"}
              style={{ backgroundImage: unifiedResultImageSrc ? `url("${unifiedResultImageSrc}")` : "none" }}
            />
            <div className="figma-node node-slide3-subtract-vector_7-2-44" title={"Vector 7 (2:44)"} />
          </div>
          <p className="figma-node node-services-slide3-2-45" title={"\u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 (2:45)"} >{"\u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442"}</p>
          <p className="figma-node node-services-slide3-2-46" title={resultItems[0]?.title}>{resultItems[0]?.title}</p>
          <p className="figma-node node-services-slide3--_-2-47" title={resultItems[1]?.title}>{resultItems[1]?.title}</p>
          <p className="figma-node node-services-slide3-2-48" title={resultItems[2]?.title}>{resultItems[2]?.title}</p>
          <p className="figma-node node-services-slide3--_-_-_-_-_-2-49" title={resultItems[0]?.description}>{resultItems[0]?.description}</p>
          <p className="figma-node node-services-slide3--_-_-_-_-_-2-50" title={resultItems[1]?.description}>{resultItems[1]?.description}</p>
          <p className="figma-node node-services-slide3--_-_-_-_-_-_-2-51" title={resultItems[2]?.description}>{resultItems[2]?.description}</p>
          <p className="figma-node node-services-slide3-1-2-52" title={numbers[0]}>{numbers[0]}</p>
          <p className="figma-node node-services-slide3-2-2-53" title={numbers[1]}>{numbers[1]}</p>
          <p className="figma-node node-services-slide3-3-2-54" title={numbers[2]}>{numbers[2]}</p>
        </div>
        <div className="figma-node node-services-slide4-2-147" title={"slide4 (2:147)"}>
          {displayMode === "static" ? (
            <div
              className="figma-node node-services-slide4-rectangle_116-2-148"
              title={"Изображение оборудования"}
              style={{
                backgroundImage: images[0] ? `url("${images[0]}")` : "none",
                left: "calc(120 * var(--figma-scale))",
                top: "calc(64 * var(--figma-scale))",
                width: "calc(375 * var(--figma-scale))",
                height: "calc(256.6104 * var(--figma-scale))",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                backgroundSize: "cover",
                zIndex: 0,
              }}
            />
          ) : (
            <EquipmentImageCarousel variant="mobile" images={images} />
          )}
          <a className="figma-node node-services-slide4-frame_35-2-151" title={effectiveButtonLabel} {...buttonProps}>
            <p className="figma-node node-slide4-frame_35-2-152" title={effectiveButtonLabel}>{effectiveButtonLabel}</p>
          </a>
          <p className="figma-node node-services-slide4--_-_-_-_-_-_-_-_-2-153" title={toolsDescription}>{toolsDescription}</p>
          <p className="figma-node node-services-slide4--_-_-2-154" title={"\u0418\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u044b \u0438 \u043e\u0431\u043e\u0440\u0443\u0434\u043e\u0432\u0430\u043d\u0438\u0435 (2:154)"}>{"\u0418\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u044b \u0438 \u043e\u0431\u043e\u0440\u0443\u0434\u043e\u0432\u0430\u043d\u0438\u0435"}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <div className="figma-node node-services-vector_5-296-898">
        <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-vector_5-296-898-vec-d" src="/generated-assets/vectors/296_898.png" alt="Vector 5" />
        <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-vector_5-296-898-vec-m" src="/generated-assets/vectors/677_2254.png" alt="Vector 5" />
      </div>
      <div className="figma-node node-services-rectangle_130-296-914" title={"Rectangle 130 (296:914)"} />
      <div className="figma-node node-services-rectangle_131-296-925" title={"Rectangle 131 (296:925)"} />
      <div className="figma-node node-services-rectangle_132-296-926" title={"Rectangle 132 (296:926)"} />
      <div className="figma-node node-services-rectangle_133-296-927" title={"Rectangle 133 (296:927)"} />
      <p className="figma-node node-services--_-_-_-296-912" title={title}>{title}</p>
      <p className="figma-node node-services-296-924" title={"\u043f\u043e\u0434\u0445\u043e\u0434 (296:924)"}>{"\u043f\u043e\u0434\u0445\u043e\u0434"}</p>
      <p className="figma-node node-services-296-934" title={"\u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442 (296:934)"}>{"\u0440\u0435\u0437\u0443\u043b\u044c\u0442\u0430\u0442"}</p>
      <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-296-913" title={description}>{description}</p>
      <p className="figma-node node-services-296-915" title={"\u0446\u0435\u043b\u044c (296:915)"}>{"\u0446\u0435\u043b\u044c"}</p>
      <p className="figma-node node-services--_-_-296-916" title={goalText}>{goalText}</p>
      <p className="figma-node node-services--_-_-296-928" title={approachItems[0]?.title}>{approachItems[0]?.title}</p>
      <p className="figma-node node-services--_-296-930" title={approachItems[1]?.title}>{approachItems[1]?.title}</p>
      <p className="figma-node node-services--_-296-932" title={approachItems[2]?.title}>{approachItems[2]?.title}</p>
      <p className="figma-node node-services--_-_-_-_-_-296-929" title={approachItems[0]?.description}>{approachItems[0]?.description}</p>
      <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-_-_-296-931" title={approachItems[1]?.description}>{approachItems[1]?.description}</p>
      <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_100-_-_-296-933" title={approachItems[2]?.description}>{approachItems[2]?.description}</p>
      <div className="figma-node node-services-subtract-340-359" title={"Subtract (340:359)"}>
        {unifiedResultImageSrc ? (
          <>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-subtract-340-359-vec-d" src={unifiedResultImageSrc} alt={"Результат услуги"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-subtract-340-359-vec-m" src={unifiedResultImageSrc} alt={"Результат услуги"} />
          </>
        ) : null}
      </div>
      <p className="figma-node node-services-1-296-947" title={numbers[0]}>{numbers[0]}</p>
      <p className="figma-node node-services-2-296-948" title={numbers[1]}>{numbers[1]}</p>
      <p className="figma-node node-services-3-296-949" title={numbers[2]}>{numbers[2]}</p>
      <p className="figma-node node-services-296-941" title={resultItems[0]?.title}>{resultItems[0]?.title}</p>
      <p className="figma-node node-services--_-296-943" title={resultItems[1]?.title}>{resultItems[1]?.title}</p>
      <p className="figma-node node-services-296-945" title={resultItems[2]?.title}>{resultItems[2]?.title}</p>
      <p className="figma-node node-services--_-_-_-_-_-296-942" title={resultItems[0]?.description}>{resultItems[0]?.description}</p>
      <p className="figma-node node-services--_-_-_-_-_-296-944" title={resultItems[1]?.description}>{resultItems[1]?.description}</p>
      <p className="figma-node node-services--_-_-_-_-_-_-296-946" title={resultItems[2]?.description}>{resultItems[2]?.description}</p>
      {displayMode === "static" ? (
        <div
          className="figma-node node-services-rectangle_116-296-950"
          title={"Изображение оборудования"}
          style={{
            backgroundImage: images[0] ? `url("${images[0]}")` : "none",
            left: "calc(730 * var(--figma-scale))",
            top: "calc(1508 * var(--figma-scale))",
            width: "calc(640 * var(--figma-scale))",
            height: "calc(480 * var(--figma-scale))",
            backgroundSize: "cover",
            backgroundPosition: "center",
            filter: "brightness(0.5)",
          }}
        />
      ) : (
        <EquipmentImageCarousel variant="desktop" images={images} />
      )}
      <a className="figma-node node-services-frame_35-296-953" title={effectiveButtonLabel} {...buttonProps}>
        <p className="figma-node node-services-frame_35-296-954" title={effectiveButtonLabel}>{effectiveButtonLabel}</p>
      </a>
      <p className="figma-node node-services--_-_-_-_-_-_-_-_-296-955" title={toolsDescription}>{toolsDescription}</p>
      <p className="figma-node node-services--_-_-296-956" title={"\u0418\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u044b \u0438 \u043e\u0431\u043e\u0440\u0443\u0434\u043e\u0432\u0430\u043d\u0438\u0435 (296:956)"}>{"\u0418\u043d\u0441\u0442\u0440\u0443\u043c\u0435\u043d\u0442\u044b \u0438 \u043e\u0431\u043e\u0440\u0443\u0434\u043e\u0432\u0430\u043d\u0438\u0435"}</p>
    </>
  );
}
