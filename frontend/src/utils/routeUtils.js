import { historicalTradeRoutes, historicalPorts } from "../data/mapLayersData";

export function filterTradeRoutes(routes, filters) {
  return routes.filter((route) => {
    if (filters.useTimelineYear && filters.activeYear !== null) {
      if (filters.activeYear < route.startYear || filters.activeYear > route.endYear) {
        return false;
      }
    }
    if (filters.routeType && filters.routeType !== "all") {
      if (route.routeType !== filters.routeType) return false;
    }
    if (filters.tradingPower && filters.tradingPower !== "all") {
      const matchPower = route.tradingPowers?.some((p) =>
        p.toLowerCase().includes(filters.tradingPower.toLowerCase())
      );
      if (!matchPower) return false;
    }
    if (filters.commodity && filters.commodity !== "all") {
      const matchComm = route.commodities?.some((c) =>
        c.toLowerCase().includes(filters.commodity.toLowerCase())
      );
      if (!matchComm) return false;
    }
    if (filters.portName && filters.portName !== "all") {
      const target = filters.portName.toLowerCase();
      const inOrigin = route.origin?.toLowerCase().includes(target);
      const inDest = route.destination?.toLowerCase().includes(target);
      const inStops = route.stops?.some((s) => s.name.toLowerCase().includes(target));
      if (!inOrigin && !inDest && !inStops) return false;
    }
    if (filters.evidenceLevel && filters.evidenceLevel !== "all") {
      if (route.evidenceLevel?.toLowerCase() !== filters.evidenceLevel.toLowerCase()) {
        return false;
      }
    }
    return true;
  });
}

export function getPortDetailsWithRelations(port) {
  if (!port) return null;
  const keyword = port.name.split(" ")[0].replace(/[()]/g, "");
  const relatedRoutes = historicalTradeRoutes.filter((r) => {
    const inOrigin = r.origin?.includes(keyword);
    const inDest = r.destination?.includes(keyword);
    const inStops = r.stops?.some((s) => s.name.includes(keyword));
    return inOrigin || inDest || inStops;
  });

  const commoditiesSet = new Set();
  const powersSet = new Set();
  relatedRoutes.forEach((r) => {
    r.commodities?.forEach((c) => commoditiesSet.add(c));
    r.tradingPowers?.forEach((p) => powersSet.add(p));
  });

  return {
    ...port,
    relatedRoutes,
    derivedCommodities: Array.from(commoditiesSet),
    derivedPowers: Array.from(powersSet),
  };
}

export function getVisiblePortsForRoutes(filteredRoutes, showAllPorts = false) {
  if (showAllPorts) return historicalPorts;
  return historicalPorts.filter((port) => {
    const keyword = port.name.split(" ")[0].replace(/[()]/g, "");
    return filteredRoutes.some(
      (r) =>
        r.origin?.includes(keyword) ||
        r.destination?.includes(keyword) ||
        r.stops?.some((s) => s.name.includes(keyword))
    );
  });
}