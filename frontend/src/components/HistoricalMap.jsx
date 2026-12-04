import { useState, useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon, Polyline, CircleMarker, Tooltip, GeoJSON, useMap, useMapEvents } from "react-leaflet";
import { getEffectiveDivision, getActiveCapitalByYear } from "../data/administrativeHistory";
import { historicalCities, getCityStateByYear } from "../data/historicalPlaceNames";
import { getVisiblePortsForRoutes } from "../utils/routeUtils";
import { formatHistoricalYear } from "../utils/dateUtils";
import RouteAnimationLayer from "./RouteAnimationLayer";

const VIEW_PRESETS = {
  global: {
    bounds: [
      [-38.0, -15.0],
      [56.0, 125.0]
    ]
  },
  regional: {
    bounds: [
      [-6.0, 66.0],
      [32.0, 108.0]
    ]
  },
  local: {
    bounds: [
      [20.5, 86.5],
      [26.8, 93.0]
    ]
  }
};

const BANGLADESH_CENTER = [23.85, 90.35];

function getRouteStyle(category, isSelected) {
  if (category === "maritime") {
    return {
      color: isSelected ? "#93c5fd" : "#38bdf8",
      weight: isSelected ? 6 : 3.5,
      opacity: isSelected ? 1 : 0.88,
      dashArray: "10, 7"
    };
  }
  if (category === "riverine") {
    return {
      color: isSelected ? "#5eead4" : "#14b8a6",
      weight: isSelected ? 6 : 3.8,
      opacity: isSelected ? 1 : 0.92
    };
  }
  return {
    color: isSelected ? "#fcd34d" : "#f59e0b",
    weight: isSelected ? 6 : 3.5,
    opacity: isSelected ? 1 : 0.88,
    dashArray: "6, 6"
  };
}

function MapController({ coords, fitRouteBounds, viewPresetTrigger, lockCamera }) {
  const map = useMap();

  useEffect(() => {
    if (coords && !lockCamera) {
      map.flyTo(coords, 9, { duration: 1.2 });
    }
  }, [coords, lockCamera, map]);

  useEffect(() => {
    if (fitRouteBounds && fitRouteBounds.length >= 2) {
      map.flyToBounds(fitRouteBounds, { padding: [55, 55], maxZoom: 7, duration: 1.2 });
    }
  }, [fitRouteBounds, map]);

  useEffect(() => {
    if (viewPresetTrigger && viewPresetTrigger.count > 0 && viewPresetTrigger.preset) {
      const target = VIEW_PRESETS[viewPresetTrigger.preset];
      if (target?.bounds) {
        map.flyToBounds(target.bounds, { padding: [30, 30], duration: 1.2 });
      }
    }
  }, [viewPresetTrigger, map]);

  return null;
}

function MapClickHandler({ pickMode, onPick }) {
  useMapEvents({
    click(e) {
      if (pickMode) {
        onPick(e.latlng.lat, e.latlng.lng);
      }
    },
  });
  return null;
}

export default function HistoricalMap({
  mapStyle,
  focusCoords,
  fitRouteBounds,
  filteredRoutes = [],
  selectedRoute,
  onSelectRoute,
  selectedPort,
  onSelectPort,
  viewPresetTrigger,
  onSelectMapView,
  onSelectPlace,
  selectedJanapada,
  onSelectJanapada,
  onClearJanapada,
  pickFromMap,
  onPickLocation,
  showJanapadas,
  setShowJanapadas,
  visibleJanapadas,
  places,
  activeYear,
}) {
  const [bdGeoJson, setBdGeoJson] = useState(null);
  const [isLegendMinimized, setIsLegendMinimized] = useState(false);
  const [eraBaseMode, setEraBaseMode] = useState("then");
  const [lockCamera, setLockCamera] = useState(true);
  
  const [layers, setLayers] = useState({
    tradeRoutes: true,
    tradePorts: true,
    historicalNames: false,
    showModernComparison: true,
    divisions: false,
    mainCapital: true,
    janapadaCapitals: true,
  });

  useEffect(() => {
    fetch("/bd-divisions.json")
      .then((res) => res.json())
      .then((data) => setBdGeoJson(data))
      .catch((err) => console.error("GeoJSON load error:", err));
  }, []);

  const toggleLayer = (key) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const activeCapital = useMemo(() => getActiveCapitalByYear(activeYear), [activeYear]);
  const isModernAdminEra = activeYear >= 1829;

  const visiblePorts = useMemo(
    () => getVisiblePortsForRoutes(filteredRoutes, false),
    [filteredRoutes]
  );

  const activeCities = useMemo(
    () => historicalCities.map((city) => getCityStateByYear(city, activeYear)),
    [activeYear]
  );

  return (
    <main style={{ flex: 1, position: "relative", cursor: pickFromMap ? "crosshair" : "grab" }}>
      {/* ম্যাপের ওপর বাম কোণায় "তখন / এখন" সুইচ বাটন */}
      <div
        style={{
          position: "absolute",
          top: "14px",
          left: "54px",
          zIndex: 1000,
          display: "flex",
          background: "rgba(15, 23, 42, 0.94)",
          padding: "4px",
          borderRadius: "10px",
          border: "1px solid var(--border)",
          boxShadow: "var(--shadow)",
          gap: "4px"
        }}
      >
        <button
          onClick={() => setEraBaseMode("then")}
          title="আধুনিক সীমানা ও হিজিবিজি লেখা ছাড়া পরিষ্কার ঐতিহাসিক ম্যাপ"
          style={{
            padding: "6px 14px",
            borderRadius: "7px",
            border: "none",
            background: eraBaseMode === "then" ? "var(--accent)" : "transparent",
            color: eraBaseMode === "then" ? "var(--bg)" : "var(--text-h)",
            fontWeight: "bold",
            fontSize: "12.5px",
            cursor: "pointer"
          }}
        >
          তখন (পরিষ্কার)
        </button>
        <button
          onClick={() => setEraBaseMode("now")}
          title="আধুনিক সীমানা ও বাংলায় শহরের নামসহ ম্যাপ"
          style={{
            padding: "6px 14px",
            borderRadius: "7px",
            border: "none",
            background: eraBaseMode === "now" ? "var(--accent)" : "transparent",
            color: eraBaseMode === "now" ? "var(--bg)" : "var(--text-h)",
            fontWeight: "bold",
            fontSize: "12.5px",
            cursor: "pointer"
          }}
        >
          এখন (আধুনিক বাংলা)
        </button>
        <button
          onClick={() => setLockCamera((prev) => !prev)}
          title="চালু থাকলে সময় বদলালেও ম্যাপ নিজের জায়গা থেকে নড়বে না"
          style={{
            padding: "6px 12px",
            borderRadius: "7px",
            border: lockCamera ? "1px solid var(--accent)" : "none",
            background: lockCamera ? "var(--accent-bg)" : "transparent",
            color: lockCamera ? "var(--accent)" : "var(--text-h)",
            fontWeight: "bold",
            fontSize: "12px",
            cursor: "pointer"
          }}
        >
          {lockCamera ? "🔒 ম্যাপ স্থির" : "🔓 অটো-ফোকাস"}
        </button>
      </div>

      {/* মিনিমাইজযোগ্য ম্যাপ লেয়ার কন্ট্রোল ও রুট লিজেন্ড প্যানেল */}
      <div
        style={{
          position: "absolute",
          top: "14px",
          right: "14px",
          zIndex: 1000,
          background: "rgba(23, 36, 56, 0.94)",
          backdropFilter: "blur(6px)",
          border: "1px solid var(--border)",
          borderRadius: "10px",
          padding: isLegendMinimized ? "7px 12px" : "10px 14px",
          boxShadow: "var(--shadow)",
          color: "var(--text-h)",
          fontSize: "12px",
          minWidth: isLegendMinimized ? "auto" : "245px"
        }}
      >
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: "10px",
            fontWeight: "bold",
            color: "var(--accent)",
            marginBottom: isLegendMinimized ? 0 : "8px",
            borderBottom: isLegendMinimized ? "none" : "1px solid var(--border-light)",
            paddingBottom: isLegendMinimized ? 0 : "4px"
          }}
        >
          <span
            onClick={() => setIsLegendMinimized((prev) => !prev)}
            style={{ cursor: "pointer", display: "flex", alignItems: "center", gap: "5px" }}
            title={isLegendMinimized ? "লেয়ার মেনু খুলুন" : "লেয়ার মেনু ছোট করুন"}
          >
            🎛️ ম্যাপ লেয়ার {isLegendMinimized ? "▸" : "▾"}
          </span>

          <div style={{ display: "flex", gap: "5px" }}>
            <button
              onClick={() => onSelectMapView && onSelectMapView("local")}
              title="ম্যাপ রিসেট করে বাংলায় ফিরুন"
              style={{ padding: "2px 7px", fontSize: "10.5px", borderRadius: "4px", border: "1px solid var(--accent-border)", background: "var(--accent-bg)", color: "var(--accent)", fontWeight: "bold" }}
            >
              ↺ রিসেট
            </button>
            <button
              onClick={() => setIsLegendMinimized((prev) => !prev)}
              title={isLegendMinimized ? "বড় করুন" : "মিনিমাইজ করুন"}
              style={{ padding: "2px 7px", fontSize: "10.5px", borderRadius: "4px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-h)", fontWeight: "bold" }}
            >
              {isLegendMinimized ? "+" : "—"}
            </button>
          </div>
        </div>

        {!isLegendMinimized && (
          <>
            <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={layers.tradeRoutes}
                onChange={() => toggleLayer("tradeRoutes")}
              />
              <span>🧭 বাণিজ্য রুট ({filteredRoutes.length}টি)</span>
            </label>

            {layers.tradeRoutes && (
              <div style={{ marginLeft: "20px", marginBottom: "6px", fontSize: "11px", color: "var(--text-muted)", display: "flex", flexDirection: "column", gap: "2px" }}>
                <div><span style={{ color: "#38bdf8", fontWeight: "bold" }}>┄┄</span> সমুদ্রপথ (Maritime)</div>
                <div><span style={{ color: "#14b8a6", fontWeight: "bold" }}>━━</span> নদীপথ (Riverine)</div>
                <div><span style={{ color: "#f59e0b", fontWeight: "bold" }}>┄┄</span> স্থলপথ (Overland)</div>
              </div>
            )}

            <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={layers.tradePorts}
                onChange={() => toggleLayer("tradePorts")}
              />
              <span>⚓ ঐতিহাসিক বন্দর ({visiblePorts.length}টি)</span>
            </label>

            <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={layers.historicalNames}
                onChange={() => toggleLayer("historicalNames")}
              />
              <span>🏛️ তৎকালীন শহরের নাম</span>
            </label>

            {layers.historicalNames && (
              <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", marginLeft: "18px", cursor: "pointer", color: "var(--accent)" }}>
                <input
                  type="checkbox"
                  checked={layers.showModernComparison}
                  onChange={() => toggleLayer("showModernComparison")}
                />
                <span>📍 পাশে বর্তমান নাম দেখান</span>
              </label>
            )}

            <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={layers.mainCapital}
                onChange={() => toggleLayer("mainCapital")}
              />
              <span>👑 প্রধান রাজধানী ({activeCapital.city.split(" ")[0]})</span>
            </label>

            {visibleJanapadas.length > 0 && (
              <>
                <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={showJanapadas}
                    onChange={() => setShowJanapadas((v) => !v)}
                  />
                  <span>🔶 সক্রিয় জনপদ ({visibleJanapadas.length}টি)</span>
                </label>

                <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", cursor: "pointer" }}>
                  <input
                    type="checkbox"
                    checked={layers.janapadaCapitals}
                    onChange={() => toggleLayer("janapadaCapitals")}
                  />
                  <span>💠 জনপদের আঞ্চলিক রাজধানী</span>
                </label>
              </>
            )}

            {isModernAdminEra && (
              <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
                <input
                  type="checkbox"
                  checked={layers.divisions}
                  onChange={() => toggleLayer("divisions")}
                />
                <span>🗺️ তৎকালীন বিভাগীয় সীমানা</span>
              </label>
            )}
          </>
        )}
      </div>

      {/* নিচে বাম কোণায়: কম্প্যাক্ট সাল ও তৎকালীন শাসকের নাম ব্যাজ */}
      <div
        style={{
          position: "absolute",
          bottom: "14px",
          left: "14px",
          zIndex: 1000,
          background: "rgba(15, 23, 42, 0.9)",
          backdropFilter: "blur(6px)",
          border: "1px solid var(--border)",
          borderLeft: "3px solid var(--accent)",
          borderRadius: "8px",
          padding: "6px 11px",
          boxShadow: "var(--shadow)",
          pointerEvents: "none",
          maxWidth: "225px"
        }}
      >
        <div style={{ fontSize: "15px", fontWeight: "800", color: "var(--accent)", lineHeight: "1.2" }}>
          {formatHistoricalYear(activeYear)}
        </div>
        {activeCapital && (
          <div style={{ marginTop: "3px", fontSize: "11px", color: "var(--text-h)", fontWeight: "bold", lineHeight: "1.3" }}>
            👑 {activeCapital.regime}
          </div>
        )}
        {activeCapital && (
          <div style={{ fontSize: "10px", color: "var(--text-muted)", marginTop: "1px" }}>
            🏛️ কেন্দ্র: {activeCapital.city.split("(")[0].trim()}
          </div>
        )}
      </div>

      {/* নিচে ডান কোণায়: কম্প্যাক্ট রঙের নির্দেশিকা */}


      {/* গ্লোবাল ম্যাপ কন্টেইনার */}
      <MapContainer
        className={mapStyle === "vintage" ? "vintage-map-tiles" : "clean-map-tiles"}
        center={BANGLADESH_CENTER}
        zoom={6}
        minZoom={2}
        maxZoom={18}
        worldCopyJump={true}
        style={{ height: "100%", width: "100%", background: "#0f172a" }}
      >
        {eraBaseMode === "then" ? (
          <TileLayer
            key="tile-then-clean"
            attribution='&copy; Google Maps'
            url="https://mt1.google.com/vt/lyrs=m&hl=bn&apistyle=s.e:l|p.v:off,s.t:road|p.v:off,s.t:poi|p.v:off,s.t:transit|p.v:off&x={x}&y={y}&z={z}"
          />
        ) : (
          <TileLayer
            key="tile-now-bangla"
            attribution='&copy; Google Maps (বাংলা)'
            url="https://mt1.google.com/vt/lyrs=m&hl=bn&x={x}&y={y}&z={z}"
          />
        )}

        <MapController
          coords={focusCoords}
          fitRouteBounds={fitRouteBounds}
          viewPresetTrigger={viewPresetTrigger}
          lockCamera={lockCamera}
        />
        <MapClickHandler pickMode={pickFromMap} onPick={onPickLocation} />

        {/* লেয়ার ১: ঐতিহাসিক বিবর্তন অনুযায়ী একীভূত বিভাগীয় সীমানা (১৮২৯ পরবর্তী) */}
        {isModernAdminEra && layers.divisions && bdGeoJson && (
          <GeoJSON
            key={`div-year-${activeYear}`}
            data={bdGeoJson}
            style={(feature) => {
              const shapeName = feature.properties?.shapeName;
              const effectiveDiv = getEffectiveDivision(shapeName, activeYear);
              const isMergedChild = Boolean(effectiveDiv?.mergedNote);
              return {
                color: effectiveDiv ? effectiveDiv.color : "#2563eb",
                weight: isMergedChild ? 0.8 : 2.5,
                opacity: isMergedChild ? 0.35 : 0.9,
                fillColor: effectiveDiv ? effectiveDiv.color : "#3b82f6",
                fillOpacity: 0.22,
              };
            }}
            onEachFeature={(feature, layer) => {
              const shapeName = feature.properties?.shapeName;
              const effectiveDiv = getEffectiveDivision(shapeName, activeYear);
              if (effectiveDiv) {
                layer.bindTooltip(
                  `🗺️ ${effectiveDiv.bnName}${effectiveDiv.mergedNote ? " (অবিভক্ত অঞ্চল)" : ""}`,
                  { sticky: true }
                );
              }
            }}
          />
        )}

        {/* লেয়ার ২: ফিল্টারকৃত ঐতিহাসিক বাণিজ্য রুটসমূহ */}
        {layers.tradeRoutes &&
          filteredRoutes.map((route) => {
            if (!route.coords || route.coords.length < 2) return null;
            const isSelected = selectedRoute?.id === route.id;
            const style = getRouteStyle(route.routeType, isSelected);
            return (
              <Polyline
                key={route.id}
                positions={route.coords}
                pathOptions={style}
                eventHandlers={{
                  click: (e) => {
                    e.originalEvent.stopPropagation();
                    if (onSelectRoute) onSelectRoute(route);
                  }
                }}
              >
                <Tooltip sticky>
                  🧭 {route.name} ({route.periodLabel}) • Evidence: {route.confidence}
                </Tooltip>
              </Polyline>
            );
          })}

        {/* নির্বাচিত রুটের Origin, Stops ও Destination মার্কার */}
        {layers.tradeRoutes && selectedRoute && (
          <>
            {selectedRoute.stops?.map((stop, idx) => (
              <CircleMarker
                key={`stop-${selectedRoute.id}-${idx}`}
                center={[stop.latitude, stop.longitude]}
                radius={6}
                pathOptions={{
                  color: "#ffffff",
                  weight: 2,
                  fillColor: "#f59e0b",
                  fillOpacity: 1
                }}
              >
                <Tooltip direction="top" offset={[0, -4]}>
                  📍 বিরতি {idx + 1}: {stop.name} ({stop.role})
                </Tooltip>
              </CircleMarker>
            ))}

            {selectedRoute.originObj && (
              <CircleMarker
                center={[selectedRoute.originObj.latitude, selectedRoute.originObj.longitude]}
                radius={8}
                pathOptions={{
                  color: "#ffffff",
                  weight: 2.5,
                  fillColor: "#10b981",
                  fillOpacity: 1
                }}
              >
                <Tooltip permanent direction="bottom" offset={[0, 6]}>
                  🚩 প্রস্থান: {selectedRoute.originObj.name}
                </Tooltip>
              </CircleMarker>
            )}

            {selectedRoute.destinationObj && (
              <CircleMarker
                center={[selectedRoute.destinationObj.latitude, selectedRoute.destinationObj.longitude]}
                radius={8}
                pathOptions={{
                  color: "#ffffff",
                  weight: 2.5,
                  fillColor: "#ef4444",
                  fillOpacity: 1
                }}
              >
                <Tooltip permanent direction="bottom" offset={[0, 6]}>
                  🏁 গন্তব্য: {selectedRoute.destinationObj.name}
                </Tooltip>
              </CircleMarker>
            )}
          </>
        )}

        {/* লেয়ার ২.৫: ঐতিহাসিক বন্দর মার্কার */}
        {layers.tradePorts &&
          visiblePorts.map((port) => {
            const isPortSelected = selectedPort?.id === port.id;
            return (
              <CircleMarker
                key={port.id}
                center={[port.lat, port.lng]}
                radius={isPortSelected ? 9 : 6.5}
                eventHandlers={{
                  click: (e) => {
                    e.originalEvent.stopPropagation();
                    if (onSelectPort) onSelectPort(port);
                  }
                }}
                pathOptions={{
                  color: "#e0f2fe",
                  weight: 2,
                  fillColor: isPortSelected ? "#0284c7" : "#0ea5e9",
                  fillOpacity: 0.95
                }}
              >
                <Tooltip direction="top" offset={[0, -5]}>
                  ⚓ {port.name} ({port.activePeriod}) — ক্লিক করে বন্দর তথ্য দেখুন
                </Tooltip>
              </CircleMarker>
            );
          })}

        {/* লেয়ার ৩: ক্লিকযোগ্য সক্রিয় জনপদের পলিগন */}
        {showJanapadas &&
          visibleJanapadas.map((janapada) => {
            const isActive = selectedJanapada?.id === janapada.id;
            return (
              <Polygon
                key={janapada.id}
                positions={janapada.coords}
                interactive={true}
                eventHandlers={{
                  click: (e) => {
                    e.originalEvent.stopPropagation();
                    onSelectJanapada(janapada);
                  },
                }}
                pathOptions={{
                  color: janapada.color,
                  fillColor: janapada.color,
                  fillOpacity: isActive ? 0.42 : 0.22,
                  weight: isActive ? 3.5 : 2,
                }}
              >
                <Tooltip sticky>{janapada.name} — ক্লিক করে বিস্তারিত পড়ুন</Tooltip>
              </Polygon>
            );
          })}

        {/* লেয়ার ৪: প্রতিটি জনপদের নিজস্ব আঞ্চলিক রাজধানী */}
        {showJanapadas &&
          layers.janapadaCapitals &&
          visibleJanapadas.map(
            (j) =>
              j.capitalCoords && (
                <CircleMarker
                  key={`jcap-${j.id}`}
                  center={j.capitalCoords}
                  radius={6}
                  eventHandlers={{
                    click: (e) => {
                      e.originalEvent.stopPropagation();
                      onSelectJanapada(j);
                    },
                  }}
                  pathOptions={{
                    color: "#ffffff",
                    weight: 1.5,
                    fillColor: j.color,
                    fillOpacity: 1
                  }}
                >
                  <Tooltip direction="bottom" offset={[0, 4]}>
                    💠 {j.name.split(" ")[0]}-এর রাজধানী: {j.capital}
                  </Tooltip>
                </CircleMarker>
              )
          )}

        {/* লেয়ার ৫: তৎকালীন শহরের ঐতিহাসিক নাম ও বর্তমান নাম তুলনা */}
        {layers.historicalNames &&
          activeCities.map((city) => (
            <CircleMarker
              key={`${city.id}-${activeYear}`}
              center={city.coords}
              radius={5}
              pathOptions={{
                color: "#0f172a",
                weight: 1.5,
                fillColor: "#f8fafc",
                fillOpacity: 0.95
              }}
            >
              <Tooltip permanent direction="right" offset={[6, 0]}>
                <span style={{ fontWeight: "bold", fontSize: "11.5px" }}>
                  🏛️ {city.historicalName}
                </span>
                {layers.showModernComparison && (
                  <span style={{ fontSize: "10.5px", color: "#64748b", marginLeft: "4px" }}>
                    (বর্তমান: {city.modernName.split(" ")[0]})
                  </span>
                )}
              </Tooltip>
            </CircleMarker>
          ))}

        {/* লেয়ার ৬: ওই সময়ের একমাত্র সক্রিয় প্রধান রাজধানী */}
        {layers.mainCapital && activeCapital && (
          <CircleMarker
            key={activeCapital.id}
            center={activeCapital.coords}
            radius={11}
            pathOptions={{
              color: "#fef08a",
              weight: 3,
              fillColor: "#dc2626",
              fillOpacity: 1
            }}
          >
            <Tooltip permanent direction="top" offset={[0, -8]}>
              👑 প্রধান রাজধানী: {activeCapital.city}
            </Tooltip>
          </CircleMarker>
        )}

        {/* ঐতিহাসিক স্থানের মার্কার */}
        {places.map((place) => (
          <Marker
            key={place.id}
            position={place.coords}
            eventHandlers={{
              click: () => {
                onClearJanapada();
                onSelectPlace(place);
              }
            }}
          >
            <Popup>
              <strong style={{ color: "var(--accent)" }}>{place.name}</strong>
              <div style={{ fontSize: "12px", color: "var(--text)" }}>{place.year}</div>
            </Popup>
          </Marker>
        ))}

        <RouteAnimationLayer
          selectedRoute={selectedRoute}
          onCloseAnimation={() => onSelectRoute && onSelectRoute(null)}
        />
      </MapContainer>
    </main>
  );
}