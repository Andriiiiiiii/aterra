import { useEffect, useRef, useState } from "react";
import { useCmsContent } from "../../cms/CmsContentContext";
import "./yandex-location-map.css";

const MAP_ZOOM = 14;
const LOAD_TIMEOUT_MS = 8000;

export default function YandexLocationMap({ className = "", title = "Yandex map" }) {
  const { contacts } = useCmsContent();
  const containerRef = useRef(null);
  const [shouldInitialize, setShouldInitialize] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);
  const longitude = Number.isFinite(contacts?.longitude) ? contacts.longitude : 72.6;
  const latitude = Number.isFinite(contacts?.latitude) ? contacts.latitude : 61.1;
  const mapWidgetUrl = `https://yandex.ru/map-widget/v1/?pt=${longitude},${latitude}&z=${MAP_ZOOM}&l=map`;
  const fallbackMapUrl = `https://yandex.ru/maps/?pt=${longitude},${latitude}&z=${MAP_ZOOM}&l=map`;

  useEffect(() => {
    if (shouldInitialize || typeof window === "undefined") {
      return undefined;
    }

    if (typeof window.IntersectionObserver !== "function") {
      setShouldInitialize(true);
      return undefined;
    }

    const containerElement = containerRef.current;
    if (!containerElement) {
      return undefined;
    }

    const observer = new window.IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldInitialize(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px 0px" },
    );

    observer.observe(containerElement);

    return () => {
      observer.disconnect();
    };
  }, [shouldInitialize]);

  useEffect(() => {
    if (!shouldInitialize || isLoaded || typeof window === "undefined") {
      return undefined;
    }

    const timeoutId = window.setTimeout(() => {
      setShowFallback(true);
    }, LOAD_TIMEOUT_MS);

    return () => {
      window.clearTimeout(timeoutId);
    };
  }, [isLoaded, shouldInitialize]);

  const handleLoad = () => {
    setIsLoaded(true);
    setShowFallback(false);
  };

  return (
    <div
      ref={containerRef}
      className={`${className} yandex-location-map`.trim()}
      title={title}
    >
      {shouldInitialize ? (
        <iframe
          className="yandex-location-map__iframe"
          title="Яндекс Карта"
          src={mapWidgetUrl}
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          onLoad={handleLoad}
        />
      ) : null}
      {!isLoaded ? (
        showFallback ? (
          <div className="yandex-location-map__overlay yandex-location-map__overlay--interactive">
            <span>Не удалось быстро загрузить карту.</span>
            <a
              className="yandex-location-map__fallback-link"
              href={fallbackMapUrl}
              target="_blank"
              rel="noreferrer"
            >
              Открыть в Яндекс Картах
            </a>
          </div>
        ) : (
          <div className="yandex-location-map__overlay">
            {shouldInitialize ? "Загрузка карты..." : "Карта загрузится при прокрутке к блоку"}
          </div>
        )
      ) : null}
    </div>
  );
}
