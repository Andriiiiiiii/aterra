import EquipmentImageCarousel from "../components/services/EquipmentImageCarousel.jsx";

const DESKTOP_RESULT_REVEAL_INITIAL_STYLE = {
  visibility: "hidden",
  opacity: 0,
  transform: "translateY(18px)",
};

function renderDesktopSection(section, service) {
  switch (section) {
    case 1:
      return (
        <>
          <div className="figma-node node-services-rectangle_130-296-914" title={"Rectangle 130 (296:914)"} />
          <div className="figma-node node-services-rectangle_131-296-925" title={"Rectangle 131 (296:925)"} />
          <div className="figma-node node-services-rectangle_132-296-926" title={"Rectangle 132 (296:926)"} />
          <div className="figma-node node-services-rectangle_133-296-927" title={"Rectangle 133 (296:927)"} />
          <p className="figma-node node-services--_-_-_-296-912" title={"разрядка скважин после грп (296:912)"}>{"разрядка скважин после грп"}</p>
          <p className="figma-node node-services-296-924" title={"подход (296:924)"}>{"подход"}</p>
          <p className="figma-node node-services-296-934" title={"результат (296:934)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"результат"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-296-913" title={"Выполняем комплекс работ по контролируемому сбросу давления технологических жидкостей и газов из ствола скважины после проведения ГРП. (296:913)"}>{"Выполняем комплекс работ по контролируемому сбросу давления технологических жидкостей и газов из ствола скважины после проведения ГРП."}</p>
          <p className="figma-node node-services-296-915" title={"цель (296:915)"}>{"цель"}</p>
          <p className="figma-node node-services--_-_-296-928" title={"Анализ и планирование (296:928)"}>{"Анализ и планирование"}</p>
          <p className="figma-node node-services--_-296-930" title={"Контролируемое выполнение (296:930)"}>{"Контролируемое выполнение"}</p>
          <p className="figma-node node-services--_-296-932" title={"Приоритет безопасности (296:932)"}>{"Приоритет безопасности"}</p>
          <p className="figma-node node-services--_-_-296-916" title={"Снижение пластового давления (296:916)"}>{"Снижение пластового давления"}</p>
          <p className="figma-node node-services--_-_-_-_-_-296-929" title={"Изучаем паспорт ГРП, рассчитываем параметры разрядки. (296:929)"}>{"Изучаем паспорт ГРП, рассчитываем параметры разрядки."}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-_-_-296-931" title={"Работы ведутся с применением автоматизированной системы мониторинга расхода и давления в реальном времени. (296:931)"}>{"Работы ведутся с применением автоматизированной системы мониторинга расхода и давления в реальном времени."}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_100-_-_-296-933" title={"Используем газоанализаторы по периметру и емкости с направленной вытяжкой для 100% контроля среды (296:933)"}>{"Используем газоанализаторы по периметру и емкости с направленной вытяжкой для 100% контроля среды"}</p>
          <div className="figma-node node-services-subtract-340-359" title={"Subtract (340:359)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-subtract-340-359-vec-d" src="/generated-assets/vectors/340_359.webp" alt={"Subtract"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-subtract-340-359-vec-m" src="/generated-assets/vectors/681_2388.webp" alt={"Subtract"} />
          </div>
          <p className="figma-node node-services-1-296-947" title={"1 (296:947)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"1"}</p>
          <p className="figma-node node-services-2-296-948" title={"2 (296:948)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"2"}</p>
          <p className="figma-node node-services-3-296-949" title={"3 (296:949)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"3"}</p>
          <p className="figma-node node-services-296-941" title={"Безопасность (296:941)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Безопасность"}</p>
          <p className="figma-node node-services--_-296-943" title={"Ислючение рисков (296:943)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Ислючение рисков"}</p>
          <p className="figma-node node-services-296-945" title={"Отчет (296:945)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Отчет"}</p>
          <p className="figma-node node-services--_-_-_-_-_-296-942" title={"Скважина выведена на безопасный режим работы. (296:942)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Скважина выведена на безопасный режим работы.\r"}</p>
          <p className="figma-node node-services--_-_-_-_-_-296-944" title={"Исключены риски для персонала и экологии. (296:944)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Исключены риски для персонала и экологии.\r"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-296-946" title={"Получен документированный отчет для закрытия этапа работ. (296:946)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Получен документированный отчет для закрытия этапа работ.\r"}</p>
          {service?.equipmentDisplayMode === "static" ? (
            <div
              className="figma-node node-services-rectangle_116-296-950"
              title="Изображение оборудования"
              style={{
                backgroundImage: service.equipmentImages?.[0]?.src
                  ? `url("${service.equipmentImages[0].src}")`
                  : "none",
                left: "calc(730 * var(--figma-scale))",
                top: "calc(1508 * var(--figma-scale))",
                width: "calc(640 * var(--figma-scale))",
                height: "calc(480 * var(--figma-scale))",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                filter: "brightness(0.5)",
              }}
            />
          ) : (
            <EquipmentImageCarousel
              variant="desktop"
              images={service?.equipmentImages?.map((image) => image.src) || []}
            />
          )}
          <div className="figma-node node-services-frame_35-296-953" title={"Frame 35 (296:953)"}>
            <p className="figma-node node-services-frame_35-296-954" title={"Подробнее (296:954)"}>{"Подробнее"}</p>
          </div>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-296-955" title={"Работы выполняются с помощью нашего специализированного комплекса для разрядки (296:955)"}>{"Работы выполняются с помощью нашего специализированного комплекса для разрядки"}</p>
          <p className="figma-node node-services--_-_-296-956" title={"Инструменты и оборудование (296:956)"}>{"Инструменты и оборудование"}</p>
        </>
      );
    case 2:
      return (
        <>
          <div className="figma-node node-services-photo_2026-04-10_12-04-50-photoroom_1-669-263" title={"photo_2026-04-10_12-04-50-Photoroom 1 (669:263)"} />
          <div className="figma-node node-services-vector_9-296-1008" title={"Vector 9 (296:1008)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-vector_9-296-1008-vec-d" src="/lomanaya.png" alt={"Vector 9"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-vector_9-296-1008-vec-m" src="/lomanaya.png" alt={"Vector 9"} />
          </div>
          <div className="figma-node node-services-rectangle_134-296-1000" title={"Rectangle 134 (296:1000)"} />
          <div className="figma-node node-services-rectangle_135-296-1001" title={"Rectangle 135 (296:1001)"} />
          <div className="figma-node node-services-rectangle_136-296-1002" title={"Rectangle 136 (296:1002)"} />
          <div className="figma-node node-services-rectangle_137-296-1003" title={"Rectangle 137 (296:1003)"} />
          <p className="figma-node node-services--_-_-_-_-_-296-1004" title={"Работы с применением верхнего силового привода (296:1004)"}>{"Работы с применением верхнего силового привода"}</p>
          <p className="figma-node node-services-296-1005" title={"подход (296:1005)"}>{"подход"}</p>
          <p className="figma-node node-services-296-1006" title={"результат (296:1006)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"результат"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_logan_120_-_-_-_-_-_-_-_-_-_-_-_-_-_-296-1007" title={"Предоставляем мобильное звено на базе верхнего силового привода (ВСП) Logan 120 т и выполняем полный цикл работ по подготовке скважины к боковому стволу или ремонту. (296:1007)"}>{"Предоставляем мобильное звено на базе верхнего силового привода (ВСП) Logan 120 т и выполняем полный цикл работ по подготовке скважины к боковому стволу или ремонту."}</p>
          <p className="figma-node node-services-296-1009" title={"цель (296:1009)"}>{"цель"}</p>
          <p className="figma-node node-services-296-1010" title={"Мобильность (296:1010)"}>{"Мобильность"}</p>
          <p className="figma-node node-services--_-296-1014" title={"Комплексное решение (296:1014)"}>{"Комплексное решение"}</p>
          <p className="figma-node node-services--_-296-1015" title={"Технология КФРГ (296:1015)"}>{"Технология КФРГ"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-296-1016" title={"Минимизация риска повреждения обсадной колонны и простоев (296:1016)"}>{"Минимизация риска повреждения обсадной колонны и простоев"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-296-1017" title={"Звено ВСП на бортовой СПТ оперативно прибывает на объект. (296:1017)"}>{"Звено ВСП на бортовой СПТ оперативно прибывает на объект."}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-296-1021" title={"От вырезки окна в обсадной колонне до фрезерования и райбирования. (296:1021)"}>{"От вырезки окна в обсадной колонне до фрезерования и райбирования."}</p>
          <p className="figma-node node-services--_-_-_-_-----_-_-_-_-_-_-_-_-_-_-_-_-_-296-1022" title={"Для вырезки окна используем клин-фрезу-райбер, который позволяет выполнить операцию за один спуск, без герметизации колонны и риска шламования (296:1022)"}>{"Для вырезки окна используем клин-фрезу-райбер, который позволяет выполнить операцию за один спуск, без герметизации колонны и риска шламования"}</p>
          <div className="figma-node node-services-subtract-669-258" title={"Subtract (669:258)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-subtract-669-258-vec-d" src="/generated-assets/vectors/340_359.webp" alt={"Subtract"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-subtract-669-258-vec-m" src="/generated-assets/vectors/681_2388.webp" alt={"Subtract"} />
          </div>
          <p className="figma-node node-services-1-296-1023" title={"1 (296:1023)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"1"}</p>
          <p className="figma-node node-services-2-296-1024" title={"2 (296:1024)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"2"}</p>
          <p className="figma-node node-services-3-296-1025" title={"3 (296:1025)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"3"}</p>
          <p className="figma-node node-services-296-1011" title={"Скорость (296:1011)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Скорость"}</p>
          <p className="figma-node node-services-296-1012" title={"Точность (296:1012)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Точность"}</p>
          <p className="figma-node node-services-296-1013" title={"Минимизация (296:1013)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Минимизация"}</p>
          <p className="figma-node node-services-c-_-_-_-_-_-_-_-_-296-1018" title={"Cокращение времени проведения КРС за счет исключения лишних спусков. (296:1018)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Cокращение времени проведения КРС за счет исключения лишних спусков."}</p>
          <p className="figma-node node-services--_-_-_-296-1019" title={"Высокая точность выполнения работ (296:1019)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Высокая точность выполнения работ"}</p>
          <p className="figma-node node-services--_-_-_-_-_-296-1020" title={"Минимизация механического воздействия на эксплуатационную колонну. (296:1020)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Минимизация механического воздействия на эксплуатационную колонну."}</p>
          <div className="figma-node node-services-frame_37-296-1037" title={"Frame 37 (296:1037)"}>
            <p className="figma-node node-services-frame_37-296-1038" title={"Подробнее (296:1038)"}>{"Подробнее"}</p>
          </div>
          <p className="figma-node node-services--_-_-_-_-_-_logan_-_-_-296-1039" title={"В работе используется комплекс оборудования ВСП Logan и технология КФРГ (296:1039)"}>{"В работе используется комплекс оборудования ВСП Logan и технология КФРГ"}</p>
          <p className="figma-node node-services--_-_-296-1040" title={"Инструменты и оборудование (296:1040)"}>{"Инструменты и оборудование"}</p>
        </>
      );
    case 3:
      return (
        <>
          <img loading="lazy" decoding="async" className="figma-node node-services-vector_11-296-1054" title={"Vector 11 (296:1054)"} src="/lomanaya.png" alt={"Vector 11"} />
          <div className="figma-node node-services-group_21-669-453" title={"Group 21 (669:453)"}>
            <div className="figma-node node-services-group_21-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-669-454" title={"d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-Photoroom 1 (669:454)"} />
          </div>
          <div className="figma-node node-services-group_22-669-458" title={"Group 22 (669:458)"}>
            <div className="figma-node node-services-group_22-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-669-452" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 5 (669:452)"} />
          </div>
          <div className="figma-node node-services-group_20-669-449" title={"Group 20 (669:449)"}>
            <div className="figma-node node-services-group_20-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-669-450" title={"accdee97-2d0b-402d-8b8a-a52e2f062d76-Photoroom 1 (669:450)"} />
          </div>
          <div className="figma-node node-services-rectangle_144-296-1046" title={"Rectangle 144 (296:1046)"} />
          <div className="figma-node node-services-rectangle_145-296-1047" title={"Rectangle 145 (296:1047)"} />
          <div className="figma-node node-services-rectangle_146-296-1048" title={"Rectangle 146 (296:1048)"} />
          <div className="figma-node node-services-rectangle_147-296-1049" title={"Rectangle 147 (296:1049)"} />
          <p className="figma-node node-services--_-_-_-_-296-1050" title={"Инженерное сопровождение спуска обсадных колонн (296:1050)"}>{"Инженерное сопровождение спуска обсадных колонн"}</p>
          <p className="figma-node node-services-296-1051" title={"подход (296:1051)"}>{"подход"}</p>
          <p className="figma-node node-services-296-1052" title={"результат (296:1052)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"результат"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-_-_-_-_-_-_-_-296-1053" title={"Оказываем полный комплекс услуг по техническому и технологическому сопровождению спуска обсадных колонн (в т.ч. Ø 178 мм), включая предоставление уникального оборудования и инженерную поддержку. (296:1053)"}>{"Оказываем полный комплекс услуг по техническому и технологическому сопровождению спуска обсадных колонн (в т.ч. Ø 178 мм), включая предоставление уникального оборудования и инженерную поддержку."}</p>
          <p className="figma-node node-services-296-1055" title={"цель (296:1055)"}>{"цель"}</p>
          <p className="figma-node node-services--_-296-1056" title={"Укрепление соединений (296:1056)"}>{"Укрепление соединений"}</p>
          <p className="figma-node node-services--_-296-1060" title={"Проработка ствола (296:1060)"}>{"Проработка ствола"}</p>
          <p className="figma-node node-services--_-296-1061" title={"Контроль цементирования (296:1061)"}>{"Контроль цементирования"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-296-1062" title={"Исключить риск «зависания» или повреждения обсадной колонны (296:1062)"}>{"Исключить риск «зависания» или повреждения обсадной колонны"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-_40_000_-296-1063" title={"Используем моментоповышающие кольца для стандартных муфт, повышая крутящий момент соединений до 40 000 Н·м. (296:1063)"}>{"Используем моментоповышающие кольца для стандартных муфт, повышая крутящий момент соединений до 40 000 Н·м."}</p>
          <p className="figma-node node-services--_-_-_-_-_---_-_-_-_-_-_-_-_-_-296-1067" title={"Применяем прорабатывающий роторный башмак и калибратор-турбулизатор для прохождения зон обвалов и сужений без подъема колонны. (296:1067)"}>{"Применяем прорабатывающий роторный башмак и калибратор-турбулизатор для прохождения зон обвалов и сужений без подъема колонны."}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-_-_-296-1068" title={"Устанавливаем обратные клапаны с легкоразбуриваемыми пробками для четкой фиксации окончания продавки. (296:1068)"}>{"Устанавливаем обратные клапаны с легкоразбуриваемыми пробками для четкой фиксации окончания продавки."}</p>
          <div className="figma-node node-services-subtract-669-442" title={"Subtract (669:442)"}>
            <img loading="lazy" decoding="async" className="figma-vec-desktop node-services-subtract-669-442-vec-d" src="/generated-assets/vectors/340_359.webp" alt={"Subtract"} />
            <img loading="lazy" decoding="async" className="figma-vec-mobile node-services-subtract-669-442-vec-m" src="/generated-assets/vectors/681_2388.webp" alt={"Subtract"} />
          </div>
          <p className="figma-node node-services-1-296-1069" title={"1 (296:1069)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"1"}</p>
          <p className="figma-node node-services-2-296-1070" title={"2 (296:1070)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"2"}</p>
          <p className="figma-node node-services-3-296-1071" title={"3 (296:1071)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"3"}</p>
          <p className="figma-node node-services--_-296-1057" title={"Снижение риска (296:1057)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Снижение риска"}</p>
          <p className="figma-node node-services-296-1058" title={"Точность (296:1058)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Точность"}</p>
          <p className="figma-node node-services-296-1059" title={"Отпимизация (296:1059)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Отпимизация"}</p>
          <p className="figma-node node-services--_-_-_-_-_-_-_-296-1064" title={"Снижение риска аварий при спуске в осложненных условиях. (296:1064)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Снижение риска аварий при спуске в осложненных условиях."}</p>
          <p className="figma-node node-services--_-_-_-_-296-1065" title={"Обеспечение проектной глубины установки колонны. (296:1065)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Обеспечение проектной глубины установки колонны."}</p>
          <p className="figma-node node-services--_-_-_-296-1066" title={"Повышение качества последующего цементирования. (296:1066)"} style={DESKTOP_RESULT_REVEAL_INITIAL_STYLE}>{"Повышение качества последующего цементирования."}</p>
          <div className="figma-node node-services-frame_38-296-1075" title={"Frame 38 (296:1075)"}>
            <p className="figma-node node-services-frame_38-296-1076" title={"Подробнее (296:1076)"}>{"Подробнее"}</p>
          </div>
          <p className="figma-node node-services--_-_-_-_-_-_-_-_-296-1077" title={"В основе услуги лежит комплекс оборудования для крепления скважин (296:1077)"}>{"В основе услуги лежит комплекс оборудования для крепления скважин"}</p>
          <p className="figma-node node-services--_-_-296-1078" title={"Инструменты и оборудование (296:1078)"}>{"Инструменты и оборудование"}</p>
        </>
      );
    default:
      return null;
  }
}

function renderMobileSection(section) {
  switch (section) {
    case 1:
      return (
        <>
          <div className="figma-node node-services-slide3-2-41" title={"slide3 (2:41)"}>
            <div className="figma-node node-services-slide3-subtract-2-42" title={"Subtract (2:42)"}>
              <div className="figma-node node-slide3-subtract-image_43-2-43" title={"image 43 (2:43)"} />
              <div className="figma-node node-slide3-subtract-vector_7-2-44" title={"Vector 7 (2:44)"} />
            </div>
            <p className="figma-node node-services-slide3-2-45" title={"результат (2:45)"}>{"результат"}</p>
            <p className="figma-node node-services-slide3-2-46" title={"Безопасность (2:46)"}>{"Безопасность"}</p>
            <p className="figma-node node-services-slide3--_-2-47" title={"Ислючение рисков (2:47)"}>{"Ислючение рисков"}</p>
            <p className="figma-node node-services-slide3-2-48" title={"Отчет (2:48)"}>{"Отчет"}</p>
            <p className="figma-node node-services-slide3--_-_-_-_-_-2-49" title={"Скважина выведена на безопасный режим работы. (2:49)"}>{"Скважина выведена на безопасный режим работы.\r"}</p>
            <p className="figma-node node-services-slide3--_-_-_-_-_-2-50" title={"Исключены риски для персонала и экологии. (2:50)"}>{"Исключены риски для персонала и экологии.\r"}</p>
            <p className="figma-node node-services-slide3--_-_-_-_-_-_-2-51" title={"Получен документированный отчет для закрытия этапа работ. (2:51)"}>{"Получен документированный отчет для закрытия этапа работ.\r"}</p>
            <p className="figma-node node-services-slide3-1-2-52" title={"1 (2:52)"}>{"1"}</p>
            <p className="figma-node node-services-slide3-2-2-53" title={"2 (2:53)"}>{"2"}</p>
            <p className="figma-node node-services-slide3-3-2-54" title={"3 (2:54)"}>{"3"}</p>
          </div>
          <div className="figma-node node-services-slide2-2-92" title={"slide2 (2:92)"}>
            <div className="figma-node node-services-slide2-vector_5-2-93" title={"Vector 5 (2:93)"} />
            <div className="figma-node node-services-slide2-rectangle_130-2-94" title={"Rectangle 130 (2:94)"} />
            <div className="figma-node node-services-slide2-rectangle_131-2-95" title={"Rectangle 131 (2:95)"} />
            <div className="figma-node node-services-slide2-rectangle_132-2-96" title={"Rectangle 132 (2:96)"} />
            <div className="figma-node node-services-slide2-rectangle_133-2-97" title={"Rectangle 133 (2:97)"} />
            <p className="figma-node node-services-slide2--_-_-_-2-98" title={"разрядка скважин после грп (2:98)"}>{"разрядка скважин после грп"}</p>
            <p className="figma-node node-services-slide2-2-99" title={"подход (2:99)"}>{"подход"}</p>
            <p className="figma-node node-services-slide2--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-_-2-100" title={"Выполняем комплекс работ по контролируемому сбросу давления технологических жидкостей и газов из ствола скважины после проведения ГРП. (2:100)"}>{"Выполняем комплекс работ по контролируемому сбросу давления технологических жидкостей и газов из ствола скважины после проведения ГРП."}</p>
            <div className="figma-node node-services-slide2-vector_6-2-101" title={"Vector 6 (2:101)"} />
            <p className="figma-node node-services-slide2-2-102" title={"цель (2:102)"}>{"цель"}</p>
            <p className="figma-node node-services-slide2--_-_-2-103" title={"Анализ и планирование (2:103)"}>{"Анализ и планирование"}</p>
            <p className="figma-node node-services-slide2--_-2-104" title={"Контролируемое выполнение (2:104)"}>{"Контролируемое выполнение"}</p>
            <p className="figma-node node-services-slide2--_-2-105" title={"Приоритет безопасности (2:105)"}>{"Приоритет безопасности"}</p>
            <p className="figma-node node-services-slide2--_-_-2-106" title={"Снижение пластового давления (2:106)"}>{"Снижение пластового давления"}</p>
            <div className="figma-node node-services-slide2-rectangle_183-2-270" title={"Rectangle 183 (2:270)"} />
            <div className="figma-node node-services-slide2-rectangle_184-2-271" title={"Rectangle 184 (2:271)"} />
            <div className="figma-node node-services-slide2-rectangle_185-2-272" title={"Rectangle 185 (2:272)"} />
            <p className="figma-node node-services-slide2--_-_-_-_-_-2-107" title={"Изучаем паспорт ГРП, рассчитываем параметры разрядки. (2:107)"}>{"Изучаем паспорт ГРП, рассчитываем параметры разрядки."}</p>
            <p className="figma-node node-services-slide2--_-_-_-_-_-_-_-_-_-_-_-_-2-108" title={"Работы ведутся с применением автоматизированной системы мониторинга расхода и давления в реальном времени. (2:108)"}>{"Работы ведутся с применением автоматизированной системы мониторинга расхода и давления в реальном времени."}</p>
            <p className="figma-node node-services-slide2--_-_-_-_-_-_-_-_-_-_100-_-_-2-109" title={"Используем газоанализаторы по периметру и емкости с направленной вытяжкой для 100% контроля среды (2:109)"}>{"Используем газоанализаторы по периметру и емкости с направленной вытяжкой для 100% контроля среды"}</p>
          </div>
          <div className="figma-node node-services-slide4-2-147" title={"slide4 (2:147)"}>
            <div className="figma-node node-services-slide4-rectangle_116-2-148" title={"Rectangle 116 (2:148)"} />
            <div className="figma-node node-services-slide4-rectangle_117-2-149" title={"Rectangle 117 (2:149)"} />
            <div className="figma-node node-services-slide4-rectangle_118-2-150" title={"Rectangle 118 (2:150)"} />
            <div className="figma-node node-services-slide4-frame_35-2-151" title={"Frame 35 (2:151)"}>
              <p className="figma-node node-slide4-frame_35-2-152" title={"Подробнее (2:152)"}>{"Подробнее"}</p>
            </div>
            <p className="figma-node node-services-slide4--_-_-_-_-_-_-_-_-2-153" title={"Работы выполняются с помощью нашего специализированного комплекса для разрядки (2:153)"}>{"Работы выполняются с помощью нашего специализированного комплекса для разрядки"}</p>
            <p className="figma-node node-services-slide4--_-_-2-154" title={"Инструменты и оборудование (2:154)"}>{"Инструменты и оборудование"}</p>
          </div>
        </>
      );
    case 2:
      return (
        <>
          <div className="figma-node node-services-slide6-2-27" title={"slide6 (2:27)"}>
            <div className="figma-node node-services-slide6-subtract-2-28" title={"Subtract (2:28)"}>
              <div className="figma-node node-slide6-subtract-image_43-2-29" title={"image 43 (2:29)"} />
              <div className="figma-node node-slide6-subtract-rectangle_193-2-244" title={"Rectangle 193 (2:244)"} />
              <div className="figma-node node-slide6-subtract-vector_7-2-30" title={"Vector 7 (2:30)"} />
            </div>
            <p className="figma-node node-services-slide6-2-31" title={"результат (2:31)"}>{"результат"}</p>
            <p className="figma-node node-services-slide6-2-32" title={"Скорость (2:32)"}>{"Скорость"}</p>
            <p className="figma-node node-services-slide6-2-33" title={"Точность (2:33)"}>{"Точность"}</p>
            <p className="figma-node node-services-slide6-2-34" title={"Минимизация (2:34)"}>{"Минимизация"}</p>
            <p className="figma-node node-services-slide6-c-_-_-_-_-_-_-_-_-2-35" title={"Cокращение времени проведения КРС за счет исключения лишних спусков. (2:35)"}>{"Cокращение времени проведения КРС за счет исключения лишних спусков."}</p>
            <p className="figma-node node-services-slide6--_-_-_-2-36" title={"Высокая точность выполнения работ (2:36)"}>{"Высокая точность выполнения работ"}</p>
            <p className="figma-node node-services-slide6--_-_-_-_-_-2-37" title={"Минимизация механического воздействия на эксплуатационную колонну. (2:37)"}>{"Минимизация механического воздействия на эксплуатационную колонну."}</p>
            <p className="figma-node node-services-slide6-1-2-38" title={"1 (2:38)"}>{"1"}</p>
            <p className="figma-node node-services-slide6-2-2-39" title={"2 (2:39)"}>{"2"}</p>
            <p className="figma-node node-services-slide6-3-2-40" title={"3 (2:40)"}>{"3"}</p>
          </div>
          <div className="figma-node node-services-slide5-2-110" title={"slide5 (2:110)"}>
            <div className="figma-node node-services-slide5-vector_7-2-111" title={"Vector 7 (2:111)"} />
            <div className="figma-node node-services-slide5-vector_8-2-282" title={"Vector 8 (2:282)"} />
            <div className="figma-node node-services-slide5-rectangle_134-2-112" title={"Rectangle 134 (2:112)"} />
            <div className="figma-node node-services-slide5-rectangle_135-2-113" title={"Rectangle 135 (2:113)"} />
            <div className="figma-node node-services-slide5-rectangle_136-2-114" title={"Rectangle 136 (2:114)"} />
            <div className="figma-node node-services-slide5-rectangle_137-2-115" title={"Rectangle 137 (2:115)"} />
            <p className="figma-node node-services-slide5--_-_-_-_-_-2-116" title={"Работы с применением верхнего силового привода (2:116)"}>{"Работы с применением верхнего силового привода"}</p>
            <p className="figma-node node-services-slide5-2-117" title={"подход (2:117)"}>{"подход"}</p>
            <p className="figma-node node-services-slide5--_-_-_-_-_-_-_-_-_logan_120_-_-_-_-_-_-_-_-_-_-_-_-_-_-2-118" title={"Предоставляем мобильное звено на базе верхнего силового привода (ВСП) Logan 120 т и выполняем полный цикл работ по подготовке скважины к боковому стволу или ремонту. (2:118)"}>{"Предоставляем мобильное звено на базе верхнего силового привода (ВСП) Logan 120 т и выполняем полный цикл работ по подготовке скважины к боковому стволу или ремонту."}</p>
            <div className="figma-node node-services-slide5-rectangle_186-2-286" title={"Rectangle 186 (2:286)"} />
            <div className="figma-node node-services-slide5-vector_9-2-119" title={"Vector 9 (2:119)"} />
            <p className="figma-node node-services-slide5-2-120" title={"цель (2:120)"}>{"цель"}</p>
            <p className="figma-node node-services-slide5-2-121" title={"Мобильность (2:121)"}>{"Мобильность"}</p>
            <p className="figma-node node-services-slide5--_-2-122" title={"Комплексное решение (2:122)"}>{"Комплексное решение"}</p>
            <p className="figma-node node-services-slide5--_-2-123" title={"Технология КФРГ (2:123)"}>{"Технология КФРГ"}</p>
            <p className="figma-node node-services-slide5--_-_-_-_-_-_-2-124" title={"Минимизация риска повреждения обсадной колонны и простоев (2:124)"}>{"Минимизация риска повреждения обсадной колонны и простоев"}</p>
            <div className="figma-node node-services-slide5-rectangle_187-2-289" title={"Rectangle 187 (2:289)"} />
            <div className="figma-node node-services-slide5-rectangle_188-2-290" title={"Rectangle 188 (2:290)"} />
            <div className="figma-node node-services-slide5-rectangle_189-2-291" title={"Rectangle 189 (2:291)"} />
            <p className="figma-node node-services-slide5--_-_-_-_-_-_-_-_-2-125" title={"Звено ВСП на бортовой СПТ оперативно прибывает на объект. (2:125)"}>{"Звено ВСП на бортовой СПТ оперативно прибывает на объект."}</p>
            <p className="figma-node node-services-slide5--_-_-_-_-_-_-_-_-_-2-126" title={"От вырезки окна в обсадной колонне до фрезерования и райбирования. (2:126)"}>{"От вырезки окна в обсадной колонне до фрезерования и райбирования."}</p>
            <p className="figma-node node-services-slide5--_-_-_-_-----_-_-_-_-_-_-_-_-_-_-_-_-_-2-127" title={"Для вырезки окна используем клин-фрезу-райбер, который позволяет выполнить операцию за один спуск, без герметизации колонны и риска шламования (2:127)"}>{"Для вырезки окна используем клин-фрезу-райбер, который позволяет выполнить операцию за один спуск, без герметизации колонны и риска шламования"}</p>
          </div>
          <div className="figma-node node-services-slide7-2-155" title={"slide7 (2:155)"}>
            <div className="figma-node node-services-slide7-photo_2026-04-10_12-04-50-photoroom_1-2-156" title={"photo_2026-04-10_12-04-50-Photoroom 1 (2:156)"} />
            <div className="figma-node node-services-slide7-frame_37-2-157" title={"Frame 37 (2:157)"}>
              <p className="figma-node node-slide7-frame_37-2-158" title={"Подробнее (2:158)"}>{"Подробнее"}</p>
            </div>
            <p className="figma-node node-services-slide7--_-_-_-_-_-_logan_-_-_-2-159" title={"В работе используется комплекс оборудования ВСП Logan и технология КФРГ (2:159)"}>{"В работе используется комплекс оборудования ВСП Logan и технология КФРГ"}</p>
            <p className="figma-node node-services-slide7--_-_-2-160" title={"Инструменты и оборудование (2:160)"}>{"Инструменты и оборудование"}</p>
          </div>
        </>
      );
    case 3:
      return (
        <>
          <div className="figma-node node-services-slide9-2-13" title={"slide9 (2:13)"}>
            <div className="figma-node node-services-slide9-subtract-2-14" title={"Subtract (2:14)"}>
              <div className="figma-node node-slide9-subtract-image_43-2-15" title={"image 43 (2:15)"} />
              <div className="figma-node node-slide9-subtract-rectangle_193-2-230" title={"Rectangle 193 (2:230)"} />
              <div className="figma-node node-slide9-subtract-vector_7-2-16" title={"Vector 7 (2:16)"} />
            </div>
            <p className="figma-node node-services-slide9-2-17" title={"результат (2:17)"}>{"результат"}</p>
            <p className="figma-node node-services-slide9--_-2-18" title={"Снижение риска (2:18)"}>{"Снижение риска"}</p>
            <p className="figma-node node-services-slide9-2-19" title={"Точность (2:19)"}>{"Точность"}</p>
            <p className="figma-node node-services-slide9-2-20" title={"Отпимизация (2:20)"}>{"Отпимизация"}</p>
            <p className="figma-node node-services-slide9--_-_-_-_-_-_-_-2-21" title={"Снижение риска аварий при спуске в осложненных условиях. (2:21)"}>{"Снижение риска аварий при спуске в осложненных условиях."}</p>
            <p className="figma-node node-services-slide9--_-_-_-_-2-22" title={"Обеспечение проектной глубины установки колонны. (2:22)"}>{"Обеспечение проектной глубины установки колонны."}</p>
            <p className="figma-node node-services-slide9--_-_-_-2-23" title={"Повышение качества последующего цементирования. (2:23)"}>{"Повышение качества последующего цементирования."}</p>
            <p className="figma-node node-services-slide9-1-2-24" title={"1 (2:24)"}>{"1"}</p>
            <p className="figma-node node-services-slide9-2-2-25" title={"2 (2:25)"}>{"2"}</p>
            <p className="figma-node node-services-slide9-3-2-26" title={"3 (2:26)"}>{"3"}</p>
            <p className="figma-node node-services-slide9-2-236" title={"Скорость (2:236)"}>{"Скорость"}</p>
            <p className="figma-node node-services-slide9--_-_-_-2-240" title={"Высокая точность выполнения работ (2:240)"}>{"Высокая точность выполнения работ"}</p>
            <p className="figma-node node-services-slide9--_-_-_-_-_-2-241" title={"Минимизация механического воздействия на эксплуатационную колонну. (2:241)"}>{"Минимизация механического воздействия на эксплуатационную колонну."}</p>
          </div>
          <div className="figma-node node-services-slide8-2-128" title={"slide8 (2:128)"}>
            <div className="figma-node node-services-slide8-group_50-2-129" title={"Group 50 (2:129)"}>
              <div className="figma-node node-slide8-group_50-vector_10-2-130" title={"Vector 10 (2:130)"} />
              <div className="figma-node node-slide8-group_50-rectangle_144-2-131" title={"Rectangle 144 (2:131)"} />
              <div className="figma-node node-slide8-group_50-rectangle_145-2-132" title={"Rectangle 145 (2:132)"} />
              <div className="figma-node node-slide8-group_50-rectangle_146-2-133" title={"Rectangle 146 (2:133)"} />
              <div className="figma-node node-slide8-group_50-rectangle_147-2-134" title={"Rectangle 147 (2:134)"} />
              <p className="figma-node node-slide8-group_50--_-_-_-_-2-135" title={"Инженерное сопровождение спуска обсадных колонн (2:135)"}>{"Инженерное сопровождение спуска обсадных колонн"}</p>
              <p className="figma-node node-slide8-group_50-2-136" title={"подход (2:136)"}>{"подход"}</p>
              <p className="figma-node node-slide8-group_50--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-_-_-_-_-_-_-_-2-137" title={"Оказываем полный комплекс услуг по техническому и технологическому сопровождению спуска обсадных колонн (в т.ч. Ø 178 мм), включая предоставление уникального оборудования и инженерную поддержку. (2:137)"}>{"Оказываем полный комплекс услуг по техническому и технологическому сопровождению спуска обсадных колонн (в т.ч. Ø 178 мм), включая предоставление уникального оборудования и инженерную поддержку."}</p>
              <div className="figma-node node-slide8-group_50-vector_11-2-138" title={"Vector 11 (2:138)"} />
              <p className="figma-node node-slide8-group_50-2-139" title={"цель (2:139)"}>{"цель"}</p>
              <p className="figma-node node-slide8-group_50--_-2-140" title={"Укрепление соединений (2:140)"}>{"Укрепление соединений"}</p>
              <p className="figma-node node-slide8-group_50--_-2-141" title={"Проработка ствола (2:141)"}>{"Проработка ствола"}</p>
              <p className="figma-node node-slide8-group_50--_-2-142" title={"Контроль цементирования (2:142)"}>{"Контроль цементирования"}</p>
              <p className="figma-node node-slide8-group_50--_-_-_-_-_-_-2-143" title={"Исключить риск «зависания» или повреждения обсадной колонны (2:143)"}>{"Исключить риск «зависания» или повреждения обсадной колонны"}</p>
              <p className="figma-node node-slide8-group_50--_-_-_-_-_-_-_-_-_-_-_40_000_-2-144" title={"Используем моментоповышающие кольца для стандартных муфт, повышая крутящий момент соединений до 40 000 Н·м. (2:144)"}>{"Используем моментоповышающие кольца для стандартных муфт, повышая крутящий момент соединений до 40 000 Н·м."}</p>
              <p className="figma-node node-slide8-group_50--_-_-_-_-_---_-_-_-_-_-_-_-_-_-2-145" title={"Применяем прорабатывающий роторный башмак и калибратор-турбулизатор для прохождения зон обвалов и сужений без подъема колонны. (2:145)"}>{"Применяем прорабатывающий роторный башмак и калибратор-турбулизатор для прохождения зон обвалов и сужений без подъема колонны."}</p>
              <p className="figma-node node-slide8-group_50--_-_-_-_-_-_-_-_-_-_-2-146" title={"Устанавливаем обратные клапаны с легкоразбуриваемыми пробками для четкой фиксации окончания продавки. (2:146)"}>{"Устанавливаем обратные клапаны с легкоразбуриваемыми пробками для четкой фиксации окончания продавки."}</p>
            </div>
            <div className="figma-node node-services-slide8-vector_9-2-307" title={"Vector 9 (2:307)"} />
            <div className="figma-node node-services-slide8-vector_10-2-308" title={"Vector 10 (2:308)"} />
            <p className="figma-node node-services-slide8--_-_-_-_-2-309" title={"Инженерное сопровождение спуска обсадных колонн (2:309)"}>{"Инженерное сопровождение спуска обсадных колонн"}</p>
            <p className="figma-node node-services-slide8-2-310" title={"подход (2:310)"}>{"подход"}</p>
            <p className="figma-node node-services-slide8--_-_-_-_-_-_-_-_-_-_-_-_-_-_-_178_-_-_-_-_-_-_-_-2-311" title={"Оказываем полный комплекс услуг по техническому и технологическому сопровождению спуска обсадных колонн (в т.ч. Ø 178 мм), включая предоставление уникального оборудования и инженерную поддержку. (2:311)"}>{"Оказываем полный комплекс услуг по техническому и технологическому сопровождению спуска обсадных колонн (в т.ч. Ø 178 мм), включая предоставление уникального оборудования и инженерную поддержку."}</p>
            <div className="figma-node node-services-slide8-rectangle_190-2-312" title={"Rectangle 190 (2:312)"} />
            <p className="figma-node node-services-slide8-2-313" title={"цель (2:313)"}>{"цель"}</p>
            <p className="figma-node node-services-slide8--_-_-_-_-_-_-2-314" title={"Исключить риск «зависания» или повреждения обсадной колонны (2:314)"}>{"Исключить риск «зависания» или повреждения обсадной колонны"}</p>
            <div className="figma-node node-services-slide8-rectangle_191-2-315" title={"Rectangle 191 (2:315)"} />
            <div className="figma-node node-services-slide8-rectangle_192-2-316" title={"Rectangle 192 (2:316)"} />
            <div className="figma-node node-services-slide8-rectangle_193-2-317" title={"Rectangle 193 (2:317)"} />
            <p className="figma-node node-services-slide8--_-2-318" title={"Укрепление соединений (2:318)"}>{"Укрепление соединений"}</p>
            <p className="figma-node node-services-slide8--_-2-319" title={"Проработка ствола (2:319)"}>{"Проработка ствола"}</p>
            <p className="figma-node node-services-slide8--_-2-320" title={"Контроль цементирования (2:320)"}>{"Контроль цементирования"}</p>
            <p className="figma-node node-services-slide8--_-_-_-_-_-_-_-_-_-_-_40_000_-2-321" title={"Используем моментоповышающие кольца для стандартных муфт, повышая крутящий момент соединений до 40 000 Н·м. (2:321)"}>{"Используем моментоповышающие кольца для стандартных муфт, повышая крутящий момент соединений до 40 000 Н·м."}</p>
            <p className="figma-node node-services-slide8--_-_-_-_-_---_-_-_-_-_-_-_-_-_-2-322" title={"Применяем прорабатывающий роторный башмак и калибратор-турбулизатор для прохождения зон обвалов и сужений без подъема колонны. (2:322)"}>{"Применяем прорабатывающий роторный башмак и калибратор-турбулизатор для прохождения зон обвалов и сужений без подъема колонны."}</p>
            <p className="figma-node node-services-slide8--_-_-_-_-_-_-_-_-_-_-2-323" title={"Устанавливаем обратные клапаны с легкоразбуриваемыми пробками для четкой фиксации окончания продавки. (2:323)"}>{"Устанавливаем обратные клапаны с легкоразбуриваемыми пробками для четкой фиксации окончания продавки."}</p>
          </div>
          <div className="figma-node node-services-slide10-2-161" title={"slide10 (2:161)"}>
            <div className="figma-node node-services-slide10-group_21-2-162" title={"Group 21 (2:162)"}>
              <div className="figma-node node-slide10-group_21-d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-photoroom_1-2-163" title={"d3560a37-6323-4cbb-b0f3-a6c6ba1ca8f5-Photoroom 1 (2:163)"} />
              <div className="figma-node node-slide10-group_21-rectangle_159-2-164" title={"Rectangle 159 (2:164)"} />
            </div>
            <div className="figma-node node-services-slide10-frame_38-2-165" title={"Frame 38 (2:165)"}>
              <p className="figma-node node-slide10-frame_38-2-166" title={"Подробнее (2:166)"}>{"Подробнее"}</p>
            </div>
            <p className="figma-node node-services-slide10--_-_-_-_-_-_-_-_-2-167" title={"В основе услуги лежит комплекс оборудования для крепления скважин (2:167)"}>{"В основе услуги лежит комплекс оборудования для крепления скважин"}</p>
            <p className="figma-node node-services-slide10--_-_-2-168" title={"Инструменты и оборудование (2:168)"}>{"Инструменты и оборудование"}</p>
            <div className="figma-node node-services-slide10-group_22-2-169" title={"Group 22 (2:169)"}>
              <div className="figma-node node-slide10-group_22-aef068dd-0a3d-4ffb-b5f8-753652dab43c-photoroom_5-2-170" title={"aef068dd-0a3d-4ffb-b5f8-753652dab43c-Photoroom 5 (2:170)"} />
              <div className="figma-node node-slide10-group_22-rectangle_175-2-171" title={"Rectangle 175 (2:171)"} />
            </div>
            <div className="figma-node node-services-slide10-group_20-2-172" title={"Group 20 (2:172)"}>
              <div className="figma-node node-slide10-group_20-accdee97-2d0b-402d-8b8a-a52e2f062d76-photoroom_1-2-173" title={"accdee97-2d0b-402d-8b8a-a52e2f062d76-Photoroom 1 (2:173)"} />
              <div className="figma-node node-slide10-group_20-rectangle_174-2-174" title={"Rectangle 174 (2:174)"} />
            </div>
          </div>
        </>
      );
    default:
      return null;
  }
}

export default function HomeServiceSection({ variant, section, service }) {
  return variant === "mobile" ? renderMobileSection(section) : renderDesktopSection(section, service);
}
