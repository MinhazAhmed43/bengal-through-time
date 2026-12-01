import { useState, useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon, Polyline, CircleMarker, Tooltip, GeoJSON, useMap, useMapEvents } from "react-leaflet";
import { ancientTradeRoutes } from "../data/mapLayersData";
import { getEffectiveDivision, getActiveCapitalByYear } from "../data/administrativeHistory";
import { historicalCities, getCityStateByYear } from "../data/historicalPlaceNames";

const SOUTH_ASIA_BOUNDS = [
  [5.0, 66.0],
  [36.0, 99.0]
];

const BANGLADESH_CENTER = [23.85, 90.35];

function MapController({ coords, resetTrigger }) {
  const map = useMap();

  useEffect(() => {
    if (coords) {
      map.flyTo(coords, 9, { duration: 1.5 });
    }
  }, [coords, map]);

  useEffect(() => {
    if (resetTrigger > 0) {
      map.flyTo(BANGLADESH_CENTER, 7, { duration: 1.2 });
    }
  }, [resetTrigger, map]);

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
  selectedPlace,
  onSelectPlace,
  selectedJanapada,
  onSelectJanapada,
  onClearJanapada,
  resetViewCount,
  pickFromMap,
  onPickLocation,
  showJanapadas,
  setShowJanapadas,
  visibleJanapadas,
  places,
  activeYear,
}) {
  const [bdGeoJson, setBdGeoJson] = useState(null);
  const [layers, setLayers] = useState({
    historicalNames: true,
    showModernComparison: true,
    divisions: true,
    mainCapital: true,
    janapadaCapitals: true,
    tradeRoutes: false,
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

  // নির্দিষ্ট সালে শহরগুলোর তৎকালীন নাম বের করা
  const activeCities = useMemo(
    () => historicalCities.map((city) => getCityStateByYear(city, activeYear)),
    [activeYear]
  );

  return (
    <main style={{ flex: 1, position: "relative", cursor: pickFromMap ? "crosshair" : "grab" }}>
      {/* ভাসমান ম্যাপ লেয়ার কন্ট্রোল প্যানেল */}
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
          padding: "10px 14px",
          boxShadow: "var(--shadow)",
          color: "var(--text-h)",
          fontSize: "12px",
          minWidth: "235px"
        }}
      >
        <div style={{ fontWeight: "bold", color: "var(--accent)", marginBottom: "8px", borderBottom: "1px solid var(--border-light)", paddingBottom: "4px" }}>
          🎛️ ম্যাপ লেয়ার ও নাম তুলনা
        </div>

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
          <label style={{ display: "flex", alignItems: "center", gap: "8px", marginBottom: "6px", cursor: "pointer" }}>
            <input
              type="checkbox"
              checked={layers.divisions}
              onChange={() => toggleLayer("divisions")}
            />
            <span>🗺️ তৎকালীন বিভাগীয় সীমানা</span>
          </label>
        )}

        <label style={{ display: "flex", alignItems: "center", gap: "8px", cursor: "pointer" }}>
          <input
            type="checkbox"
            checked={layers.tradeRoutes}
            onChange={() => toggleLayer("tradeRoutes")}
          />
          <span>🚢 প্রাচীন বাণিজ্য রুট</span>
        </label>
      </div>

      <MapContainer
        className={mapStyle === "vintage" ? "vintage-map-tiles" : "clean-map-tiles"}
        center={BANGLADESH_CENTER}
        zoom={7}
        minZoom={5}
        maxBounds={SOUTH_ASIA_BOUNDS}
        maxBoundsViscosity={1.0}
        style={{ height: "100%", width: "100%", background: "#e5e7eb" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController coords={selectedPlace?.coords} resetTrigger={resetViewCount} />
        <MapClickHandler pickMode={pickFromMap} onPick={onPickLocation} />

        {/* লেয়ার ১: ঐতিহাসিক বিবর্তন অনুযায়ী একীভূত বিভাগীয় সীমানা */}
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
                layer.bindPopup(`
                  <div style="max-width: 250px;">
                    <strong style="color: ${effectiveDiv.color}; font-size: 14.5px;">🗺️ ${effectiveDiv.bnName}</strong>
                    ${
                      effectiveDiv.mergedNote
                        ? `<div style="font-size: 11px; color: #f59e0b; background: rgba(245,158,11,0.12); padding: 5px 7px; border-radius: 5px; margin: 5px 0;">📌 ${effectiveDiv.mergedNote}</div>`
                        : `<div style="font-size: 11.5px; color: #f59e0b; margin: 4px 0;">📅 <strong>প্রতিষ্ঠাকাল:</strong> ${effectiveDiv.establishedYear} খ্রি.</div>`
                    }
                    <div style="font-size: 11.5px; color: #cbd5e1; margin-bottom: 5px;">
                      🏛️ <strong>অন্তর্ভুক্ত জেলাসমূহ:</strong> ${effectiveDiv.districts}
                    </div>
                    <p style="margin: 0; font-size: 12px; color: #f8fafc; line-height: 1.45;">${effectiveDiv.historyNote}</p>
                  </div>
                `);
              }
            }}
          />
        )}

        {/* লেয়ার ২: প্রাচীন বাণিজ্য ও নৌ-রুট */}
        {layers.tradeRoutes &&
          ancientTradeRoutes.map((route) => (
            <Polyline
              key={route.id}
              positions={route.coords}
              pathOptions={{
                color: route.color,
                weight: 4,
                opacity: 0.9,
                dashArray: "10, 8"
              }}
            >
              <Tooltip sticky>🚢 {route.name}</Tooltip>
              <Popup>
                <div style={{ maxWidth: "240px" }}>
                  <strong style={{ color: route.color, fontSize: "13.5px" }}>🚢 {route.name}</strong>
                  <div style={{ fontSize: "11px", color: "#cbd5e1", margin: "4px 0" }}>⏳ {route.period}</div>
                  <p style={{ margin: 0, fontSize: "12px", color: "#f8fafc", lineHeight: "1.45" }}>{route.description}</p>
                </div>
              </Popup>
            </Polyline>
          ))}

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
                <Popup>
                  <div style={{ maxWidth: "230px" }}>
                    <strong style={{ color: janapada.color, fontSize: "14px" }}>{janapada.name}</strong>
                    <div style={{ fontSize: "11.5px", color: "#cbd5e1", margin: "4px 0" }}>
                      💠 <strong>আঞ্চলিক রাজধানী:</strong> {janapada.capital}
                    </div>
                    <p style={{ margin: "4px 0", fontSize: "12px", color: "#f8fafc" }}>{janapada.description}</p>
                  </div>
                </Popup>
              </Polygon>
            );
          })}

        {/* লেয়ার ৪: প্রতিটি জনপদের নিজস্ব আঞ্চলিক রাজধানী (💠 আলাদা ছোট চিহ্ন) */}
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
              <Popup>
                <div style={{ maxWidth: "250px" }}>
                  <div style={{ fontSize: "11px", color: "#f59e0b", fontWeight: "bold" }}>
                    🏛️ তৎকালীন নাম ({activeYear < 0 ? `${Math.abs(activeYear)} BCE` : `${activeYear} CE`})
                  </div>
                  <strong style={{ color: "#ffffff", fontSize: "14.5px" }}>{city.historicalName}</strong>
                  <div style={{ fontSize: "12px", color: "#38bdf8", margin: "4px 0", fontWeight: "bold" }}>
                    📍 বর্তমান নাম: {city.modernName}
                  </div>
                  <p style={{ margin: 0, fontSize: "12px", color: "#f8fafc", lineHeight: "1.45" }}>
                    {city.etymology}
                  </p>
                </div>
              </Popup>
            </CircleMarker>
          ))}

        {/* লেয়ার ৬: ওই সময়ের একমাত্র সক্রিয় প্রধান রাজধানী (👑) */}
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
            <Popup>
              <div style={{ maxWidth: "240px" }}>
                <div style={{ fontSize: "11px", color: "#f59e0b", fontWeight: "bold" }}>
                  👑 তৎকালীন প্রধান রাজধানী
                </div>
                <strong style={{ color: "#ffffff", fontSize: "14.5px" }}>{activeCapital.city}</strong>
                <div style={{ fontSize: "11.5px", color: "#cbd5e1", margin: "4px 0" }}>
                  ⏳ <strong>সময়কাল:</strong> {activeCapital.yearLabel}<br />
                  🛡️ <strong>শাসক:</strong> {activeCapital.regime}
                </div>
                <p style={{ margin: 0, fontSize: "12px", color: "#f8fafc", lineHeight: "1.45" }}>{activeCapital.reason}</p>
              </div>
            </Popup>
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
      </MapContainer>
    </main>
  );
}