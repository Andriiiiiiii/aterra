import { useEffect, useRef, useState } from "react";
import "./yandex-location-map.css";

const MAP_ZOOM = 14;
const MAP_COORDINATES = [72.6, 61.1];
const LOAD_TIMEOUT_MS = 8000;
const MAP_WIDGET_URL = `https://yandex.ru/map-widget/v1/?pt=${MAP_COORDINATES[0]},${MAP_COORDINATES[1]}&z=${MAP_ZOOM}&l=map`;
const FALLBACK_MAP_URL = `https://yandex.ru/maps/?pt=${MAP_COORDINATES[0]},${MAP_COORDINATES[1]}&z=${MAP_ZOOM}&l=map`;

export default function YandexLocationMap({ className = "", title = "Yandex map" }) {
  const containerRef = useRef(null);
  const [shouldInitialize, setShouldInitialize] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);
  const [showFallback, setShowFallback] = useState(false);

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
          src={MAP_WIDGET_URL}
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
              href={FALLBACK_MAP_URL}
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
