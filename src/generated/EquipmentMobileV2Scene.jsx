import { useCallback, useEffect, useRef, useState } from "react";
import { useCmsContent } from "../cms/CmsContentContext";
import { formatContactsText } from "../cms/cmsAdapters";
import MobileDrawerMenu from "../components/navigation/MobileDrawerMenu";
import YandexLocationMap from "../components/maps/YandexLocationMap";
import ContactBackdrop from "../components/contacts/ContactBackdrop";
import {
  getButtonLikeProps,
  navigateToBrandPage,
  scrollToPageBottom,
  scrollToPageTop,
} from "../components/navigation/navigationUtils";
import useFigmaScale from "../hooks/useFigmaScale";
import "./equipmentmobilev2scene.css";
import SiteHeader from "./SiteHeader";

export default function EquipmentMobileV2Scene() {
  const rootRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { contacts } = useCmsContent();
  const contactsText = formatContactsText(contacts);

  useEffect(() => {
    document.body.style.removeProperty("overflow-y");
  }, []);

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

  return (
    <>
      <main className="figma-page figma-mobile-page">
        <div ref={rootRef} data-figma-mode="mobile" className="figma-root figma-node figma-equipment-mobile-root scene-root-880-1905" title={"equipment (880:1905)"}>
          <SiteHeader />
        <ContactBackdrop className="node-equipment-image_41-880-1906" title="image 41 (880:1906)" />
        <div className="figma-node node-equipment-photo_2026-04-10_12-04-50-photoroom_1-880-1907" title={"photo_2026-04-10_12-04-50-Photoroom 1 (880:1907)"} />
        <div className="figma-node node-equipment-rectangle_159-880-1908" title={"Rectangle 159 (880:1908)"} />
        <div className="figma-node node-equipment-mask_group-880-1909" title={"Mask group (880:1909)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-mask_group-880-1909-vec-d" src="/generated-assets/vectors/880_1909.png" alt={"Mask group"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-mask_group-880-1909-vec-m" src="/generated-assets/vectors/880_1450.png" alt={"Mask group"} />
        </div>
        <div className="figma-node node-equipment-subtract-880-1912" title={"Subtract (880:1552)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-subtract-880-1912-substrate" src="/generated-assets/table-2-substrate.png" alt={"Subtract"} />
        </div>
        <div className="figma-node node-equipment-subtract-880-1917" title={"Subtract (880:1917)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-subtract-880-1917-vec-d" src="/generated-assets/vectors/880_1917.png" alt={"Subtract"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-subtract-880-1917-vec-m" src="/generated-assets/vectors/880_1542.png" alt={"Subtract"} />
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_7-880-1922" title={"Vector 7 (880:1922)"} src="/generated-assets/vectors/880_1922.png" alt={"Vector 7"} />
        <div className="figma-node node-equipment-group_18-880-1923" title={"Group 18 (880:1923)"}>
          <div className="figma-node node-equipment-group_18-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-880-1924" title={"accdee97-2d0b-402d-8b8a-a52e2f062d76-Photoroom 1 (880:1924)"} />
          <div className="figma-node node-equipment-group_18-rectangle_174-880-1925" title={"Rectangle 174 (880:1925)"} />
        </div>
        <div className="figma-node node-equipment-rectangle_170-880-1926" title={"Rectangle 170 (880:1926)"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_8-880-1927" title={"Vector 8 (880:1927)"} src="/generated-assets/vectors/880_1927.png" alt={"Vector 8"} />
        <div className="figma-node node-equipment-photo_2026-04-10_12-04-50_1-880-1928" title={"photo_2026-04-10_12-04-50 1 (880:1928)"} />
        <div className="figma-node node-equipment-rectangle_111-880-1929" title={"Rectangle 111 (880:1929)"} />
        <div className="figma-node node-equipment-vector_5-880-1930" title={"Vector 5 (880:1930)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_5-880-1930-vec-d" src="/generated-assets/vectors/880_1930.png" alt={"Vector 5"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_5-880-1930-vec-m" src="/generated-assets/vectors/880_1456.png" alt={"Vector 5"} />
        </div>
        <div className="figma-node node-equipment-vector_6-880-1931" title={"Vector 6 (880:1931)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_6-880-1931-vec-d" src="/generated-assets/vectors/880_1931.png" alt={"Vector 6"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_6-880-1931-vec-m" src="/generated-assets/vectors/880_1461.png" alt={"Vector 6"} />
        </div>
        <p className="figma-node node-equipment-880-1932" title={"Оборудование (880:1932)"}>{"Оборудование"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-880-1933" title={"Специализированное оборудование и технологии для снижения пластового давления, спуска обсадных колонн и зарезки боковых стволов (880:1933)"}>{"Специализированное оборудование и технологии для снижения пластового давления, спуска обсадных колонн и зарезки боковых стволов"}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-1934" title={"Оборудование для работ после ГРП (880:1934)"}>{"Оборудование для работ после ГРП"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-880-1935" title={"Оборудование для работ с применением верхнего силового привода (880:1935)"}>{"Оборудование для работ с применением верхнего силового привода"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-880-1936" title={"Оборудование для спуска обсадных колонн в сложных условиях (880:1936)"}>{"Оборудование для спуска обсадных колонн в сложных условиях"}</p>
        <p className="figma-node node-equipment-120_-880-1937" title={"120 т (880:1937)"}>{"120 т"}</p>
        <p className="figma-node node-equipment--114_---178_-880-1938" title={"Ø114 мм-Ø178 мм (880:1938)"}>{"Ø114 мм-Ø178 мм"}</p>
        <p className="figma-node node-equipment--30_-880-1939" title={"Ø30 мм (880:1939)"}>{"Ø30 мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-880-1940" title={"Автоматизированные решения для снижения давления до проектных значений с гарантией безопасности персонала и окружающей среды (880:1940)"}>{"Автоматизированные решения для снижения давления до проектных значений с гарантией безопасности персонала и окружающей среды"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_logan_-_-_-_-_-880-1941" title={"Высокопроизводительное решение на базе силового привода LOGAN для капитального ремонта и бурения (880:1941)"}>{"Высокопроизводительное решение на базе силового привода LOGAN для капитального ремонта и бурения"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-880-1942" title={"Конфигурация может меняться под задачи Заказчика (880:1942)"}>{"Конфигурация может меняться под задачи Заказчика"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-880-1943" title={"Специализированный комплект для повышения успешности спуска и цементирования обсадных колонн, в том числе диаметром 178 мм (880:1943)"}>{"Специализированный комплект для повышения успешности спуска \nи цементирования обсадных колонн, в том числе диаметром 178 мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-1944" title={"Устранение осложнений и улучшение цементирования. (880:1944)"}>{"Устранение осложнений и улучшение цементирования."}</p>
        <p className="figma-node node-equipment--_-_-_-880-1945" title={"Повышение надежности резьбовых соединений (880:1945)"}>{"Повышение надежности резьбовых соединений"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-880-1946" title={"Вырезка окна в обсадной колонне за один рейс (880:1946)"}>{"Вырезка окна в обсадной колонне за один рейс"}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-1947" title={"Установка клина в любом направлении. (880:1947)"}>{"Установка клина в любом направлении."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-880-1948" title={"Надежное крепление в любых зенитных углах. (880:1948)"}>{"Надежное крепление в любых зенитных углах."}</p>
        <p className="figma-node node-equipment--_-_-30_-_-_-_-880-1949" title={"Гидравлический канал Ø30 мм — исключает шламование. (880:1949)"}>{"Гидравлический канал Ø30 мм — исключает шламование."}</p>
        <p className="figma-node node-equipment--_-_6_-_-_-_-_-_-880-1950" title={"Посадка при 6 МПа — не требует герметичности колонны. (880:1950)"}>{"Посадка при 6 МПа — не требует герметичности колонны."}</p>
        <p className="figma-node node-equipment--_-_-_3-5_-_-_-_-880-1951" title={"Размер окна на 3-5 мм больше диаметра райбера. (880:1951)"}>{"Размер окна на 3-5 мм больше диаметра райбера."}</p>
        <p className="figma-node node-equipment--_-880-1952" title={"Катушка герметизирующая (880:1952)"}>{"Катушка герметизирующая"}</p>
        <p className="figma-node node-equipment--_-_-_89_l-4000_-880-1953" title={"Ведущая труба УБТ 89 L-4000 мм (880:1953)"}>{"Ведущая труба УБТ 89 L-4000 мм"}</p>
        <p className="figma-node node-equipment--_-_-_l-8300_-880-1954" title={"Труба Бурильная Толстостенная(ТБТ) L-8300 мм (880:1954)"}>{"Труба Бурильная Толстостенная(ТБТ) L-8300 мм"}</p>
        <p className="figma-node node-equipment--_-_-_l-2000_-880-1955" title={"Труба Бурильная Толстостенная(ТБТ) L-2000 мм (880:1955)"}>{"Труба Бурильная Толстостенная(ТБТ) L-2000 мм"}</p>
        <p className="figma-node node-equipment--_-_-_89-150-880-1956" title={"Элеватор двухштропный ЭД 89-150 (880:1956)"}>{"Элеватор двухштропный ЭД 89-150 "}</p>
        <p className="figma-node node-equipment-120--_-_-_-880-1957" title={"120-тонный силовой гидравлический вертлюг (880:1957)"}>{"120-тонный силовой гидравлический вертлюг"}</p>
        <p className="figma-node node-equipment-1_-880-1958" title={"1 шт. (880:1958)"}>{"1 шт."}</p>
        <p className="figma-node node-equipment-11_-880-1959" title={"11 м (880:1959)"}>{"11 м"}</p>
        <p className="figma-node node-equipment-1_-880-1960" title={"1 шт. (880:1960)"}>{"1 шт."}</p>
        <p className="figma-node node-equipment-1_-880-1961" title={"1 шт. (880:1961)"}>{"1 шт."}</p>
        <p className="figma-node node-equipment-1_-880-1962" title={"1 шт. (880:1962)"}>{"1 шт."}</p>
        <p className="figma-node node-equipment-880-1963" title={"комплект (880:1963)"}>{"комплект"}</p>
        <p className="figma-node node-equipment-1_-880-1964" title={"1 ед. (880:1964)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-2_-880-1965" title={"2 ед. (880:1965)"}>{"2 ед."}</p>
        <p className="figma-node node-equipment-1_-880-1966" title={"1 ед. (880:1966)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-1_-880-1967" title={"1 ед. (880:1967)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-1_-880-1968" title={"1 ед. (880:1968)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-1_-880-1969" title={"1 ед. (880:1969)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment--_-880-1970" title={"Седельный тягач (880:1970)"}>{"Седельный тягач"}</p>
        <p className="figma-node node-equipment--_-_--320-880-1971" title={"Цементировочный агрегат ЦА-320 (880:1971)"}>{"Цементировочный агрегат ЦА-320"}</p>
        <p className="figma-node node-equipment--_-_25_-880-1972" title={"Автокран грузоподъемность 25 тн. (880:1972)"}>{"Автокран грузоподъемность 25 тн."}</p>
        <p className="figma-node node-equipment-880-1973" title={"ППУ (880:1973)"}>{"ППУ"}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-1974" title={"Оперативная техника для перевозки персонала (880:1974)"}>{"Оперативная техника для перевозки персонала"}</p>
        <p className="figma-node node-equipment--_-_-_-880-1975" title={"Станция контроля параметров жидкости (880:1975)"}>{"Станция контроля параметров жидкости"}</p>
        <p className="figma-node node-equipment-880-1976" title={"Грузоподъемность (880:1976)"}>{"Грузоподъемность"}</p>
        <p className="figma-node node-equipment--_-_-880-1977" title={"Диаметр обсадных колонн (880:1977)"}>{"Диаметр обсадных колонн"}</p>
        <p className="figma-node node-equipment--_-880-1978" title={"Гидравлический канал (880:1978)"}>{"Гидравлический канал "}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-880-1979" title={"Передача вращения БК, зарезка боковых стволов (880:1979)"}>{"Передача вращения БК, зарезка боковых стволов"}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-1980" title={"Высокая мобильность на бортовой СПТ (880:1980)"}>{" Высокая мобильность на бортовой СПТ"}</p>
        <p className="figma-node node-equipment--_-_-880-1981" title={"Ключевые компоненты системы (880:1981)"}>{"Ключевые компоненты системы"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_logan_120_-880-1982" title={"Комплекс с Верхним Силовым Приводом LOGAN 120 т (880:1982)"}>{"Комплекс с Верхним Силовым Приводом LOGAN 120 т"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-880-1983" title={"Стандартный комплект оборудования для вырезки окна (880:1983)"}>{"Стандартный комплект оборудования для вырезки окна"}</p>
        <p className="figma-node node-equipment--_-_-----_-880-1984" title={"Технология КФРГ (Клин-Фреза-Райбер Гидравлический) (880:1984)"}>{"Технология КФРГ (Клин-Фреза-Райбер Гидравлический)"}</p>
        <p className="figma-node node-equipment--_-880-1985" title={"Моментоповышающие кольца (880:1985)"}>{"Моментоповышающие кольца"}</p>
        <p className="figma-node node-equipment-880-1986" title={"Калибратор-турбулизатор (880:1986)"}>{"Калибратор-турбулизатор"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-880-1987" title={"Обратный клапан с седлом и цементировочная пробка (880:1987)"}>{"Обратный клапан с седлом и цементировочная пробка"}</p>
        <p className="figma-node node-equipment-880-1988" title={"Назначение (880:1988)"}>{"Назначение"}</p>
        <p className="figma-node node-equipment-880-1989" title={"Оборудование (880:1989)"}>{"Оборудование"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-880-1990" title={"Повышение прочности и сопротивления кручению стандартных соединений. (880:1990)"}>{"Повышение прочности и сопротивления кручению стандартных соединений."}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-1991" title={"Обеспечение гладкой внутренней поверхности колонны. (880:1991)"}>{"Обеспечение гладкой внутренней поверхности колонны."}</p>
        <p className="figma-node node-equipment--_-_-_-880-1992" title={"Устраняет сужения, обвалы, уступы. (880:1992)"}>{"Устраняет сужения, обвалы, уступы."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-880-1993" title={"Позволяет прорабатывать проблемные участки ствола за счет вращения спускаемой обсадной колонны. (880:1993)"}>{"Позволяет прорабатывать проблемные участки ствола за счет вращения спускаемой обсадной колонны."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-880-1994" title={"Внутренние детали выполнены из легко разбуриваемого материала. (880:1994)"}>{"Внутренние детали выполнены из легко разбуриваемого материала."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-880-1995" title={"Исключает необходимость подъёма обсадной колонны для проработки проблемных участков ствола скважины (880:1995)"}>{"Исключает необходимость подъёма обсадной колонны для\rпроработки проблемных участков ствола скважины "}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-880-1996" title={"Предназначены для оборудования низа обсадной колонны с целью ее спуска в скважинах с осложненными геологотехническими условиями. (880:1996)"}>{"Предназначены для оборудования низа обсадной колонны с целью ее спуска в скважинах с осложненными геологотехническими условиями."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-880-1997" title={"Обратный клапан предотвращает обратный ток жидкости и фиксирует цементировочную пробку в конце продавки. (880:1997)"}>{"Обратный клапан предотвращает обратный ток жидкости и фиксирует цементировочную пробку в конце продавки."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-880-1998" title={"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока. (880:1998)"}>{"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока."}</p>
        <p className="figma-node node-equipment--_-880-1999" title={"Ребра турбулизатора (880:1999)"}>{"Ребра турбулизатора"}</p>
        <p className="figma-node node-equipment--_-880-2000" title={"Режущие элементы (880:2000)"}>{"Режущие элементы"}</p>
        <p className="figma-node node-equipment--_-880-2001" title={"Промывочные отверстия (880:2001)"}>{"Промывочные\nотверстия"}</p>
        <p className="figma-node node-equipment--_-_-880-2002" title={"Легко разбуриваемое направление (880:2002)"}>{"Легко разбуриваемое\nнаправление"}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-2003" title={"Посадочное седло для продавочной пробки (880:2003)"}>{"Посадочное седло\nдля продавочной пробки"}</p>
        <p className="figma-node node-equipment-880-2004" title={"Манжета (880:2004)"}>{"Манжета"}</p>
        <p className="figma-node node-equipment--_-_-880-2005" title={"Шток, запирающий клапан (880:2005)"}>{"Шток, запирающий клапан"}</p>
        <p className="figma-node node-equipment--_-880-2006" title={"Режущие элементы (880:2006)"}>{"Режущие элементы"}</p>
        <p className="figma-node node-equipment-880-2007" title={"Калибр-турбулизатор (880:2007)"}>{"Калибр-турбулизатор"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-880-2008" title={"Вращение башмака и поток жидкости через промывочные отверстия обеспечивают прохождение колонны через нестабильные участки. (880:2008)"}>{"Вращение башмака и поток жидкости через промывочные отверстия обеспечивают прохождение колонны через нестабильные участки."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-880-2009" title={"Обратные клапаны предотвращают флюидопроявление через трубы и очищают затрубное пространство от шлама. (880:2009)"}>{"Обратные клапаны предотвращают флюидопроявление через трубы и очищают затрубное пространство от шлама."}</p>
        <p className="figma-node node-equipment--_-_-_-880-2010" title={"Надежная фиксация при спуске (880:2010)"}>{"Надежная фиксация при спуске"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-880-2011" title={"По шаблону определяется требуемая ширина моментоповышающего кольца. Резьба очищается и смазывается специализированной смазкой. (880:2011)"}>{"По шаблону определяется требуемая ширина моментоповышающего\r\nкольца. Резьба очищается и смазывается специализированной смазкой."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-880-2012" title={"Созданием требуемого осевого усилия осуществляется установка моментоповышающего кольца в соединительную муфту обсадной трубы. (880:2012)"}>{"Созданием требуемого осевого усилия осуществляется установка\r\nмоментоповышающего кольца в соединительную муфту обсадной\r\nтрубы."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-880-2013" title={"В муфту помещается выбранное по шаблону моментоповышающее кольцо. На присоединительной резьбе муфты крепится установочный инструмент. (880:2013)"}>{"В муфту помещается выбранное по шаблону моментоповышающее кольцо.\r\nНа присоединительной резьбе муфты крепится "}<span style={{ color: "rgb(246, 129, 13)" }}>{"установочный инструмент."}</span></p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-880-2014" title={"По шаблону определяется правильность установки в муфте моментоповышающего кольца. (880:2014)"}>{"По шаблону определяется правильность установки в муфте\r\n"}<span style={{ color: "rgb(246, 129, 13)" }}>{"моментоповышающего кольца."}</span></p>
        <p className="figma-node node-equipment--_-880-2015" title={"Повышение прочности (880:2015)"}>{"Повышение прочности"}</p>
        <p className="figma-node node-equipment--_-_-880-2016" title={"Гладкая поверхность колонны (880:2016)"}>{"Гладкая поверхность колонны"}</p>
        <p className="figma-node node-equipment--_-880-2017" title={"Устранение осложнений (880:2017)"}>{"Устранение осложнений"}</p>
        <p className="figma-node node-equipment--_-880-2018" title={"Активная проработка (880:2018)"}>{"Активная проработка"}</p>
        <p className="figma-node node-equipment--_-880-2019" title={"Легкоразбуриваемые детали (880:2019)"}>{"Легкоразбуриваемые детали"}</p>
        <p className="figma-node node-equipment--_-_-880-2020" title={"Исключение подъема колонны (880:2020)"}>{"Исключение подъема колонны"}</p>
        <p className="figma-node node-equipment--_-880-2021" title={"Осложненные условия (880:2021)"}>{"Осложненные условия"}</p>
        <p className="figma-node node-equipment--_-880-2022" title={"Две функции (880:2022)"}>{"Две функции"}</p>
        <p className="figma-node node-equipment--_-_-880-2023" title={"Вытеснение бурового раствора (880:2023)"}>{"Вытеснение бурового раствора"}</p>
        <p className="figma-node node-equipment--_-880-2024" title={"Обеспечение спуска (880:2024)"}>{"Обеспечение спуска"}</p>
        <p className="figma-node node-equipment--_-_-880-2025" title={"Предотвращение и очистка (880:2025)"}>{"Предотвращение и очистка"}</p>
        <p className="figma-node node-equipment--_-_-880-2026" title={"Фиксация при спуске (880:2026)"}>{"Фиксация при спуске"}</p>
        <p className="figma-node node-equipment--_-_-880-2027" title={"монтаж моментоповышающих колец (880:2027)"}>{"монтаж моментоповышающих колец"}</p>
        <p className="figma-node node-equipment-880-2028" title={"СПТ (880:2028)"}>{"СПТ"}</p>
        <p className="figma-node node-equipment--_-880-2029" title={"ключевое преимущество (880:2029)"}>{"ключевое преимущество"}</p>
        <p className="figma-node node-equipment-880-2073" title={"Контакты (880:2073)"}>{"Контакты"}</p>
        <p className="figma-node node-equipment--79999999999_email-mail-ru_-tg12345_-_---_-_12-880-2074" title={contactsText}>{contactsText}</p>
        <YandexLocationMap className="figma-node node-equipment-rectangle_127-880-2075" title={"Rectangle 127 (880:2075)"} />
        <div className="figma-node node-equipment-rectangle_126-880-2076" title={"Rectangle 126 (880:2076)"} />
        <div
          className="figma-node node-equipment-frame_40-880-2077"
          title={"Frame 40 (880:2077)"}
          {...getButtonLikeProps(scrollToPageTop, { label: "Наверх" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-equipment-frame_40-880-2078" title={"Наверх (880:2078)"}>{"Наверх"}</p>
        </div>
        <div className="figma-node node-equipment-group_17-880-2079" title={"Group 17 (880:2079)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_17-880-2079-vec-d" src="/generated-assets/vectors/880_2079.png" alt={"Group 17"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_17-880-2079-vec-m" src="/generated-assets/vectors/880_1773.png" alt={"Group 17"} />
        </div>
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_1-880-2086" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 1 (880:2086)"} />
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_2-880-2087" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 2 (880:2087)"} />
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_3-880-2088" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 3 (880:2088)"} />
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_4-880-2089" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 4 (880:2089)"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_38-880-2090" title={"Vector 38 (880:2090)"} src="/generated-assets/vectors/880_2090.png" alt={"Vector 38"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_39-880-2091" title={"Vector 39 (880:2091)"} src="/generated-assets/vectors/880_2091.png" alt={"Vector 39"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_40-880-2092" title={"Vector 40 (880:2092)"} src="/generated-assets/vectors/880_2092.png" alt={"Vector 40"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_41-880-2093" title={"Vector 41 (880:2093)"} src="/generated-assets/vectors/880_2093.png" alt={"Vector 41"} />
        <div className="figma-node node-equipment-vector_48-880-2094" title={"Vector 48 (880:2094)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_48-880-2094-vec-d" src="/generated-assets/vectors/880_2094.png" alt={"Vector 48"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_48-880-2094-vec-m" src="/generated-assets/vectors/880_1535.png" alt={"Vector 48"} />
        </div>
        <div className="figma-node node-equipment-vector_49-880-2095" title={"Vector 49 (880:2095)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_49-880-2095-vec-d" src="/generated-assets/vectors/880_2095.png" alt={"Vector 49"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_49-880-2095-vec-m" src="/generated-assets/vectors/880_1541.png" alt={"Vector 49"} />
        </div>
        <div className="figma-node node-equipment-vector_50-880-2096" title={"Vector 50 (880:2096)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_50-880-2096-vec-d" src="/generated-assets/vectors/880_2096.png" alt={"Vector 50"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_50-880-2096-vec-m" src="/generated-assets/vectors/880_1540.png" alt={"Vector 50"} />
        </div>
        <div className="figma-node node-equipment-vector_52-880-2098" title={"Vector 52 (880:2098)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_52-880-2098-vec-d" src="/generated-assets/vectors/880_2098.png" alt={"Vector 52"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_52-880-2098-vec-m" src="/generated-assets/vectors/880_1462.png" alt={"Vector 52"} />
        </div>
        <div className="figma-node node-equipment-vector_53-880-2099" title={"Vector 53 (880:2099)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_53-880-2099-vec-d" src="/generated-assets/vectors/880_2099.png" alt={"Vector 53"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_53-880-2099-vec-m" src="/generated-assets/vectors/880_1536.png" alt={"Vector 53"} />
        </div>
        <div className="figma-node node-equipment-vector_54-880-2100" title={"Vector 54 (880:2100)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_54-880-2100-vec-d" src="/generated-assets/vectors/880_2100.png" alt={"Vector 54"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_54-880-2100-vec-m" src="/generated-assets/vectors/880_1537.png" alt={"Vector 54"} />
        </div>
        <div className="figma-node node-equipment-group_19-880-2101" title={"Group 19 (880:2101)"}>
          <div className="figma-node node-equipment-group_19-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-880-2102" title={"d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-Photoroom 1 (880:2102)"} />
          <div className="figma-node node-equipment-group_19-rectangle_159-880-2103" title={"Rectangle 159 (880:2103)"} />
        </div>
        <div className="figma-node node-equipment-vector_55-880-2104" title={"Vector 55 (880:2104)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_55-880-2104-vec-d" src="/generated-assets/vectors/880_2104.png" alt={"Vector 55"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_55-880-2104-vec-m" src="/generated-assets/vectors/880_1538.png" alt={"Vector 55"} />
        </div>
        <div className="figma-node node-equipment-vector_57-880-2105" title={"Vector 57 (880:2105)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_57-880-2105-vec-d" src="/generated-assets/vectors/880_2105.png" alt={"Vector 57"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_57-880-2105-vec-m" src="/generated-assets/vectors/880_1845.png" alt={"Vector 57"} />
        </div>
        <div className="figma-node node-equipment-vector_56-880-2106" title={"Vector 56 (880:2106)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_56-880-2106-vec-d" src="/generated-assets/vectors/880_2106.png" alt={"Vector 56"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_56-880-2106-vec-m" src="/generated-assets/vectors/880_1539.png" alt={"Vector 56"} />
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_60-880-2107" title={"Vector 60 (880:2107)"} src="/generated-assets/vectors/880_2107.png" alt={"Vector 60"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_59-880-2108" title={"Vector 59 (880:2108)"} src="/generated-assets/vectors/880_2108.png" alt={"Vector 59"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_58-880-2109" title={"Vector 58 (880:2109)"} src="/generated-assets/vectors/880_2109.png" alt={"Vector 58"} />
        <div className="figma-node node-equipment-group_27-880-2110" title={"Group 27 (880:2110)"}>
          <div className="figma-node node-equipment-group_27-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_2-880-2111" title={"d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-Photoroom 2 (880:2111)"} />
          <div className="figma-node node-equipment-group_27-rectangle_175-880-2112" title={"Rectangle 175 (880:2112)"} />
        </div>
        <div className="figma-node node-equipment-vector_61-880-2114" title={"Vector 61 (880:2114)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_61-880-2114-vec-d" src="/generated-assets/vectors/880_2114.png" alt={"Vector 61"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_61-880-2114-vec-m" src="/generated-assets/vectors/880_1851.png" alt={"Vector 61"} />
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_64-880-2115" title={"Vector 64 (880:2115)"} src="/generated-assets/vectors/880_2115.png" alt={"Vector 64"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_63-880-2116" title={"Vector 63 (880:2116)"} src="/generated-assets/vectors/880_2116.png" alt={"Vector 63"} />
        <div className="figma-node node-equipment--_2_1-880-2117" title={"схема 2 1 (880:2117)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-880-2117-vec-d" src="/generated-assets/vectors/880_2117.png" alt={"схема 2 1"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-880-2117-vec-m" src="/generated-assets/vectors/880_1593.png" alt={"схема 2 1"} />
        </div>
        <div className="figma-node node-equipment-rectangle_177-880-2292" title={"Rectangle 177 (880:2292)"} />
        <div className="figma-node node-equipment-rectangle_180-880-2293" title={"Rectangle 180 (880:2293)"} />
        <div className="figma-node node-equipment-rectangle_181-880-2294" title={"Rectangle 181 (880:2294)"} />
        <div className="figma-node node-equipment-rectangle_178-880-2295" title={"Rectangle 178 (880:2295)"} />
        <div className="figma-node node-equipment-rectangle_179-880-2296" title={"Rectangle 179 (880:2296)"} />
        <p className="figma-node node-equipment--_-_-_-_-_-_-880-2297" title={"Направленный выброс газовоздушной смеси в безопасную зону (880:2297)"}>{"Направленный выброс газовоздушной смеси в безопасную зону"}</p>
        <p className="figma-node node-equipment--_-_-_-880-2298" title={"Емкость с вытяжной системой (880:2298)"}>{"Емкость с вытяжной системой"}</p>
        <p className="figma-node node-equipment--_-_-_-880-2299" title={"Описание, подробнее раскрывающее заголовок (880:2299)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-equipment--_-_-_-_-880-2300" title={"Инструментальный вагон с комплексом ИВЭ (880:2300)"}>{"Инструментальный вагон \nс комплексом ИВЭ"}</p>
        <p className="figma-node node-equipment--_-_-_-880-2301" title={"Описание, подробнее раскрывающее заголовок (880:2301)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-equipment--_-_-_-880-2302" title={"Комплект обвязки устья скважины (880:2302)"}>{"Комплект обвязки устья скважины"}</p>
        <p className="figma-node node-equipment--_-_-_-880-2303" title={"Описание, подробнее раскрывающее заголовок (880:2303)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-equipment--_-880-2304" title={"жилой вагон (880:2304)"}>{"жилой вагон"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-880-2305" title={"Контроль загазованности по периметру для немедленного реагирования (880:2305)"}>{"Контроль загазованности по периметру для немедленного реагирования"}</p>
        <p className="figma-node node-equipment-880-2306" title={"Газоанализаторы (880:2306)"}>{"Газоанализаторы"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-880-2307" title={"Оборудование для работ после ГРП Оборудование для работ с применением верхнего силового привода Оборудование для спуска обсадных колонн в сложных условиях (880:2307)"}>{"Оборудование для работ после ГРП\n\nОборудование для работ с применением верхнего силового привода\n\nОборудование для спуска обсадных колонн в сложных условиях"}</p>
        <p className="figma-node node-equipment--_-_-880-2308" title={"Прорабатывающий роторный башмак (880:2308)"}>{"Прорабатывающий роторный башмак"}</p>
        <div className="figma-node node-equipment-group_23-880-2309" title={"Group 23 (880:2309)"}>
          <p className="figma-node node-equipment-group_23-880-2310" title={"Услуги (880:2310)"}>{"Услуги"}</p>
          <p className="figma-node node-equipment-group_23-880-2311" title={"Оборудование (880:2311)"}>{"Оборудование"}</p>
          <p className="figma-node node-equipment-group_23--_-880-2312" title={"О компании (880:2312)"}>{"О компании"}</p>
        </div>
        <div
          className="figma-node node-equipment-frame_30-880-2313"
          title={"Frame 30 (880:2313)"}
          {...getButtonLikeProps(handleContactClick, { label: "Связаться" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-equipment-frame_30-880-2314" title={"Связаться (880:2314)"}>{"Связаться"}</p>
        </div>
        <div
          className="figma-node node-equipment-menu-880-1465"
          title={"Menu (880:1465)"}
          {...getButtonLikeProps(handleMenuOpen, { label: "Открыть меню" })}
          style={{ cursor: "pointer" }}
        >
          <img loading="lazy" decoding="async" className="figma-node node-equipment-menu-vector_7-i880-1465-880-1275" title={"Vector 7 (I880:1465;880:1275)"} src="/generated-assets/vectors/I880_1465_880_1275.png" alt={"Vector 7"} />
          <img loading="lazy" decoding="async" className="figma-node node-equipment-menu-vector_8-i880-1465-880-1276" title={"Vector 8 (I880:1465;880:1276)"} src="/generated-assets/vectors/I880_1465_880_1276.png" alt={"Vector 8"} />
          <img loading="lazy" decoding="async" className="figma-node node-equipment-menu-vector_9-i880-1465-880-1277" title={"Vector 9 (I880:1465;880:1277)"} src="/generated-assets/vectors/I880_1465_880_1277.png" alt={"Vector 9"} />
        </div>
        <div className="figma-node node-equipment-rectangle_182-880-1486" title={"Rectangle 182 (880:1486)"} />
        <div className="figma-node node-equipment-subtract-880-1547" title={"Subtract (880:1547)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-subtract-880-1547-substrate" src="/generated-assets/table-3-substrate.png" alt={"Subtract"} />
        </div>
        <div className="figma-node node-equipment-group_26-880-1569" title={"Group 26 (880:1569)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_26-subtract-880-1570" title={"Subtract (880:1570)"} src="/generated-assets/vectors/880_1570.png" alt={"Subtract"} />
          <p className="figma-node node-equipment-group_26-880-1575" title={"оборудование (880:1575)"}>{"оборудование"}</p>
          <p className="figma-node node-equipment-group_26--_-880-1576" title={"Катушка герметизирующая (880:1576)"}>{"Катушка герметизирующая"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_89_l-4000_-880-1577" title={"Ведущая труба УБТ 89 L-4000 мм (880:1577)"}>{"Ведущая труба УБТ 89 L-4000 мм"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_l-8300_-880-1578" title={"Труба Бурильная Толстостенная(ТБТ) L-8300 мм (880:1578)"}>{"Труба Бурильная Толстостенная(ТБТ) L-8300 мм"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_l-2000_-880-1579" title={"Труба Бурильная Толстостенная(ТБТ) L-2000 мм (880:1579)"}>{"Труба Бурильная Толстостенная(ТБТ) L-2000 мм"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_89-150-880-1580" title={"Элеватор двухштропный ЭД 89-150 (880:1580)"}>{"Элеватор двухштропный ЭД 89-150 "}</p>
          <p className="figma-node node-equipment-group_26-120--_-_-_-880-1581" title={"120-тонный силовой гидравлический вертлюг (880:1581)"}>{"120-тонный силовой гидравлический вертлюг"}</p>
          <p className="figma-node node-equipment-group_26-1_-880-1582" title={"1 шт. (880:1582)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-11_-880-1583" title={"11 м (880:1583)"}>{"11 м"}</p>
          <p className="figma-node node-equipment-group_26-1_-880-1584" title={"1 шт. (880:1584)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-1_-880-1585" title={"1 шт. (880:1585)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-1_-880-1586" title={"1 шт. (880:1586)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-880-1587" title={"комплект (880:1587)"}>{"комплект"}</p>
        </div>
        <p className="figma-node node-equipment-880-1588" title={"спт (880:1588)"}>{"спт"}</p>
        <p className="figma-node node-equipment--_-_-880-1590" title={"параметры и значения (880:1590)"}>{"параметры и значения"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-880-1780" title={"Максимальный крутящий моменты, не менее, Нм (880:1780)"}>{"Максимальный крутящий моменты, не менее, Нм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-880-1781" title={"Внутренний диаметр кольца, не менее, мм (880:1781)"}>{"Внутренний диаметр кольца, не менее, мм"}</p>
        <p className="figma-node node-equipment--_-_-880-1782" title={"Способ монтажа колец (880:1782)"}>{"Способ монтажа колец"}</p>
        <p className="figma-node node-equipment--_-880-1783" title={"Тип смазки (880:1783)"}>{"Тип смазки"}</p>
        <p className="figma-node node-equipment-40000-880-1784" title={"40000 (880:1784)"}>{"40000"}</p>
        <p className="figma-node node-equipment-160-880-1785" title={"160 (880:1785)"}>{"160"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_60_-880-1786" title={"Монтаж инструментов, развивающим усилие не менее 60 КНхМ (880:1786)"}>{"Монтаж инструментов, развивающим усилие не менее 60 КНхМ"}</p>
        <p className="figma-node node-equipment-880-1787" title={"Специализированная (880:1787)"}>{"Специализированная"}</p>
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-880-1797" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 5 (880:1797)"} />
        <p className="figma-node node-equipment-880-1589" title={"спт (880:1589)"}>{"спт"}</p>
        <p className="figma-node node-equipment--_-_-_-880-1798" title={"Диаметр обсадной трубы, мм (880:1798)"}>{"Диаметр обсадной трубы, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-880-1799" title={"Диаметр ствола скважины, мм (880:1799)"}>{"Диаметр ствола скважины, мм"}</p>
        <p className="figma-node node-equipment--_-_---_-_-_-_-_-_-880-1800" title={"Наружный диаметр калибратора-турбализатора с учетом высоты вооружения/ допуск, мм (880:1800)"}>{"Наружный диаметр калибратора-турбализатора с учетом высоты вооружения/ допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_---_-_-_-_-_-_-880-1801" title={"Наружный диаметр калибратора-турбализатора с учетом высоты лопастей/ допуск, мм (880:1801)"}>{"Наружный диаметр калибратора-турбализатора с учетом высоты лопастей/ допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_---_-_-880-1802" title={"Внутренний диаметр калибратора-турбализатора/ допуск, мм (880:1802)"}>{"Внутренний диаметр калибратора-турбализатора/ допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_---_-_-880-1803" title={"Наружный диаметр по телу калибратора-турбализатора/допуск, мм (880:1803)"}>{"Наружный диаметр по телу калибратора-турбализатора/допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_215-9_220-7_-_-_-_-_2-880-1804" title={"Площадь проходного сечения в атрубе для ствола 215,9/220,7 мм, не менее, см 2 (880:1804)"}>{"Площадь проходного сечения в атрубе для ствола 215,9/220,7 мм, не менее, см 2"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-880-1805" title={"Удерживающее усилие стопорных винтов, не менее, кН (880:1805)"}>{"Удерживающее усилие стопорных винтов, не менее, кН "}</p>
        <p className="figma-node node-equipment--_-_-_-880-1806" title={"Длина, не более, мм (880:1806)"}>{"Длина, не более, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-880-1811" title={"Максимальный крутящий момент, не менее, Нм (880:1811)"}>{"Максимальный крутящий момент, не менее, Нм"}</p>
        <p className="figma-node node-equipment-177-8-880-1812" title={"177,8 (880:1812)"}>{"177,8"}</p>
        <p className="figma-node node-equipment-215-9-220-7-880-1813" title={"215,9…220,7 (880:1813)"}>{"215,9…220,7\r"}</p>
        <p className="figma-node node-equipment-208_-1-880-1814" title={"208/ (+1) (880:1814)"}>{"208/ (+1)"}</p>
        <p className="figma-node node-equipment-205_-1-880-1815" title={"205/(+1) (880:1815)"}>{"205/(+1)"}</p>
        <p className="figma-node node-equipment-181-5_-_-0-5-880-1816" title={"181.5 (+/-0,5) (880:1816)"}>{"181.5 (+/-0,5)"}</p>
        <p className="figma-node node-equipment-192-_-0-5-880-1817" title={"192(+/-0,5) (880:1817)"}>{"192(+/-0,5)\r"}</p>
        <p className="figma-node node-equipment-55_71-880-1818" title={"55/71 (880:1818)"}>{"55/71\r"}</p>
        <p className="figma-node node-equipment-60-880-1819" title={"60 (880:1819)"}>{"60"}</p>
        <p className="figma-node node-equipment-250-880-1820" title={"250 (880:1820)"}>{"250"}</p>
        <p className="figma-node node-equipment-40000-880-1821" title={"40000 (880:1821)"}>{"40000"}</p>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_130-880-1837" title={"Vector 130 (880:1837)"} src="/generated-assets/vectors/880_1837.png" alt={"Vector 130"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_131-880-1838" title={"Vector 131 (880:1838)"} src="/generated-assets/vectors/880_1838.png" alt={"Vector 131"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_132-880-1839" title={"Vector 132 (880:1839)"} src="/generated-assets/vectors/880_1839.png" alt={"Vector 132"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_133-880-1840" title={"Vector 133 (880:1840)"} src="/generated-assets/vectors/880_1840.png" alt={"Vector 133"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_134-880-1841" title={"Vector 134 (880:1841)"} src="/generated-assets/vectors/880_1841.png" alt={"Vector 134"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_135-880-1842" title={"Vector 135 (880:1842)"} src="/generated-assets/vectors/880_1842.png" alt={"Vector 135"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_138-880-1843" title={"Vector 138 (880:1843)"} src="/generated-assets/vectors/880_1843.png" alt={"Vector 138"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_139-880-1844" title={"Vector 139 (880:1844)"} src="/generated-assets/vectors/880_1844.png" alt={"Vector 139"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_136-880-1846" title={"Vector 136 (880:1846)"} src="/generated-assets/vectors/880_1846.png" alt={"Vector 136"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_137-880-1847" title={"Vector 137 (880:1847)"} src="/generated-assets/vectors/880_1847.png" alt={"Vector 137"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_140-880-1852" title={"Vector 140 (880:1852)"} src="/generated-assets/vectors/880_1852.png" alt={"Vector 140"} />
        <div
          className="figma-node node-equipment-logo-880-2315"
          title={"logo (880:2315)"}
          {...getButtonLikeProps(navigateToBrandPage, { label: "На главную" })}
          style={{ cursor: "pointer" }}
        >
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-logo-880-2315-vec-d" src="/generated-assets/vectors/880_2315.png" alt={"logo"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-logo-880-2315-vec-m" src="/generated-assets/vectors/880_1853.png" alt={"logo"} />
        </div>
        <div className="figma-node node-equipment-group_41-880-2341" title={"Group 41 (880:2341)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_41-880-2341-vec-d" src="/generated-assets/vectors/880_2341.png" alt={"Group 41"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_41-880-2341-vec-m" src="/generated-assets/vectors/880_1879.png" alt={"Group 41"} />
        </div>
        </div>
      </main>
      <MobileDrawerMenu isOpen={menuOpen} onClose={handleMenuClose} />
    </>
  );
}
