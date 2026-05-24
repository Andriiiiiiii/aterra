import {
  createResponsiveScene,
  preloadResponsiveScene,
} from "./createResponsiveScene";

const MOBILE_QUERY = "(max-width: 1024px)";

const config = {
  name: "EquipmentResponsiveScene",
  query: MOBILE_QUERY,
  desktopLoader: () => import("./EquipmentScene"),
  mobileLoader: () => import("./EquipmentMobileV2Scene"),
};

export function preloadEquipmentResponsiveScene() {
  return preloadResponsiveScene(config);
}

export default createResponsiveScene(config);
