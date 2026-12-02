import { masterTradeRoutes } from "./tradeRoutes/routes";
import { historicalPorts } from "./tradeRoutes/ports";
import { historicalCommodities } from "./tradeRoutes/commodities";
import { tradingPowersData } from "./tradeRoutes/tradingPowers";
import { historicalSources } from "./tradeRoutes/sources";

export {
  masterTradeRoutes,
  historicalPorts,
  historicalCommodities,
  tradingPowersData,
  historicalSources,
};

// HistoricalMap.jsx-এর সাথে পূর্ণ সামঞ্জস্যপূর্ণ অ্যাডাপ্টার
export const historicalTradeRoutes = masterTradeRoutes.map((route) => ({
  ...route,
  category: route.routeType,
  categoryLabel:
    route.routeType === "maritime"
      ? "সামুদ্রিক রুট (Maritime)"
      : route.routeType === "riverine"
      ? "নদীপথ (Riverine)"
      : "স্থলপথ (Overland)",
  period: route.periodLabel,
  origin: route.origin.name,
  destination: route.destination.name,
  originObj: route.origin,
  destinationObj: route.destination,
  intermediateStops: route.stops.map((s) => s.name),
  background: route.historicalBackground,
  significance: route.historicalSignificance,
  confidence: route.evidenceLevel.toUpperCase(),
  coords: route.waypoints,
  resolvedSources: route.sources
    .map((srcId) => historicalSources[srcId])
    .filter(Boolean),
}));