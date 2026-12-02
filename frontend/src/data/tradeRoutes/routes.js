import { ancientAndMedievalRoutes } from "./ancientAndMedievalRoutes";
import { sultanateAndMughalInternalRoutes } from "./sultanateAndMughalInternalRoutes";
import { mughalAndEuropeanRoutes } from "./mughalAndEuropeanRoutes";
import { colonialAndModernRoutes } from "./colonialAndModernRoutes";

export const masterTradeRoutes = [
  ...ancientAndMedievalRoutes,
  ...sultanateAndMughalInternalRoutes,
  ...mughalAndEuropeanRoutes,
  ...colonialAndModernRoutes,
];