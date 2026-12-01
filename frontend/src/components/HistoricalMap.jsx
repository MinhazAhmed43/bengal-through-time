import { useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon, Tooltip, useMap, useMapEvents } from "react-leaflet";
import { ancientJanapadas } from "../data/janapadas";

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
  isAncientEra,
  showJanapadas,
  places,
}) {
  return (
    <main style={{ flex: 1, position: "relative", cursor: pickFromMap ? "crosshair" : "grab" }}>
      <MapContainer
        className={mapStyle === "dark" ? "dark-map-tiles" : ""}
        center={BANGLADESH_CENTER}
        zoom={7}
        minZoom={5}
        maxBounds={SOUTH_ASIA_BOUNDS}
        maxBoundsViscosity={1.0}
        style={{ height: "100%", width: "100%", background: "#0b1320" }}
      >
        <TileLayer
          attribution='&copy; OpenStreetMap contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController coords={selectedPlace?.coords} resetTrigger={resetViewCount} />
        <MapClickHandler pickMode={pickFromMap} onPick={onPickLocation} />

        {/* ক্লিকযোগ্য প্রাচীন জনপদের পলিগন */}
        {isAncientEra &&
          showJanapadas &&
          ancientJanapadas.map((janapada) => {
            const isActive = selectedJanapada?.id === janapada.id;
            return (
              <Polygon
                key={janapada.id}
                positions={janapada.coords}
                eventHandlers={{
                  click: () => onSelectJanapada(janapada),
                }}
                pathOptions={{
                  color: janapada.color,
                  fillColor: janapada.color,
                  fillOpacity: isActive ? 0.35 : 0.2,
                  weight: isActive ? 3 : 2,
                  dashArray: janapada.boundaryStatus === "approximate" ? "5, 5" : undefined
                }}
              >
                <Tooltip sticky>{janapada.name} (বিস্তারিত দেখতে ক্লিক করুন)</Tooltip>
              </Polygon>
            );
          })}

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