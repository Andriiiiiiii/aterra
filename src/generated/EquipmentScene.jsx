import { useRef } from "react";
import { useCmsContent } from "../cms/CmsContentContext";
import { formatContactsText } from "../cms/cmsAdapters";
import { getButtonLikeProps, scrollToPageTop } from "../components/navigation/navigationUtils";
import YandexLocationMap from "../components/maps/YandexLocationMap";
import ContactBackdrop from "../components/contacts/ContactBackdrop";
import useFigmaScale from "../hooks/useFigmaScale";
import "./equipmentscene.css";
import SiteHeader from "./SiteHeader";

export default function EquipmentScene() {
  const rootRef = useRef(null);
  const { contacts } = useCmsContent();
  const contactsText = formatContactsText(contacts);

  useFigmaScale(rootRef);

  return (
    <main className="figma-page">
      <div ref={rootRef} data-figma-mode="desktop" className="figma-root figma-node figma-equipment-root scene-root-850-1110" title={"equipment (850:1110)"}>
        <SiteHeader />
        <ContactBackdrop className="node-equipment-image_41-850-1111" title="image 41 (850:1111)" />
        <div className="figma-node node-equipment-mask_group-850-1114" title={"Mask group (850:1114)"}>
          <div className="figma-node node-equipment-mask_group---8_1-850-1116" title={"земля-8 1 (850:1116)"} />
        </div>
        <div className="figma-node node-equipment-photo_2026-04-10_12-04-50-photoroom_1-850-710" title={"photo_2026-04-10_12-04-50-Photoroom 1 (850:710)"} />
        <div className="figma-node node-equipment-photo_2026-04-10_12-04-50_1-850-711" title={"photo_2026-04-10_12-04-50 1 (850:711)"} />
        <div className="figma-node node-equipment-rectangle_111-850-712" title={"Rectangle 111 (850:712)"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_7-850-1127" title={"Vector 7 (850:1127)"} src="/generated-assets/vectors/850_1127.png" alt={"Vector 7"} />
        <div className="figma-node node-equipment-group_18-850-1128" title={"Group 18 (850:1128)"}>
          <div className="figma-node node-equipment-group_18-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-850-1129" title={"accdee97-2d0b-402d-8b8a-a52e2f062d76-Photoroom 1 (850:1129)"} />
          <div className="figma-node node-equipment-group_18-rectangle_174-850-1130" title={"Rectangle 174 (850:1130)"} />
        </div>
        <div className="figma-node node-equipment-rectangle_170-850-1131" title={"Rectangle 170 (850:1131)"} />
        <div className="figma-node figma-hero-divider figma-hero-divider-equipment-2" aria-hidden="true" />
        <div className="figma-node figma-hero-divider figma-hero-divider-equipment" aria-hidden="true" />
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-850-1145" title={"Оборудование для спуска обсадных колонн в сложных условиях (850:1145)"}>{"Оборудование для спуска обсадных колонн в сложных условиях"}</p>
        <p className="figma-node node-equipment--114_---178_-850-1147" title={"Ø114 мм-Ø178 мм (850:1147)"}>{"Ø114 мм-Ø178 мм"}</p>
        <p className="figma-node node-equipment--30_-850-1148" title={"Ø30 мм (850:1148)"}>{"Ø30 мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-850-1152" title={"Специализированный комплект для повышения успешности спуска и цементирования обсадных колонн, в том числе диаметром 178 мм (850:1152)"}>{"Специализированный комплект для повышения успешности спуска \nи цементирования обсадных колонн, в том числе диаметром 178 мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-850-1153" title={"Устранение осложнений и улучшение цементирования. (850:1153)"}>{"Устранение осложнений и улучшение цементирования."}</p>
        <p className="figma-node node-equipment--_-_-_-850-1154" title={"Повышение надежности резьбовых соединений (850:1154)"}>{"Повышение надежности резьбовых соединений"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-850-1155" title={"Вырезка окна в обсадной колонне за один рейс (850:1155)"}>{"Вырезка окна в обсадной колонне за один рейс"}</p>
        <p className="figma-node node-equipment--_-_-_-_-850-1156" title={"Установка клина в любом направлении. (850:1156)"}>{"Установка клина в любом направлении."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-850-1157" title={"Надежное крепление в любых зенитных углах. (850:1157)"}>{"Надежное крепление в любых зенитных углах."}</p>
        <p className="figma-node node-equipment--_-_-30_-_-_-_-850-1158" title={"Гидравлический канал Ø30 мм — исключает шламование. (850:1158)"}>{"Гидравлический канал Ø30 мм — исключает шламование."}</p>
        <p className="figma-node node-equipment--_-_6_-_-_-_-_-_-850-1159" title={"Посадка при 6 МПа — не требует герметичности колонны. (850:1159)"}>{"Посадка при 6 МПа — не требует герметичности колонны."}</p>
        <p className="figma-node node-equipment--_-_-_3-5_-_-_-_-850-1160" title={"Размер окна на 3-5 мм больше диаметра райбера. (850:1160)"}>{"Размер окна на 3-5 мм больше диаметра райбера."}</p>
        <p className="figma-node node-equipment--_-_-850-1186" title={"Диаметр обсадных колонн (850:1186)"}>{"Диаметр обсадных колонн"}</p>
        <p className="figma-node node-equipment--_-850-1187" title={"Гидравлический канал (850:1187)"}>{"Гидравлический канал "}</p>
        <p className="figma-node node-equipment--_-_-----_-850-1193" title={"Технология КФРГ (Клин-Фреза-Райбер Гидравлический) (850:1193)"}>{"Технология КФРГ (Клин-Фреза-Райбер Гидравлический)"}</p>
        <p className="figma-node node-equipment--_-850-1194" title={"Моментоповышающие кольца (850:1194)"}>{"Моментоповышающие кольца"}</p>
        <p className="figma-node node-equipment-850-1195" title={"Калибратор-турбулизатор (850:1195)"}>{"Калибратор-турбулизатор"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-850-1196" title={"Обратный клапан с седлом и цементировочная пробка (850:1196)"}>{"Обратный клапан с седлом и цементировочная пробка"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-850-1199" title={"Повышение прочности и сопротивления кручению стандартных соединений. (850:1199)"}>{"Повышение прочности и сопротивления кручению стандартных соединений."}</p>
        <p className="figma-node node-equipment--_-_-_-_-850-1200" title={"Обеспечение гладкой внутренней поверхности колонны. (850:1200)"}>{"Обеспечение гладкой внутренней поверхности колонны."}</p>
        <p className="figma-node node-equipment--_-_-_-850-1201" title={"Устраняет сужения, обвалы, уступы. (850:1201)"}>{"Устраняет сужения, обвалы, уступы."}</p>
        <p className="figma-node node-equipment--_-_-_-850-1202" title={"Устраняет сужения, обвалы, уступы. (850:1202)"}>{"Устраняет сужения, обвалы, уступы."}</p>
        <p className="figma-node node-equipment--_-_-_-850-1203" title={"Устраняет сужения, обвалы, уступы. (850:1203)"}>{"Устраняет сужения, обвалы, уступы."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-850-1204" title={"Исключает необходимость подъёма обсадной колонны для проработки проблемных участков ствола скважины (850:1204)"}>{"Исключает необходимость подъёма обсадной колонны для\rпроработки проблемных участков ствола скважины "}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-850-1205" title={"Исключает необходимость подъёма обсадной колонны для проработки проблемных участков ствола скважины (850:1205)"}>{"Исключает необходимость подъёма обсадной колонны для\rпроработки проблемных участков ствола скважины "}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-850-1206" title={"Исключает необходимость подъёма обсадной колонны для проработки проблемных участков ствола скважины (850:1206)"}>{"Исключает необходимость подъёма обсадной колонны для\rпроработки проблемных участков ствола скважины "}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-850-1207" title={"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока. (850:1207)"}>{"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока."}</p>
        <p className="figma-node node-equipment--_-850-1208" title={"Ребра турбулизатора (850:1208)"}>{"Ребра турбулизатора"}</p>
        <p className="figma-node node-equipment--_-850-1209" title={"Режущие элементы (850:1209)"}>{"Режущие элементы"}</p>
        <p className="figma-node node-equipment--_-850-1210" title={"Промывочные отверстия (850:1210)"}>{"Промывочные\nотверстия"}</p>
        <p className="figma-node node-equipment--_-_-850-1211" title={"Легко разбуриваемое направление (850:1211)"}>{"Легко разбуриваемое\nнаправление"}</p>
        <p className="figma-node node-equipment--_-_-_-_-850-1212" title={"Посадочное седло для продавочной пробки (850:1212)"}>{"Посадочное седло\nдля продавочной пробки"}</p>
        <p className="figma-node node-equipment-850-1213" title={"Манжета (850:1213)"}>{"Манжета"}</p>
        <p className="figma-node node-equipment--_-_-850-1214" title={"Шток, запирающий клапан (850:1214)"}>{"Шток, запирающий клапан"}</p>
        <p className="figma-node node-equipment--_-850-1215" title={"Режущие элементы (850:1215)"}>{"Режущие элементы"}</p>
        <p className="figma-node node-equipment-850-1216" title={"Калибр-турбулизатор (850:1216)"}>{"Калибр-турбулизатор"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-850-1217" title={"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока. (850:1217)"}>{"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-850-1218" title={"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока. (850:1218)"}>{"Улучшает вытеснение бурового раствора тампонажным за счет турбулизации потока."}</p>
        <p className="figma-node node-equipment--_-_-_-850-1219" title={"Надежная фиксация при спуске (850:1219)"}>{"Надежная фиксация при спуске"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-850-1220" title={"По шаблону определяется требуемая ширина моментоповышающего кольца. Резьба очищается и смазывается специализированной смазкой. (850:1220)"}>{"По шаблону определяется требуемая ширина моментоповышающего\r\nкольца. Резьба очищается и смазывается специализированной смазкой."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-850-1221" title={"Созданием требуемого осевого усилия осуществляется установка моментоповышающего кольца в соединительную муфту обсадной трубы. (850:1221)"}>{"Созданием требуемого осевого усилия осуществляется установка\r\nмоментоповышающего кольца в соединительную муфту обсадной\r\nтрубы."}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-850-1222" title={"В муфту помещается выбранное по шаблону моментоповышающее кольцо. На присоединительной резьбе муфты крепится установочный инструмент. (850:1222)"}>{"В муфту помещается выбранное по шаблону моментоповышающее кольцо.\r\nНа присоединительной резьбе муфты крепится "}<span style={{ color: "rgb(246, 129, 13)" }}>{"установочный инструмент."}</span></p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-850-1223" title={"По шаблону определяется правильность установки в муфте моментоповышающего кольца. (850:1223)"}>{"По шаблону определяется правильность установки в муфте\r\n"}<span style={{ color: "rgb(246, 129, 13)" }}>{"моментоповышающего кольца."}</span></p>
        <p className="figma-node node-equipment--_-850-1224" title={"Повышение прочности (850:1224)"}>{"Повышение прочности"}</p>
        <p className="figma-node node-equipment--_-_-850-1225" title={"Гладкая поверхность колонны (850:1225)"}>{"Гладкая поверхность колонны"}</p>
        <p className="figma-node node-equipment--_-850-1226" title={"Устранение осложнений (850:1226)"}>{"Устранение осложнений"}</p>
        <p className="figma-node node-equipment--_-850-1227" title={"Устранение осложнений (850:1227)"}>{"Устранение осложнений"}</p>
        <p className="figma-node node-equipment--_-850-1228" title={"Устранение осложнений (850:1228)"}>{"Устранение осложнений"}</p>
        <p className="figma-node node-equipment--_-_-850-1229" title={"Исключение подъема колонны (850:1229)"}>{"Исключение подъема колонны"}</p>
        <p className="figma-node node-equipment--_-_-850-1230" title={"Исключение подъема колонны (850:1230)"}>{"Исключение подъема колонны"}</p>
        <p className="figma-node node-equipment--_-_-850-1231" title={"Исключение подъема колонны (850:1231)"}>{"Исключение подъема колонны"}</p>
        <p className="figma-node node-equipment--_-_-850-1232" title={"Вытеснение бурового раствора (850:1232)"}>{"Вытеснение бурового раствора"}</p>
        <p className="figma-node node-equipment--_-_-850-1233" title={"Вытеснение бурового раствора (850:1233)"}>{"Вытеснение бурового раствора"}</p>
        <p className="figma-node node-equipment--_-_-850-1234" title={"Вытеснение бурового раствора (850:1234)"}>{"Вытеснение бурового раствора"}</p>
        <p className="figma-node node-equipment--_-_-850-1235" title={"Фиксация при спуске (850:1235)"}>{"Фиксация при спуске"}</p>
        <p className="figma-node node-equipment--_-_-850-1236" title={"монтаж моментоповышающих колец (850:1236)"}>{"монтаж моментоповышающих колец"}</p>
        <div className="figma-node node-equipment-group_15-850-1240" title={"Group 15 (850:1240)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_15-subtract-850-1241" title={"Subtract (850:1241)"} src="/generated-assets/vectors/850_1241.png" alt={"Subtract"} />
          <p className="figma-node node-equipment-group_15--_-_-850-1246" title={"параметры и значения (850:1246)"}>{"параметры и значения"}</p>
          <p className="figma-node node-equipment-group_15--_-_-_-_-_-850-1247" title={"Максимальный крутящий моменты, не менее, Нм (850:1247)"}>{"Максимальный крутящий моменты, не менее, Нм"}</p>
          <p className="figma-node node-equipment-group_15--_-_-_-_-_-850-1248" title={"Внутренний диаметр кольца, не менее, мм (850:1248)"}>{"Внутренний диаметр кольца, не менее, мм"}</p>
          <p className="figma-node node-equipment-group_15--_-_-850-1249" title={"Способ монтажа колец (850:1249)"}>{"Способ монтажа колец"}</p>
          <p className="figma-node node-equipment-group_15--_-850-1250" title={"Тип смазки (850:1250)"}>{"Тип смазки"}</p>
          <p className="figma-node node-equipment-group_15-40000-850-1251" title={"40000 (850:1251)"}>{"40000"}</p>
          <p className="figma-node node-equipment-group_15-160-850-1252" title={"160 (850:1252)"}>{"160"}</p>
          <p className="figma-node node-equipment-group_15--_-_-_-_-_-_60_-850-1253" title={"Монтаж инструментов, развивающим усилие не менее 60 КНхМ (850:1253)"}>{"Монтаж инструментов, развивающим усилие не менее 60 КНхМ"}</p>
          <p className="figma-node node-equipment-group_15-850-1254" title={"Специализированная (850:1254)"}>{"Специализированная"}</p>
        </div>
        <div className="figma-node node-equipment-group_16-850-1255" title={"Group 16 (850:1255)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_16-subtract-850-1256" title={"Subtract (850:1256)"} src="/generated-assets/vectors/850_1256.png" alt={"Subtract"} />
          <p className="figma-node node-equipment-group_16--_-_-850-1261" title={"параметры и значения (850:1261)"}>{"параметры и значения"}</p>
          <p className="figma-node node-equipment-group_16--_-_-_-850-1262" title={"Диаметр обсадной трубы, мм (850:1262)"}>{"Диаметр обсадной трубы, мм"}</p>
          <p className="figma-node node-equipment-group_16--_-_-_-850-1263" title={"Диаметр ствола скважины, мм (850:1263)"}>{"Диаметр ствола скважины, мм"}</p>
          <p className="figma-node node-equipment-group_16--_-_---_-_-_-_-_-_-850-1264" title={"Наружный диаметр калибратора-турбализатора с учетом высоты вооружения/ допуск, мм (850:1264)"}>{"Наружный диаметр калибратора-турбализатора с учетом высоты вооружения/ допуск, мм"}</p>
          <p className="figma-node node-equipment-group_16--_-_---_-_-_-_-_-_-850-1265" title={"Наружный диаметр калибратора-турбализатора с учетом высоты лопастей/ допуск, мм (850:1265)"}>{"Наружный диаметр калибратора-турбализатора с учетом высоты лопастей/ допуск, мм"}</p>
          <p className="figma-node node-equipment-group_16--_-_---_-_-850-1266" title={"Внутренний диаметр калибратора-турбализатора/ допуск, мм (850:1266)"}>{"Внутренний диаметр калибратора-турбализатора/ допуск, мм"}</p>
          <p className="figma-node node-equipment-group_16--_-_-_-_---_-_-850-1267" title={"Наружный диаметр по телу калибратора-турбализатора/допуск, мм (850:1267)"}>{"Наружный диаметр по телу калибратора-турбализатора/допуск, мм"}</p>
          <p className="figma-node node-equipment-group_16--_-_-_-_-_-_-_215-9_220-7_-_-_-_-_2-850-1268" title={"Площадь проходного сечения в атрубе для ствола 215,9/220,7 мм, не менее, см 2 (850:1268)"}>{"Площадь проходного сечения в атрубе для ствола 215,9/220,7 мм, не менее, см 2"}</p>
          <p className="figma-node node-equipment-group_16--_-_-_-_-_-_-850-1269" title={"Удерживающее усилие стопорных винтов, не менее, кН (850:1269)"}>{"Удерживающее усилие стопорных винтов, не менее, кН "}</p>
          <p className="figma-node node-equipment-group_16--_-_-_-850-1270" title={"Длина, не более, мм (850:1270)"}>{"Длина, не более, мм"}</p>
          <p className="figma-node node-equipment-group_16--_-_-_-_-_-850-1271" title={"Максимальный крутящий момент, не менее, Нм (850:1271)"}>{"Максимальный крутящий момент, не менее, Нм"}</p>
          <p className="figma-node node-equipment-group_16-177-8-850-1272" title={"177,8 (850:1272)"}>{"177,8"}</p>
          <p className="figma-node node-equipment-group_16-215-9-220-7-850-1273" title={"215,9…220,7 (850:1273)"}>{"215,9…220,7\r"}</p>
          <p className="figma-node node-equipment-group_16-208_-1-850-1274" title={"208/ (+1) (850:1274)"}>{"208/ (+1)"}</p>
          <p className="figma-node node-equipment-group_16-205_-1-850-1275" title={"205/(+1) (850:1275)"}>{"205/(+1)"}</p>
          <p className="figma-node node-equipment-group_16-181-5_-_-0-5-850-1276" title={"181.5 (+/-0,5) (850:1276)"}>{"181.5 (+/-0,5)"}</p>
          <p className="figma-node node-equipment-group_16-192-_-0-5-850-1277" title={"192(+/-0,5) (850:1277)"}>{"192(+/-0,5)\r"}</p>
          <p className="figma-node node-equipment-group_16-55_71-850-1278" title={"55/71 (850:1278)"}>{"55/71\r"}</p>
          <p className="figma-node node-equipment-group_16-60-850-1279" title={"60 (850:1279)"}>{"60"}</p>
          <p className="figma-node node-equipment-group_16-250-850-1280" title={"250 (850:1280)"}>{"250"}</p>
          <p className="figma-node node-equipment-group_16-40000-850-1281" title={"40000 (850:1281)"}>{"40000"}</p>
        </div>
        <p className="figma-node node-equipment-850-1282" title={"Контакты (850:1282)"}>{"Контакты"}</p>
        <p className="figma-node node-equipment--79999999999_email-mail-ru_-tg12345_-_---_-_12-850-1283" title={contactsText}>{contactsText}</p>
        <YandexLocationMap className="figma-node node-equipment-rectangle_127-850-1284" title={"Rectangle 127 (850:1284)"} />
        <div className="figma-node node-equipment-rectangle_126-850-1285" title={"Rectangle 126 (850:1285)"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_12-850-1286" title={"Vector 12 (850:1286)"} src="/generated-assets/vectors/850_1286.png" alt={"Vector 12"} />
        <p className="figma-node node-equipment-850-1287" title={"АТЕРРА (850:1287)"}>{"АТЕРРА"}</p>
        <div
          className="figma-node node-equipment-frame_40-850-1288"
          title={"Frame 40 (850:1288)"}
          {...getButtonLikeProps(scrollToPageTop, { label: "Наверх" })}
          style={{ cursor: "pointer" }}
        >
          <p className="figma-node node-equipment-frame_40-850-1289" title={"Наверх (850:1289)"}>{"Наверх"}</p>
        </div>
        <div className="figma-node node-equipment-group_17-850-1290" title={"Group 17 (850:1290)"}>
          <div className="figma-node node-equipment-group_17-vector_37-850-1291" title={"Vector 37 (850:1291)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_17-vector_37-850-1291-vec-d" src="/generated-assets/vectors/850_1291.png" alt={"Vector 37"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_17-vector_37-850-1291-vec-m" src="/generated-assets/vectors/850_1035.png" alt={"Vector 37"} />
          </div>
          <div className="figma-node node-equipment-group_17-ellipse_1-850-1292" title={"Ellipse 1 (850:1292)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_17-ellipse_1-850-1292-vec-d" src="/generated-assets/vectors/850_1292.png" alt={"Ellipse 1"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_17-ellipse_1-850-1292-vec-m" src="/generated-assets/vectors/850_1036.png" alt={"Ellipse 1"} />
          </div>
          <div className="figma-node node-equipment-group_17-ellipse_2-850-1293" title={"Ellipse 2 (850:1293)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_17-ellipse_2-850-1293-vec-d" src="/generated-assets/vectors/850_1293.png" alt={"Ellipse 2"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_17-ellipse_2-850-1293-vec-m" src="/generated-assets/vectors/850_1037.png" alt={"Ellipse 2"} />
          </div>
          <div className="figma-node node-equipment-group_17-ellipse_3-850-1294" title={"Ellipse 3 (850:1294)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_17-ellipse_3-850-1294-vec-d" src="/generated-assets/vectors/850_1294.png" alt={"Ellipse 3"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_17-ellipse_3-850-1294-vec-m" src="/generated-assets/vectors/850_1038.png" alt={"Ellipse 3"} />
          </div>
          <div className="figma-node node-equipment-group_17-ellipse_4-850-1295" title={"Ellipse 4 (850:1295)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_17-ellipse_4-850-1295-vec-d" src="/generated-assets/vectors/850_1295.png" alt={"Ellipse 4"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_17-ellipse_4-850-1295-vec-m" src="/generated-assets/vectors/850_1039.png" alt={"Ellipse 4"} />
          </div>
          <div className="figma-node node-equipment-group_17-ellipse_5-850-1296" title={"Ellipse 5 (850:1296)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-group_17-ellipse_5-850-1296-vec-d" src="/generated-assets/vectors/850_1296.png" alt={"Ellipse 5"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-group_17-ellipse_5-850-1296-vec-m" src="/generated-assets/vectors/850_1040.png" alt={"Ellipse 5"} />
          </div>
        </div>
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_1-850-1297" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 1 (850:1297)"} />
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_2-850-1298" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 2 (850:1298)"} />
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_3-850-1299" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 3 (850:1299)"} />
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_4-850-1300" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 4 (850:1300)"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_38-850-1301" title={"Vector 38 (850:1301)"} src="/generated-assets/vectors/850_1301.png" alt={"Vector 38"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_39-850-1302" title={"Vector 39 (850:1302)"} src="/generated-assets/vectors/850_1302.png" alt={"Vector 39"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_40-850-1303" title={"Vector 40 (850:1303)"} src="/generated-assets/vectors/850_1303.png" alt={"Vector 40"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_41-850-1304" title={"Vector 41 (850:1304)"} src="/generated-assets/vectors/850_1304.png" alt={"Vector 41"} />
        <div className="figma-node node-equipment-group_100-853-1531" title={"Group 100 (853:1531)"}>
          <div className="figma-node node-equipment-group_100-photo_2026-04-10_12-04-50-photoroom_1-850-1112" title={"photo_2026-04-10_12-04-50-Photoroom 1 (850:1112)"} />
          <p className="figma-node node-equipment-group_100--_-_-_-_-_-_-_-850-1144" title={"Оборудование для работ с применением верхнего силового привода (850:1144)"}>{"Оборудование для работ с применением верхнего силового привода"}</p>
          <p className="figma-node node-equipment-group_100-120_-850-1146" title={"120 т (850:1146)"}>{"120 т"}</p>
          <p className="figma-node node-equipment-group_100--_-_-_-_-_-_logan_-_-_-_-_-850-1150" title={"Высокопроизводительное решение на базе силового привода LOGAN для капитального ремонта и бурения (850:1150)"}>{"Высокопроизводительное решение на базе силового привода LOGAN для капитального ремонта и бурения"}</p>
          <p className="figma-node node-equipment-group_100-850-1185" title={"Грузоподъемность (850:1185)"}>{"Грузоподъемность"}</p>
          <p className="figma-node node-equipment-group_100--_-_-_-_-_-850-1188" title={"Передача вращения БК, зарезка боковых стволов (850:1188)"}>{"Передача вращения БК, зарезка боковых стволов"}</p>
          <p className="figma-node node-equipment-group_100--_-_-_-_-850-1189" title={"Высокая мобильность на бортовой СПТ (850:1189)"}>{" Высокая мобильность на бортовой СПТ"}</p>
          <p className="figma-node node-equipment-group_100--_-_-_-_-_logan_120_-850-1191" title={"Комплекс с Верхним Силовым Приводом LOGAN 120 т (850:1191)"}>{"Комплекс с Верхним Силовым Приводом LOGAN 120 т"}</p>
          <p className="figma-node node-equipment-group_100-850-1197" title={"Назначение (850:1197)"}>{"Назначение"}</p>
          <p className="figma-node node-equipment-group_100--_-850-1238" title={"ключевое преимущество (850:1238)"}>{"ключевое преимущество"}</p>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_100-vector_48-850-1305" title={"Vector 48 (850:1305)"} src="/generated-assets/vectors/850_1305.png" alt={"Vector 48"} />
        </div>
        <div className="figma-node node-equipment-vector_50-850-1307" title={"Vector 50 (850:1307)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_50-850-1307-vec-d" src="/generated-assets/vectors/850_1307.png" alt={"Vector 50"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_50-850-1307-vec-m" src="/generated-assets/vectors/850_801.png" alt={"Vector 50"} />
        </div>
        <div className="figma-node node-equipment-vector_51-850-1308" title={"Vector 51 (850:1308)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_51-850-1308-vec-d" src="/generated-assets/vectors/850_1308.png" alt={"Vector 51"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_51-850-1308-vec-m" src="/generated-assets/vectors/850_714.png" alt={"Vector 51"} />
        </div>
        <div className="figma-node node-equipment-vector_52-850-1309" title={"Vector 52 (850:1309)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_52-850-1309-vec-d" src="/generated-assets/vectors/850_1309.png" alt={"Vector 52"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_52-850-1309-vec-m" src="/generated-assets/vectors/850_716.png" alt={"Vector 52"} />
        </div>

        <p className="figma-node node-equipment-850-729" title={"оборудование (850:729)"}>{"оборудование"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-850-730" title={"Специализированное оборудование и технологии для снижения пластового давления, спуска обсадных колонн и зарезки боковых стволов (850:730)"}>{"Специализированное оборудование и технологии для снижения пластового давления, спуска обсадных колонн и зарезки боковых стволов"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-850-731" title={"Автоматизированные решения для снижения давления до проектных значений с гарантией безопасности персонала и окружающей среды (850:731)"}>{"Автоматизированные решения для снижения давления до проектных значений с гарантией безопасности персонала и окружающей среды"}</p>
        <p className="figma-node node-equipment--_-_-_-_-850-732" title={"Оборудование для работ после ГРП (850:732)"}>{"Оборудование для работ после ГРП"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-850-733" title={"Оборудование для работ с применением верхнего силового привода (850:733)"}>{"Оборудование для работ с применением верхнего силового привода"}</p>
        <p className="figma-node node-equipment-120_-850-735" title={"120 Т (850:735)"}>{"120 Т"}</p>
        <div className="figma-node node-equipment-rectangle_177-850-736" title={"Rectangle 177 (850:736)"} />
        <p className="figma-node node-equipment--_-_-850-737" title={"Ключевые компоненты системы (850:737)"}>{"Ключевые компоненты системы"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_logan_120_-850-738" title={"Комплекс с Верхним Силовым Приводом LOGAN 120 т (850:738)"}>{"Комплекс с Верхним Силовым Приводом LOGAN 120 т"}</p>
        <div className="figma-node node-equipment-vector_53-850-1310" title={"Vector 53 (850:1310)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_53-850-1310-vec-d" src="/generated-assets/vectors/850_1310.png" alt={"Vector 53"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_53-850-1310-vec-m" src="/generated-assets/vectors/850_797.png" alt={"Vector 53"} />
        </div>
        <div className="figma-node node-equipment-vector_54-850-1311" title={"Vector 54 (850:1311)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_54-850-1311-vec-d" src="/generated-assets/vectors/850_1311.png" alt={"Vector 54"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_54-850-1311-vec-m" src="/generated-assets/vectors/850_798.png" alt={"Vector 54"} />
          <div className="node-equipment-vector_54-850-1311-gradient" aria-hidden="true" />
        </div>
        <div className="figma-node node-equipment-group_19-850-1312" title={"Group 19 (850:1312)"}>
          <div className="figma-node node-equipment-group_19-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-850-1313" title={"d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-Photoroom 1 (850:1313)"} />
          <div className="figma-node node-equipment-group_19-rectangle_159-850-1314" title={"Rectangle 159 (850:1314)"} />
        </div>
        <div className="figma-node node-equipment-vector_55-850-1315" title={"Vector 55 (850:1315)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_55-850-1315-vec-d" src="/generated-assets/vectors/850_1315.png" alt={"Vector 55"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_55-850-1315-vec-m" src="/generated-assets/vectors/850_799.png" alt={"Vector 55"} />
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_57-850-1316" title={"Vector 57 (850:1316)"} src="/generated-assets/vectors/850_1316.png" alt={"Vector 57"} />
        <div className="figma-node node-equipment-vector_56-850-1317" title={"Vector 56 (850:1317)"}>
          <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment-vector_56-850-1317-vec-d" src="/generated-assets/vectors/850_1317.png" alt={"Vector 56"} />
          <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment-vector_56-850-1317-vec-m" src="/generated-assets/vectors/850_800.png" alt={"Vector 56"} />
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_60-850-1318" title={"Vector 60 (850:1318)"} src="/generated-assets/vectors/850_1318.png" alt={"Vector 60"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_59-850-1319" title={"Vector 59 (850:1319)"} src="/generated-assets/vectors/850_1319.png" alt={"Vector 59"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_58-850-1320" title={"Vector 58 (850:1320)"} src="/generated-assets/vectors/850_1320.png" alt={"Vector 58"} />
        <div className="figma-node node-equipment-group_27-850-1321" title={"Group 27 (850:1321)"}>
          <div className="figma-node node-equipment-group_27-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_2-850-1322" title={"d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-Photoroom 2 (850:1322)"} />
          <div className="figma-node node-equipment-group_27-rectangle_175-850-1323" title={"Rectangle 175 (850:1323)"} />
          <div className="figma-node node-equipment-group_27-rectangle_176-850-1324" title={"Rectangle 176 (850:1324)"} />
        </div>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_61-850-1325" title={"Vector 61 (850:1325)"} src="/generated-assets/vectors/850_1325.png" alt={"Vector 61"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_64-850-1326" title={"Vector 64 (850:1326)"} src="/generated-assets/vectors/850_1326.png" alt={"Vector 64"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_63-850-1327" title={"Vector 63 (850:1327)"} src="/generated-assets/vectors/850_1327.png" alt={"Vector 63"} />
        <div className="figma-node node-equipment--_2_1-850-1328" title={"схема 2 1 (850:1328)"}>
          <div className="figma-node node-equipment--_2_1-vector-850-1329" title={"Vector (850:1329)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1329-vec-d" src="/generated-assets/vectors/850_1329.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1329-vec-m" src="/generated-assets/vectors/850_855.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1330" title={"Vector (850:1330)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1330-vec-d" src="/generated-assets/vectors/850_1330.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1330-vec-m" src="/generated-assets/vectors/850_856.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1331" title={"Vector (850:1331)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1331-vec-d" src="/generated-assets/vectors/850_1331.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1331-vec-m" src="/generated-assets/vectors/850_857.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1332" title={"Vector (850:1332)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1332-vec-d" src="/generated-assets/vectors/850_1332.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1332-vec-m" src="/generated-assets/vectors/850_858.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1333" title={"Vector (850:1333)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1333-vec-d" src="/generated-assets/vectors/850_1333.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1333-vec-m" src="/generated-assets/vectors/850_859.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1334" title={"Vector (850:1334)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1334-vec-d" src="/generated-assets/vectors/850_1334.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1334-vec-m" src="/generated-assets/vectors/850_860.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1335" title={"Vector (850:1335)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1335-vec-d" src="/generated-assets/vectors/850_1335.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1335-vec-m" src="/generated-assets/vectors/850_861.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1336" title={"Vector (850:1336)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1336-vec-d" src="/generated-assets/vectors/850_1336.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1336-vec-m" src="/generated-assets/vectors/850_862.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1337" title={"Vector (850:1337)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1337-vec-d" src="/generated-assets/vectors/850_1337.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1337-vec-m" src="/generated-assets/vectors/850_863.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1338" title={"Vector (850:1338)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1338-vec-d" src="/generated-assets/vectors/850_1338.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1338-vec-m" src="/generated-assets/vectors/850_864.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1339" title={"Vector (850:1339)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1339-vec-d" src="/generated-assets/vectors/850_1339.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1339-vec-m" src="/generated-assets/vectors/850_865.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1340" title={"Vector (850:1340)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1340-vec-d" src="/generated-assets/vectors/850_1340.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1340-vec-m" src="/generated-assets/vectors/850_866.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1341" title={"Vector (850:1341)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1341-vec-d" src="/generated-assets/vectors/850_1341.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1341-vec-m" src="/generated-assets/vectors/850_867.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1342" title={"Vector (850:1342)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1342-vec-d" src="/generated-assets/vectors/850_1342.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1342-vec-m" src="/generated-assets/vectors/850_868.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1343" title={"Vector (850:1343)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1343-vec-d" src="/generated-assets/vectors/850_1343.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1343-vec-m" src="/generated-assets/vectors/850_869.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1344" title={"Vector (850:1344)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1344-vec-d" src="/generated-assets/vectors/850_1344.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1344-vec-m" src="/generated-assets/vectors/850_870.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1345" title={"Vector (850:1345)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1345-vec-d" src="/generated-assets/vectors/850_1345.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1345-vec-m" src="/generated-assets/vectors/850_871.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1346" title={"Vector (850:1346)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1346-vec-d" src="/generated-assets/vectors/850_1346.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1346-vec-m" src="/generated-assets/vectors/850_872.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1347" title={"Vector (850:1347)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1347-vec-d" src="/generated-assets/vectors/850_1347.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1347-vec-m" src="/generated-assets/vectors/850_873.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1348" title={"Vector (850:1348)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1348-vec-d" src="/generated-assets/vectors/850_1348.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1348-vec-m" src="/generated-assets/vectors/850_874.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1349" title={"Vector (850:1349)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1349-vec-d" src="/generated-assets/vectors/850_1349.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1349-vec-m" src="/generated-assets/vectors/850_875.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1350" title={"Vector (850:1350)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1350-vec-d" src="/generated-assets/vectors/850_1350.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1350-vec-m" src="/generated-assets/vectors/850_876.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1351" title={"Vector (850:1351)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1351-vec-d" src="/generated-assets/vectors/850_1351.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1351-vec-m" src="/generated-assets/vectors/850_877.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1352" title={"Vector (850:1352)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1352-vec-d" src="/generated-assets/vectors/850_1352.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1352-vec-m" src="/generated-assets/vectors/850_878.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1353" title={"Vector (850:1353)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1353-vec-d" src="/generated-assets/vectors/850_1353.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1353-vec-m" src="/generated-assets/vectors/850_879.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1354" title={"Vector (850:1354)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1354-vec-d" src="/generated-assets/vectors/850_1354.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1354-vec-m" src="/generated-assets/vectors/850_880.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1355" title={"Vector (850:1355)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1355-vec-d" src="/generated-assets/vectors/850_1355.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1355-vec-m" src="/generated-assets/vectors/850_881.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1356" title={"Vector (850:1356)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1356-vec-d" src="/generated-assets/vectors/850_1356.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1356-vec-m" src="/generated-assets/vectors/850_882.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1357" title={"Vector (850:1357)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1357-vec-d" src="/generated-assets/vectors/850_1357.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1357-vec-m" src="/generated-assets/vectors/850_883.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1358" title={"Vector (850:1358)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1358-vec-d" src="/generated-assets/vectors/850_1358.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1358-vec-m" src="/generated-assets/vectors/850_884.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1359" title={"Vector (850:1359)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1359-vec-d" src="/generated-assets/vectors/850_1359.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1359-vec-m" src="/generated-assets/vectors/850_885.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1360" title={"Vector (850:1360)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1360-vec-d" src="/generated-assets/vectors/850_1360.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1360-vec-m" src="/generated-assets/vectors/850_886.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1361" title={"Vector (850:1361)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1361-vec-d" src="/generated-assets/vectors/850_1361.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1361-vec-m" src="/generated-assets/vectors/850_887.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1362" title={"Vector (850:1362)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1362-vec-d" src="/generated-assets/vectors/850_1362.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1362-vec-m" src="/generated-assets/vectors/850_888.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1363" title={"Vector (850:1363)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1363-vec-d" src="/generated-assets/vectors/850_1363.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1363-vec-m" src="/generated-assets/vectors/850_889.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1364" title={"Vector (850:1364)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1364-vec-d" src="/generated-assets/vectors/850_1364.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1364-vec-m" src="/generated-assets/vectors/850_890.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1365" title={"Vector (850:1365)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1365-vec-d" src="/generated-assets/vectors/850_1365.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1365-vec-m" src="/generated-assets/vectors/850_891.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1366" title={"Vector (850:1366)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1366-vec-d" src="/generated-assets/vectors/850_1366.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1366-vec-m" src="/generated-assets/vectors/850_892.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1367" title={"Vector (850:1367)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1367-vec-d" src="/generated-assets/vectors/850_1367.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1367-vec-m" src="/generated-assets/vectors/850_893.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1368" title={"Vector (850:1368)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1368-vec-d" src="/generated-assets/vectors/850_1368.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1368-vec-m" src="/generated-assets/vectors/850_894.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1369" title={"Vector (850:1369)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1369-vec-d" src="/generated-assets/vectors/850_1369.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1369-vec-m" src="/generated-assets/vectors/850_895.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1370" title={"Vector (850:1370)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1370-vec-d" src="/generated-assets/vectors/850_1370.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1370-vec-m" src="/generated-assets/vectors/850_896.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1371" title={"Vector (850:1371)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1371-vec-d" src="/generated-assets/vectors/850_1371.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1371-vec-m" src="/generated-assets/vectors/850_897.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1372" title={"Vector (850:1372)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1372-vec-d" src="/generated-assets/vectors/850_1372.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1372-vec-m" src="/generated-assets/vectors/850_898.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1373" title={"Vector (850:1373)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1373-vec-d" src="/generated-assets/vectors/850_1373.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1373-vec-m" src="/generated-assets/vectors/850_899.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1374" title={"Vector (850:1374)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1374-vec-d" src="/generated-assets/vectors/850_1374.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1374-vec-m" src="/generated-assets/vectors/850_900.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1375" title={"Vector (850:1375)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1375-vec-d" src="/generated-assets/vectors/850_1375.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1375-vec-m" src="/generated-assets/vectors/850_901.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1376" title={"Vector (850:1376)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1376-vec-d" src="/generated-assets/vectors/850_1376.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1376-vec-m" src="/generated-assets/vectors/850_902.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1377" title={"Vector (850:1377)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1377-vec-d" src="/generated-assets/vectors/850_1377.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1377-vec-m" src="/generated-assets/vectors/850_903.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1378" title={"Vector (850:1378)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1378-vec-d" src="/generated-assets/vectors/850_1378.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1378-vec-m" src="/generated-assets/vectors/850_904.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1379" title={"Vector (850:1379)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1379-vec-d" src="/generated-assets/vectors/850_1379.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1379-vec-m" src="/generated-assets/vectors/850_905.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1380" title={"Vector (850:1380)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1380-vec-d" src="/generated-assets/vectors/850_1380.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1380-vec-m" src="/generated-assets/vectors/850_906.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1381" title={"Vector (850:1381)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1381-vec-d" src="/generated-assets/vectors/850_1381.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1381-vec-m" src="/generated-assets/vectors/850_907.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1382" title={"Vector (850:1382)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1382-vec-d" src="/generated-assets/vectors/850_1382.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1382-vec-m" src="/generated-assets/vectors/850_908.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1383" title={"Vector (850:1383)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1383-vec-d" src="/generated-assets/vectors/850_1383.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1383-vec-m" src="/generated-assets/vectors/850_909.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1384" title={"Vector (850:1384)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1384-vec-d" src="/generated-assets/vectors/850_1384.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1384-vec-m" src="/generated-assets/vectors/850_910.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1385" title={"Vector (850:1385)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1385-vec-d" src="/generated-assets/vectors/850_1385.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1385-vec-m" src="/generated-assets/vectors/850_911.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1386" title={"Vector (850:1386)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1386-vec-d" src="/generated-assets/vectors/850_1386.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1386-vec-m" src="/generated-assets/vectors/850_912.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1387" title={"Vector (850:1387)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1387-vec-d" src="/generated-assets/vectors/850_1387.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1387-vec-m" src="/generated-assets/vectors/850_913.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1388" title={"Vector (850:1388)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1388-vec-d" src="/generated-assets/vectors/850_1388.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1388-vec-m" src="/generated-assets/vectors/850_914.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1389" title={"Vector (850:1389)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1389-vec-d" src="/generated-assets/vectors/850_1389.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1389-vec-m" src="/generated-assets/vectors/850_915.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1390" title={"Vector (850:1390)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1390-vec-d" src="/generated-assets/vectors/850_1390.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1390-vec-m" src="/generated-assets/vectors/850_916.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1391" title={"Vector (850:1391)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1391-vec-d" src="/generated-assets/vectors/850_1391.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1391-vec-m" src="/generated-assets/vectors/850_917.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1392" title={"Vector (850:1392)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1392-vec-d" src="/generated-assets/vectors/850_1392.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1392-vec-m" src="/generated-assets/vectors/850_918.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1393" title={"Vector (850:1393)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1393-vec-d" src="/generated-assets/vectors/850_1393.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1393-vec-m" src="/generated-assets/vectors/850_919.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1394" title={"Vector (850:1394)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1394-vec-d" src="/generated-assets/vectors/850_1394.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1394-vec-m" src="/generated-assets/vectors/850_920.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1395" title={"Vector (850:1395)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1395-vec-d" src="/generated-assets/vectors/850_1395.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1395-vec-m" src="/generated-assets/vectors/850_921.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1396" title={"Vector (850:1396)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1396-vec-d" src="/generated-assets/vectors/850_1396.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1396-vec-m" src="/generated-assets/vectors/850_922.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1397" title={"Vector (850:1397)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1397-vec-d" src="/generated-assets/vectors/850_1397.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1397-vec-m" src="/generated-assets/vectors/850_923.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1398" title={"Vector (850:1398)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1398-vec-d" src="/generated-assets/vectors/850_1398.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1398-vec-m" src="/generated-assets/vectors/850_924.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1399" title={"Vector (850:1399)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1399-vec-d" src="/generated-assets/vectors/850_1399.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1399-vec-m" src="/generated-assets/vectors/850_925.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1400" title={"Vector (850:1400)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1400-vec-d" src="/generated-assets/vectors/850_1400.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1400-vec-m" src="/generated-assets/vectors/850_926.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1401" title={"Vector (850:1401)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1401-vec-d" src="/generated-assets/vectors/850_1401.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1401-vec-m" src="/generated-assets/vectors/850_927.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1402" title={"Vector (850:1402)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1402-vec-d" src="/generated-assets/vectors/850_1402.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1402-vec-m" src="/generated-assets/vectors/850_928.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1403" title={"Vector (850:1403)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1403-vec-d" src="/generated-assets/vectors/850_1403.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1403-vec-m" src="/generated-assets/vectors/850_929.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1404" title={"Vector (850:1404)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1404-vec-d" src="/generated-assets/vectors/850_1404.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1404-vec-m" src="/generated-assets/vectors/850_930.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1405" title={"Vector (850:1405)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1405-vec-d" src="/generated-assets/vectors/850_1405.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1405-vec-m" src="/generated-assets/vectors/850_931.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1406" title={"Vector (850:1406)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1406-vec-d" src="/generated-assets/vectors/850_1406.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1406-vec-m" src="/generated-assets/vectors/850_932.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1407" title={"Vector (850:1407)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1407-vec-d" src="/generated-assets/vectors/850_1407.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1407-vec-m" src="/generated-assets/vectors/850_933.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1408" title={"Vector (850:1408)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1408-vec-d" src="/generated-assets/vectors/850_1408.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1408-vec-m" src="/generated-assets/vectors/850_934.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1409" title={"Vector (850:1409)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1409-vec-d" src="/generated-assets/vectors/850_1409.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1409-vec-m" src="/generated-assets/vectors/850_935.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1410" title={"Vector (850:1410)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1410-vec-d" src="/generated-assets/vectors/850_1410.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1410-vec-m" src="/generated-assets/vectors/850_936.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1411" title={"Vector (850:1411)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1411-vec-d" src="/generated-assets/vectors/850_1411.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1411-vec-m" src="/generated-assets/vectors/850_937.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1412" title={"Vector (850:1412)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1412-vec-d" src="/generated-assets/vectors/850_1412.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1412-vec-m" src="/generated-assets/vectors/850_938.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1413" title={"Vector (850:1413)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1413-vec-d" src="/generated-assets/vectors/850_1413.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1413-vec-m" src="/generated-assets/vectors/850_939.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1414" title={"Vector (850:1414)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1414-vec-d" src="/generated-assets/vectors/850_1414.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1414-vec-m" src="/generated-assets/vectors/850_940.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1415" title={"Vector (850:1415)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1415-vec-d" src="/generated-assets/vectors/850_1415.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1415-vec-m" src="/generated-assets/vectors/850_941.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1416" title={"Vector (850:1416)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1416-vec-d" src="/generated-assets/vectors/850_1416.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1416-vec-m" src="/generated-assets/vectors/850_942.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1417" title={"Vector (850:1417)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1417-vec-d" src="/generated-assets/vectors/850_1417.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1417-vec-m" src="/generated-assets/vectors/850_943.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1418" title={"Vector (850:1418)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1418-vec-d" src="/generated-assets/vectors/850_1418.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1418-vec-m" src="/generated-assets/vectors/850_944.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1419" title={"Vector (850:1419)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1419-vec-d" src="/generated-assets/vectors/850_1419.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1419-vec-m" src="/generated-assets/vectors/850_945.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1420" title={"Vector (850:1420)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1420-vec-d" src="/generated-assets/vectors/850_1420.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1420-vec-m" src="/generated-assets/vectors/850_946.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1421" title={"Vector (850:1421)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1421-vec-d" src="/generated-assets/vectors/850_1421.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1421-vec-m" src="/generated-assets/vectors/850_947.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1422" title={"Vector (850:1422)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1422-vec-d" src="/generated-assets/vectors/850_1422.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1422-vec-m" src="/generated-assets/vectors/850_948.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1423" title={"Vector (850:1423)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1423-vec-d" src="/generated-assets/vectors/850_1423.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1423-vec-m" src="/generated-assets/vectors/850_949.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1424" title={"Vector (850:1424)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1424-vec-d" src="/generated-assets/vectors/850_1424.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1424-vec-m" src="/generated-assets/vectors/850_950.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1425" title={"Vector (850:1425)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1425-vec-d" src="/generated-assets/vectors/850_1425.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1425-vec-m" src="/generated-assets/vectors/850_951.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1426" title={"Vector (850:1426)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1426-vec-d" src="/generated-assets/vectors/850_1426.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1426-vec-m" src="/generated-assets/vectors/850_952.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1427" title={"Vector (850:1427)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1427-vec-d" src="/generated-assets/vectors/850_1427.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1427-vec-m" src="/generated-assets/vectors/850_953.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1428" title={"Vector (850:1428)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1428-vec-d" src="/generated-assets/vectors/850_1428.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1428-vec-m" src="/generated-assets/vectors/850_954.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1429" title={"Vector (850:1429)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1429-vec-d" src="/generated-assets/vectors/850_1429.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1429-vec-m" src="/generated-assets/vectors/850_955.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1430" title={"Vector (850:1430)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1430-vec-d" src="/generated-assets/vectors/850_1430.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1430-vec-m" src="/generated-assets/vectors/850_956.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1431" title={"Vector (850:1431)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1431-vec-d" src="/generated-assets/vectors/850_1431.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1431-vec-m" src="/generated-assets/vectors/850_957.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1432" title={"Vector (850:1432)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1432-vec-d" src="/generated-assets/vectors/850_1432.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1432-vec-m" src="/generated-assets/vectors/850_958.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1433" title={"Vector (850:1433)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1433-vec-d" src="/generated-assets/vectors/850_1433.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1433-vec-m" src="/generated-assets/vectors/850_959.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1434" title={"Vector (850:1434)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1434-vec-d" src="/generated-assets/vectors/850_1434.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1434-vec-m" src="/generated-assets/vectors/850_960.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1435" title={"Vector (850:1435)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1435-vec-d" src="/generated-assets/vectors/850_1435.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1435-vec-m" src="/generated-assets/vectors/850_961.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1436" title={"Vector (850:1436)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1436-vec-d" src="/generated-assets/vectors/850_1436.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1436-vec-m" src="/generated-assets/vectors/850_962.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1437" title={"Vector (850:1437)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1437-vec-d" src="/generated-assets/vectors/850_1437.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1437-vec-m" src="/generated-assets/vectors/850_963.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1438" title={"Vector (850:1438)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1438-vec-d" src="/generated-assets/vectors/850_1438.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1438-vec-m" src="/generated-assets/vectors/850_964.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1439" title={"Vector (850:1439)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1439-vec-d" src="/generated-assets/vectors/850_1439.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1439-vec-m" src="/generated-assets/vectors/850_965.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1440" title={"Vector (850:1440)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1440-vec-d" src="/generated-assets/vectors/850_1440.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1440-vec-m" src="/generated-assets/vectors/850_966.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1441" title={"Vector (850:1441)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1441-vec-d" src="/generated-assets/vectors/850_1441.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1441-vec-m" src="/generated-assets/vectors/850_967.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1442" title={"Vector (850:1442)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1442-vec-d" src="/generated-assets/vectors/850_1442.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1442-vec-m" src="/generated-assets/vectors/850_968.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1443" title={"Vector (850:1443)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1443-vec-d" src="/generated-assets/vectors/850_1443.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1443-vec-m" src="/generated-assets/vectors/850_969.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1444" title={"Vector (850:1444)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1444-vec-d" src="/generated-assets/vectors/850_1444.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1444-vec-m" src="/generated-assets/vectors/850_970.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1445" title={"Vector (850:1445)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1445-vec-d" src="/generated-assets/vectors/850_1445.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1445-vec-m" src="/generated-assets/vectors/850_971.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1446" title={"Vector (850:1446)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1446-vec-d" src="/generated-assets/vectors/850_1446.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1446-vec-m" src="/generated-assets/vectors/850_972.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1447" title={"Vector (850:1447)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1447-vec-d" src="/generated-assets/vectors/850_1447.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1447-vec-m" src="/generated-assets/vectors/850_973.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1448" title={"Vector (850:1448)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1448-vec-d" src="/generated-assets/vectors/850_1448.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1448-vec-m" src="/generated-assets/vectors/850_974.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1449" title={"Vector (850:1449)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1449-vec-d" src="/generated-assets/vectors/850_1449.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1449-vec-m" src="/generated-assets/vectors/850_975.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1450" title={"Vector (850:1450)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1450-vec-d" src="/generated-assets/vectors/850_1450.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1450-vec-m" src="/generated-assets/vectors/850_976.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1451" title={"Vector (850:1451)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1451-vec-d" src="/generated-assets/vectors/850_1451.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1451-vec-m" src="/generated-assets/vectors/850_977.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1452" title={"Vector (850:1452)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1452-vec-d" src="/generated-assets/vectors/850_1452.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1452-vec-m" src="/generated-assets/vectors/850_978.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1453" title={"Vector (850:1453)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1453-vec-d" src="/generated-assets/vectors/850_1453.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1453-vec-m" src="/generated-assets/vectors/850_979.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1454" title={"Vector (850:1454)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1454-vec-d" src="/generated-assets/vectors/850_1454.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1454-vec-m" src="/generated-assets/vectors/850_980.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1455" title={"Vector (850:1455)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1455-vec-d" src="/generated-assets/vectors/850_1455.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1455-vec-m" src="/generated-assets/vectors/850_981.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1456" title={"Vector (850:1456)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1456-vec-d" src="/generated-assets/vectors/850_1456.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1456-vec-m" src="/generated-assets/vectors/850_982.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1457" title={"Vector (850:1457)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1457-vec-d" src="/generated-assets/vectors/850_1457.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1457-vec-m" src="/generated-assets/vectors/850_983.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1458" title={"Vector (850:1458)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1458-vec-d" src="/generated-assets/vectors/850_1458.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1458-vec-m" src="/generated-assets/vectors/850_984.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1459" title={"Vector (850:1459)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1459-vec-d" src="/generated-assets/vectors/850_1459.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1459-vec-m" src="/generated-assets/vectors/850_985.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1460" title={"Vector (850:1460)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1460-vec-d" src="/generated-assets/vectors/850_1460.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1460-vec-m" src="/generated-assets/vectors/850_986.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1461" title={"Vector (850:1461)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1461-vec-d" src="/generated-assets/vectors/850_1461.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1461-vec-m" src="/generated-assets/vectors/850_987.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1462" title={"Vector (850:1462)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1462-vec-d" src="/generated-assets/vectors/850_1462.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1462-vec-m" src="/generated-assets/vectors/850_988.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1463" title={"Vector (850:1463)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1463-vec-d" src="/generated-assets/vectors/850_1463.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1463-vec-m" src="/generated-assets/vectors/850_989.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1464" title={"Vector (850:1464)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1464-vec-d" src="/generated-assets/vectors/850_1464.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1464-vec-m" src="/generated-assets/vectors/850_990.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1465" title={"Vector (850:1465)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1465-vec-d" src="/generated-assets/vectors/850_1465.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1465-vec-m" src="/generated-assets/vectors/850_991.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1466" title={"Vector (850:1466)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1466-vec-d" src="/generated-assets/vectors/850_1466.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1466-vec-m" src="/generated-assets/vectors/850_992.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1467" title={"Vector (850:1467)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1467-vec-d" src="/generated-assets/vectors/850_1467.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1467-vec-m" src="/generated-assets/vectors/850_993.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1468" title={"Vector (850:1468)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1468-vec-d" src="/generated-assets/vectors/850_1468.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1468-vec-m" src="/generated-assets/vectors/850_994.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1469" title={"Vector (850:1469)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1469-vec-d" src="/generated-assets/vectors/850_1469.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1469-vec-m" src="/generated-assets/vectors/850_995.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1470" title={"Vector (850:1470)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1470-vec-d" src="/generated-assets/vectors/850_1470.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1470-vec-m" src="/generated-assets/vectors/850_996.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1471" title={"Vector (850:1471)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1471-vec-d" src="/generated-assets/vectors/850_1471.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1471-vec-m" src="/generated-assets/vectors/850_997.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1472" title={"Vector (850:1472)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1472-vec-d" src="/generated-assets/vectors/850_1472.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1472-vec-m" src="/generated-assets/vectors/850_998.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1473" title={"Vector (850:1473)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1473-vec-d" src="/generated-assets/vectors/850_1473.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1473-vec-m" src="/generated-assets/vectors/850_999.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1474" title={"Vector (850:1474)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1474-vec-d" src="/generated-assets/vectors/850_1474.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1474-vec-m" src="/generated-assets/vectors/850_1000.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1475" title={"Vector (850:1475)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1475-vec-d" src="/generated-assets/vectors/850_1475.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1475-vec-m" src="/generated-assets/vectors/850_1001.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1476" title={"Vector (850:1476)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1476-vec-d" src="/generated-assets/vectors/850_1476.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1476-vec-m" src="/generated-assets/vectors/850_1002.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1477" title={"Vector (850:1477)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1477-vec-d" src="/generated-assets/vectors/850_1477.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1477-vec-m" src="/generated-assets/vectors/850_1003.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1478" title={"Vector (850:1478)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1478-vec-d" src="/generated-assets/vectors/850_1478.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1478-vec-m" src="/generated-assets/vectors/850_1004.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1479" title={"Vector (850:1479)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1479-vec-d" src="/generated-assets/vectors/850_1479.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1479-vec-m" src="/generated-assets/vectors/850_1005.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1480" title={"Vector (850:1480)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1480-vec-d" src="/generated-assets/vectors/850_1480.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1480-vec-m" src="/generated-assets/vectors/850_1006.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1481" title={"Vector (850:1481)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1481-vec-d" src="/generated-assets/vectors/850_1481.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1481-vec-m" src="/generated-assets/vectors/850_1007.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1482" title={"Vector (850:1482)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1482-vec-d" src="/generated-assets/vectors/850_1482.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1482-vec-m" src="/generated-assets/vectors/850_1008.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1483" title={"Vector (850:1483)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1483-vec-d" src="/generated-assets/vectors/850_1483.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1483-vec-m" src="/generated-assets/vectors/850_1009.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1484" title={"Vector (850:1484)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1484-vec-d" src="/generated-assets/vectors/850_1484.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1484-vec-m" src="/generated-assets/vectors/850_1010.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1485" title={"Vector (850:1485)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1485-vec-d" src="/generated-assets/vectors/850_1485.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1485-vec-m" src="/generated-assets/vectors/850_1011.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1486" title={"Vector (850:1486)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1486-vec-d" src="/generated-assets/vectors/850_1486.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1486-vec-m" src="/generated-assets/vectors/850_1012.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1487" title={"Vector (850:1487)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1487-vec-d" src="/generated-assets/vectors/850_1487.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1487-vec-m" src="/generated-assets/vectors/850_1013.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1488" title={"Vector (850:1488)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1488-vec-d" src="/generated-assets/vectors/850_1488.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1488-vec-m" src="/generated-assets/vectors/850_1014.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1489" title={"Vector (850:1489)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1489-vec-d" src="/generated-assets/vectors/850_1489.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1489-vec-m" src="/generated-assets/vectors/850_1015.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1490" title={"Vector (850:1490)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1490-vec-d" src="/generated-assets/vectors/850_1490.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1490-vec-m" src="/generated-assets/vectors/850_1016.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1491" title={"Vector (850:1491)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1491-vec-d" src="/generated-assets/vectors/850_1491.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1491-vec-m" src="/generated-assets/vectors/850_1017.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1492" title={"Vector (850:1492)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1492-vec-d" src="/generated-assets/vectors/850_1492.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1492-vec-m" src="/generated-assets/vectors/850_1018.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1493" title={"Vector (850:1493)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1493-vec-d" src="/generated-assets/vectors/850_1493.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1493-vec-m" src="/generated-assets/vectors/850_1019.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1494" title={"Vector (850:1494)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1494-vec-d" src="/generated-assets/vectors/850_1494.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1494-vec-m" src="/generated-assets/vectors/850_1020.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1495" title={"Vector (850:1495)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1495-vec-d" src="/generated-assets/vectors/850_1495.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1495-vec-m" src="/generated-assets/vectors/850_1021.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1496" title={"Vector (850:1496)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1496-vec-d" src="/generated-assets/vectors/850_1496.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1496-vec-m" src="/generated-assets/vectors/850_1022.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1497" title={"Vector (850:1497)"} />
          <div className="figma-node node-equipment--_2_1-vector-850-1498" title={"Vector (850:1498)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1498-vec-d" src="/generated-assets/vectors/850_1498.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1498-vec-m" src="/generated-assets/vectors/850_1024.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1499" title={"Vector (850:1499)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1499-vec-d" src="/generated-assets/vectors/850_1499.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1499-vec-m" src="/generated-assets/vectors/850_1025.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1500" title={"Vector (850:1500)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1500-vec-d" src="/generated-assets/vectors/850_1500.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1500-vec-m" src="/generated-assets/vectors/850_1026.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1501" title={"Vector (850:1501)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1501-vec-d" src="/generated-assets/vectors/850_1501.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1501-vec-m" src="/generated-assets/vectors/850_1027.png" alt={"Vector"} />
          </div>
          <div className="figma-node node-equipment--_2_1-vector-850-1502" title={"Vector (850:1502)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-equipment--_2_1-vector-850-1502-vec-d" src="/generated-assets/vectors/850_1502.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-equipment--_2_1-vector-850-1502-vec-m" src="/generated-assets/vectors/850_1028.png" alt={"Vector"} />
          </div>
        </div>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-850-1518" title={"Оборудование для работ после ГРП Оборудование для работ с применением верхнего силового привода Оборудование для спуска обсадных колонн в сложных условиях (850:1518)"}>{"Оборудование для работ после ГРП\n\nОборудование для работ с применением верхнего силового привода\n\nОборудование для спуска обсадных колонн в сложных условиях"}</p>
        <p className="figma-node node-equipment--_-_-850-1519" title={"Прорабатывающий роторный башмак (850:1519)"}>{"Прорабатывающий роторный башмак"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-850-744" title={"Стандартный комплект оборудования для вырезки окна (850:744)"}>{"Стандартный комплект оборудования для вырезки окна"}</p>
        <p className="figma-node node-equipment--_-_-_-850-745" title={"Емкость с вытяжной системой (850:745)"}>{"Емкость с вытяжной системой"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-850-746" title={"Направленный выброс газовоздушной смеси в безопасную зону (850:746)"}>{"Направленный выброс газовоздушной смеси в безопасную зону"}</p>
        <div className="figma-node node-equipment-rectangle_178-850-747" title={"Rectangle 178 (850:747)"} />
        <div className="figma-node node-equipment-rectangle_181-850-748" title={"Rectangle 181 (850:748)"} />
        <div className="figma-node node-equipment-rectangle_182-850-749" title={"Rectangle 182 (850:749)"} />
        <p className="figma-node node-equipment--_-_-_-_-850-750" title={"Инструментальный вагон с комплексом ИВЭ (850:750)"}>{"Инструментальный вагон \nс комплексом ИВЭ"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-850-751" title={"Комплект обвязки устья скважины с комплексом ИВЭ (850:751)"}>{"Комплект обвязки устья скважины\nс комплексом ИВЭ"}</p>
        <p className="figma-node node-equipment--_-850-758" title={"ключевое преимущество (850:758)"}>{"ключевое преимущество"}</p>
        <p className="figma-node node-equipment--_-_-_-850-767" title={"Описание, подробнее раскрывающее заголовок (850:767)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-equipment--_-_-_-850-768" title={"Описание, подробнее раскрывающее заголовок (850:768)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-850-769" title={"Контроль загазованности по периметру для немедленного реагирования (850:769)"}>{"Контроль загазованности по периметру для немедленного реагирования"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-850-770" title={"Передача вращения БК, зарезка боковых стволов (850:770)"}>{"Передача вращения БК, зарезка боковых стволов"}</p>
        <p className="figma-node node-equipment--_-_-_-_-850-775" title={"Высокая мобильность на бортовой СПТ (850:775)"}>{" Высокая мобильность на бортовой СПТ"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-850-788" title={"Конфигурация может меняться под задачи Заказчика (850:788)"}>{"Конфигурация может меняться под задачи Заказчика"}</p>
        <div className="figma-node node-equipment-rectangle_180-850-793" title={"Rectangle 180 (850:793)"} />
        <p className="figma-node node-equipment--_-850-794" title={"жилой вагон (850:794)"}>{"жилой вагон"}</p>
        <p className="figma-node node-equipment--_-_-_-850-795" title={"Описание, подробнее раскрывающее заголовок (850:795)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_48-850-796" title={"Vector 48 (850:796)"} src="/generated-assets/vectors/850_796.png" alt={"Vector 48"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-vector_49-850-802" title={"Vector 49 (850:802)"} src="/generated-assets/vectors/850_802.png" alt={"Vector 49"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-subtract-850-803" title={"Subtract (850:803)"} src="/generated-assets/vectors/850_803.png" alt={"Subtract"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-subtract-850-808" title={"Subtract (850:808)"} src="/generated-assets/vectors/850_808.png" alt={"Subtract"} />
        <img loading="lazy" decoding="async" className="figma-node node-equipment-subtract-850-813" title={"Subtract (850:813)"} src="/generated-assets/vectors/850_813.png" alt={"Subtract"} />
        <p className="figma-node node-equipment-1_-850-818" title={"1 ед. (850:818)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-2_-850-819" title={"2 ед. (850:819)"}>{"2 ед."}</p>
        <p className="figma-node node-equipment-1_-850-820" title={"1 ед. (850:820)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-1_-850-821" title={"1 ед. (850:821)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-1_-850-822" title={"1 ед. (850:822)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment-1_-850-823" title={"1 ед. (850:823)"}>{"1 ед."}</p>
        <p className="figma-node node-equipment--_-850-824" title={"Седельный тягач (850:824)"}>{"Седельный тягач"}</p>
        <p className="figma-node node-equipment--_-_--320-850-825" title={"Цементировочный агрегат ЦА-320 (850:825)"}>{"Цементировочный агрегат ЦА-320"}</p>
        <p className="figma-node node-equipment--_-_25_-850-826" title={"Автокран грузоподъемность 25 тн. (850:826)"}>{"Автокран грузоподъемность 25 тн."}</p>
        <p className="figma-node node-equipment-850-827" title={"ППУ (850:827)"}>{"ППУ"}</p>
        <p className="figma-node node-equipment--_-_-_-_-850-828" title={"Оперативная техника для перевозки персонала (850:828)"}>{"Оперативная техника для перевозки персонала"}</p>
        <p className="figma-node node-equipment--_-_-_-850-829" title={"Станция контроля параметров жидкости (850:829)"}>{"Станция контроля параметров жидкости"}</p>
        <div className="figma-node node-equipment-group_26-850-830" title={"Group 26 (850:830)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_26-subtract-850-831" title={"Subtract (850:831)"} src="/generated-assets/vectors/850_831.png" alt={"Subtract"} />
          <p className="figma-node node-equipment-group_26-850-836" title={"оборудование (850:836)"}>{"оборудование"}</p>
          <p className="figma-node node-equipment-group_26--_-850-837" title={"Катушка герметизирующая (850:837)"}>{"Катушка герметизирующая"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_89_l-4000_-850-838" title={"Ведущая труба УБТ 89 L-4000 мм (850:838)"}>{"Ведущая труба УБТ 89 L-4000 мм"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_l-8300_-850-839" title={"Труба Бурильная Толстостенная(ТБТ) L-8300 мм (850:839)"}>{"Труба Бурильная Толстостенная(ТБТ) L-8300 мм"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_l-2000_-850-840" title={"Труба Бурильная Толстостенная(ТБТ) L-2000 мм (850:840)"}>{"Труба Бурильная Толстостенная(ТБТ) L-2000 мм"}</p>
          <p className="figma-node node-equipment-group_26--_-_-_89-150-850-841" title={"Элеватор двухштропный ЭД 89-150 (850:841)"}>{"Элеватор двухштропный ЭД 89-150 "}</p>
          <p className="figma-node node-equipment-group_26-120--_-_-_-850-842" title={"120-тонный силовой гидравлический вертлюг (850:842)"}>{"120-тонный силовой гидравлический вертлюг"}</p>
          <p className="figma-node node-equipment-group_26-1_-850-843" title={"1 шт. (850:843)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-11_-850-844" title={"11 м (850:844)"}>{"11 м"}</p>
          <p className="figma-node node-equipment-group_26-1_-850-845" title={"1 шт. (850:845)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-1_-850-846" title={"1 шт. (850:846)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-1_-850-847" title={"1 шт. (850:847)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_26-850-848" title={"комплект (850:848)"}>{"комплект"}</p>
        </div>
        <p className="figma-node node-equipment-850-849" title={"спт (850:849)"}>{"спт"}</p>
        <p className="figma-node node-equipment-850-850" title={"спт (850:850)"}>{"спт"}</p>
        <p className="figma-node node-equipment--_-_-850-851" title={"параметры и значения (850:851)"}>{"параметры и значения"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-850-1041" title={"Максимальный крутящий моменты, не менее, Нм (850:1041)"}>{"Максимальный крутящий моменты, не менее, Нм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-850-1042" title={"Внутренний диаметр кольца, не менее, мм (850:1042)"}>{"Внутренний диаметр кольца, не менее, мм"}</p>
        <p className="figma-node node-equipment--_-_-850-1043" title={"Способ монтажа колец (850:1043)"}>{"Способ монтажа колец"}</p>
        <p className="figma-node node-equipment--_-850-1044" title={"Тип смазки (850:1044)"}>{"Тип смазки"}</p>
        <p className="figma-node node-equipment-40000-850-1045" title={"40000 (850:1045)"}>{"40000"}</p>
        <p className="figma-node node-equipment-160-850-1046" title={"160 (850:1046)"}>{"160"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_60_-850-1047" title={"Монтаж инструментов, развивающим усилие не менее 60 КНхМ (850:1047)"}>{"Монтаж инструментов, развивающим усилие не менее 60 КНхМ"}</p>
        <p className="figma-node node-equipment-850-1048" title={"Специализированная (850:1048)"}>{"Специализированная"}</p>
        <div className="figma-node node-equipment-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-850-1058" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 5 (850:1058)"} />
        <p className="figma-node node-equipment--_-_-_-850-1062" title={"Диаметр обсадной трубы, мм (850:1062)"}>{"Диаметр обсадной трубы, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-850-1063" title={"Диаметр ствола скважины, мм (850:1063)"}>{"Диаметр ствола скважины, мм"}</p>
        <p className="figma-node node-equipment--_-_---_-_-_-_-_-_-850-1064" title={"Наружный диаметр калибратора-турбализатора с учетом высоты вооружения/ допуск, мм (850:1064)"}>{"Наружный диаметр калибратора-турбализатора с учетом высоты вооружения/ допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_---_-_-_-_-_-_-850-1065" title={"Наружный диаметр калибратора-турбализатора с учетом высоты лопастей/ допуск, мм (850:1065)"}>{"Наружный диаметр калибратора-турбализатора с учетом высоты лопастей/ допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_---_-_-850-1066" title={"Внутренний диаметр калибратора-турбализатора/ допуск, мм (850:1066)"}>{"Внутренний диаметр калибратора-турбализатора/ допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_---_-_-850-1067" title={"Наружный диаметр по телу калибратора-турбализатора/допуск, мм (850:1067)"}>{"Наружный диаметр по телу калибратора-турбализатора/допуск, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-_215-9_220-7_-_-_-_-_2-850-1068" title={"Площадь проходного сечения в атрубе для ствола 215,9/220,7 мм, не менее, см 2 (850:1068)"}>{"Площадь проходного сечения в атрубе для ствола 215,9/220,7 мм, не менее, см 2"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-_-850-1069" title={"Удерживающее усилие стопорных винтов, не менее, кН (850:1069)"}>{"Удерживающее усилие стопорных винтов, не менее, кН "}</p>
        <p className="figma-node node-equipment--_-_-_-850-1070" title={"Длина, не более, мм (850:1070)"}>{"Длина, не более, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-850-1071" title={"Длина, не более, мм (850:1071)"}>{"Длина, не более, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-850-1072" title={"Длина, не более, мм (850:1072)"}>{"Длина, не более, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-850-1073" title={"Длина, не более, мм (850:1073)"}>{"Длина, не более, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-850-1074" title={"Длина, не более, мм (850:1074)"}>{"Длина, не более, мм"}</p>
        <p className="figma-node node-equipment--_-_-_-_-_-850-1075" title={"Максимальный крутящий момент, не менее, Нм (850:1075)"}>{"Максимальный крутящий момент, не менее, Нм"}</p>
        <p className="figma-node node-equipment-177-8-850-1076" title={"177,8 (850:1076)"}>{"177,8"}</p>
        <p className="figma-node node-equipment-215-9-220-7-850-1077" title={"215,9…220,7 (850:1077)"}>{"215,9…220,7\r"}</p>
        <p className="figma-node node-equipment-208_-1-850-1078" title={"208/ (+1) (850:1078)"}>{"208/ (+1)"}</p>
        <p className="figma-node node-equipment-205_-1-850-1079" title={"205/(+1) (850:1079)"}>{"205/(+1)"}</p>
        <p className="figma-node node-equipment-181-5_-_-0-5-850-1080" title={"181.5 (+/-0,5) (850:1080)"}>{"181.5 (+/-0,5)"}</p>
        <p className="figma-node node-equipment-192-_-0-5-850-1081" title={"192(+/-0,5) (850:1081)"}>{"192(+/-0,5)\r"}</p>
        <p className="figma-node node-equipment-55_71-850-1082" title={"55/71 (850:1082)"}>{"55/71\r"}</p>
        <p className="figma-node node-equipment-60-850-1083" title={"60 (850:1083)"}>{"60"}</p>
        <p className="figma-node node-equipment-250-850-1084" title={"250 (850:1084)"}>{"250"}</p>
        <p className="figma-node node-equipment-40000-850-1085" title={"40000 (850:1085)"}>{"40000"}</p>
        <div className="figma-node node-equipment-group_25-850-1101" title={"Group 25 (850:1101)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_25-vector_2-850-1102" title={"Vector 2 (850:1102)"} src="/generated-assets/vectors/850_1102.png" alt={"Vector 2"} />
          <div className="figma-node node-equipment-group_25-850-1103" title={"АТЕРРА (850:1103)"}>
            <img loading="lazy" decoding="async" className="figma-node node-group_25---vector-850-1104" title={"Vector (850:1104)"} src="/generated-assets/vectors/850_1104.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_25---vector-850-1105" title={"Vector (850:1105)"} src="/generated-assets/vectors/850_1105.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_25---vector-850-1106" title={"Vector (850:1106)"} src="/generated-assets/vectors/850_1106.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_25---vector-850-1107" title={"Vector (850:1107)"} src="/generated-assets/vectors/850_1107.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_25---vector-850-1108" title={"Vector (850:1108)"} src="/generated-assets/vectors/850_1108.png" alt={"Vector"} />
            <img loading="lazy" decoding="async" className="figma-node node-group_25---vector-850-1109" title={"Vector (850:1109)"} src="/generated-assets/vectors/850_1109.png" alt={"Vector"} />
          </div>
        </div>
        <div className="figma-node node-equipment-group_99-853-1530" title={"Group 99 (853:1530)"}>
          <div className="figma-node node-equipment-group_99-group_98-853-1529" title={"Group 98 (853:1529)"}>

            <div className="figma-node node-group_99-group_98-group_97-853-1528" title={"Group 97 (853:1528)"}>
              <div className="figma-node node-group_98-group_97-photo_2026-04-10_12-04-50_1-850-1133" title={"photo_2026-04-10_12-04-50 1 (850:1133)"} />
              <img loading="lazy" decoding="async" className="figma-node node-group_98-group_97-vector_5-850-1135" title={"Vector 5 (850:1135)"} src="/generated-assets/vectors/850_1135.png" alt={"Vector 5"} />
              <p className="figma-node node-group_98-group_97--_-_-_-_-850-1143" title={"Оборудование для работ после ГРП (850:1143)"}>{"Оборудование для работ после ГРП"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-_-_-_-_-_-_-_-_-_-_-_-850-1149" title={"Автоматизированные решения для снижения давления до проектных значений с гарантией безопасности персонала и окружающей среды (850:1149)"}>{"Автоматизированные решения для снижения давления до проектных значений с гарантией безопасности персонала и окружающей среды"}</p>
              <p className="figma-node node-group_98-group_97--_-_-850-1190" title={"Ключевые компоненты системы (850:1190)"}>{"Ключевые компоненты системы"}</p>
              <div className="figma-node node-group_98-group_97-rectangle_177-850-1503" title={"Rectangle 177 (850:1503)"} />
              <div className="figma-node node-group_98-group_97-rectangle_180-850-1504" title={"Rectangle 180 (850:1504)"} />
              <div className="figma-node node-group_98-group_97-rectangle_181-850-1505" title={"Rectangle 181 (850:1505)"} />
              <div className="figma-node node-group_98-group_97-rectangle_178-850-1506" title={"Rectangle 178 (850:1506)"} />
              <div className="figma-node node-group_98-group_97-rectangle_179-850-1507" title={"Rectangle 179 (850:1507)"} />
              <p className="figma-node node-group_98-group_97--_-_-_-_-_-_-850-1508" title={"Направленный выброс газовоздушной смеси в безопасную зону (850:1508)"}>{"Направленный выброс газовоздушной смеси в безопасную зону"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-850-1509" title={"Емкость с вытяжной системой (850:1509)"}>{"Емкость с вытяжной системой"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-850-1510" title={"Описание, подробнее раскрывающее заголовок (850:1510)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-_-850-1511" title={"Инструментальный вагон с комплексом ИВЭ (850:1511)"}>{"Инструментальный вагон \nс комплексом ИВЭ"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-850-1512" title={"Описание, подробнее раскрывающее заголовок (850:1512)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-850-1513" title={"Комплект обвязки устья скважины (850:1513)"}>{"Комплект обвязки устья скважины"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-850-1514" title={"Описание, подробнее раскрывающее заголовок (850:1514)"}>{"Описание, подробнее раскрывающее заголовок"}</p>
              <p className="figma-node node-group_98-group_97--_-850-1515" title={"жилой вагон (850:1515)"}>{"жилой вагон"}</p>
              <p className="figma-node node-group_98-group_97--_-_-_-_-_-_-850-1516" title={"Контроль загазованности по периметру для немедленного реагирования (850:1516)"}>{"Контроль загазованности по периметру для немедленного реагирования"}</p>
              <p className="figma-node node-group_98-group_97-850-1517" title={"Газоанализаторы (850:1517)"}>{"Газоанализаторы"}</p>
            </div>
          </div>
          <div className="figma-node node-equipment-group_99-rectangle_111-850-1134" title={"Rectangle 111 (850:1134)"} />
          <p className="figma-node node-equipment-group_99-850-1141" title={"Оборудование (850:1141)"}>{"Оборудование"}</p>
          <p className="figma-node node-equipment-group_99--_-_-_-_-_-_-_-_-_-_-_-_-_-_-850-1142" title={"Специализированное оборудование и технологии для снижения пластового давления, спуска обсадных колонн и зарезки боковых стволов (850:1142)"}>{"Специализированное оборудование и технологии для снижения пластового давления, спуска обсадных колонн и зарезки боковых стволов"}</p>
        </div>
        <div className="figma-node node-equipment-group_101-853-1532" title={"Group 101 (853:1532)"}>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_101-subtract-850-1117" title={"Subtract (850:1117)"} src="/generated-assets/vectors/850_1117.png" alt={"Subtract"} />
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_101-subtract-850-1122" title={"Subtract (850:1122)"} src="/generated-assets/vectors/850_1122.png" alt={"Subtract"} />
          <p className="figma-node node-equipment-group_101--_-_-_-_-_-850-1151" title={"Конфигурация может меняться под задачи Заказчика (850:1151)"}>{"Конфигурация может меняться под задачи Заказчика"}</p>
          <p className="figma-node node-equipment-group_101--_-850-1161" title={"Катушка герметизирующая (850:1161)"}>{"Катушка герметизирующая"}</p>
          <p className="figma-node node-equipment-group_101--_-_-_89_l-4000_-850-1162" title={"Ведущая труба УБТ 89 L-4000 мм (850:1162)"}>{"Ведущая труба УБТ 89 L-4000 мм"}</p>
          <p className="figma-node node-equipment-group_101--_-_-_l-8300_-850-1163" title={"Труба Бурильная Толстостенная(ТБТ) L-8300 мм (850:1163)"}>{"Труба Бурильная Толстостенная(ТБТ) L-8300 мм"}</p>
          <p className="figma-node node-equipment-group_101--_-_-_l-2000_-850-1164" title={"Труба Бурильная Толстостенная(ТБТ) L-2000 мм (850:1164)"}>{"Труба Бурильная Толстостенная(ТБТ) L-2000 мм"}</p>
          <p className="figma-node node-equipment-group_101--_-_-_89-150-850-1165" title={"Элеватор двухштропный ЭД 89-150 (850:1165)"}>{"Элеватор двухштропный ЭД 89-150 "}</p>
          <p className="figma-node node-equipment-group_101-120--_-_-_-850-1166" title={"120-тонный силовой гидравлический вертлюг (850:1166)"}>{"120-тонный силовой гидравлический вертлюг"}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1167" title={"1 шт. (850:1167)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_101-11_-850-1168" title={"11 м (850:1168)"}>{"11 м"}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1169" title={"1 шт. (850:1169)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1170" title={"1 шт. (850:1170)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1171" title={"1 шт. (850:1171)"}>{"1 шт."}</p>
          <p className="figma-node node-equipment-group_101-850-1172" title={"комплект (850:1172)"}>{"комплект"}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1173" title={"1 ед. (850:1173)"}>{"1 ед."}</p>
          <p className="figma-node node-equipment-group_101-2_-850-1174" title={"2 ед. (850:1174)"}>{"2 ед."}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1175" title={"1 ед. (850:1175)"}>{"1 ед."}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1176" title={"1 ед. (850:1176)"}>{"1 ед."}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1177" title={"1 ед. (850:1177)"}>{"1 ед."}</p>
          <p className="figma-node node-equipment-group_101-1_-850-1178" title={"1 ед. (850:1178)"}>{"1 ед."}</p>
          <p className="figma-node node-equipment-group_101--_-850-1179" title={"Седельный тягач (850:1179)"}>{"Седельный тягач"}</p>
          <p className="figma-node node-equipment-group_101--_-_--320-850-1180" title={"Цементировочный агрегат ЦА-320 (850:1180)"}>{"Цементировочный агрегат ЦА-320"}</p>
          <p className="figma-node node-equipment-group_101--_-_25_-850-1181" title={"Автокран грузоподъемность 25 тн. (850:1181)"}>{"Автокран грузоподъемность 25 тн."}</p>
          <p className="figma-node node-equipment-group_101-850-1182" title={"ППУ (850:1182)"}>{"ППУ"}</p>
          <p className="figma-node node-equipment-group_101--_-_-_-_-850-1183" title={"Оперативная техника для перевозки персонала (850:1183)"}>{"Оперативная техника для перевозки персонала"}</p>
          <p className="figma-node node-equipment-group_101--_-_-_-850-1184" title={"Станция контроля параметров жидкости (850:1184)"}>{"Станция контроля параметров жидкости"}</p>
          <p className="figma-node node-equipment-group_101-850-1198" title={"Оборудование (850:1198)"}>{"Оборудование"}</p>
          <p className="figma-node node-equipment-group_101-850-1237" title={"СПТ (850:1237)"}>{"СПТ"}</p>
          <img loading="lazy" decoding="async" className="figma-node node-equipment-group_101-vector_49-850-1306" title={"Vector 49 (850:1306)"} src="/generated-assets/vectors/850_1306.png" alt={"Vector 49"} />
          <p className="figma-node node-equipment-group_101--_-_-_-_-_-850-1192" title={"Стандартный комплект оборудования для вырезки окна (850:1192)"}>{"Стандартный комплект оборудования для вырезки окна"}</p>
        </div>
      </div>
    </main>
  );
}
