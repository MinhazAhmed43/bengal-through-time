import { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Popup, Polygon, Tooltip, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { historyData } from "./data/historyData";
import { ancientJanapadas } from "./data/janapadas";

import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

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

export default function App() {
  const [eras, setEras] = useState(historyData);
  const [mainEraIdx, setMainEraIdx] = useState(0);
  const [subEraIdx, setSubEraIdx] = useState(0);
  const [selectedPlace, setSelectedPlace] = useState(historyData[0].subEras[0].places[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapStyle, setMapStyle] = useState("dark");
  const [resetViewCount, setResetViewCount] = useState(0);
  const [showJanapadas, setShowJanapadas] = useState(true);

  const [showModal, setShowModal] = useState(false);
  const [editingDbId, setEditingDbId] = useState(null);
  const [pickFromMap, setPickFromMap] = useState(false);
  const [geoQuery, setGeoQuery] = useState("");
  const [geoResults, setGeoResults] = useState([]);
  const [geoLoading, setGeoLoading] = useState(false);

  const [formData, setFormData] = useState({
    main_era_id: "bce",
    sub_era_id: "pre-maurya",
    name: "",
    year: "",
    ruler: "",
    lat: "23.6238",
    lng: "90.5000",
    story: ""
  });

  const fetchCustomPlaces = async () => {
    try {
      const res = await fetch("http://127.0.0.1:8000/api/custom-places");
      if (!res.ok) return;
      const customPlaces = await res.json();

      const merged = historyData.map((mEra) => ({
        ...mEra,
        subEras: mEra.subEras.map((sEra) => ({
          ...sEra,
          places: [
            ...sEra.places,
            ...customPlaces.filter(
              (cp) => cp.main_era_id === mEra.id && cp.sub_era_id === sEra.id
            )
          ]
        }))
      }));
      setEras(merged);
      return merged;
    } catch (err) {
      console.log("Backend offline");
    }
  };

  useEffect(() => {
    fetchCustomPlaces();
  }, []);

  const currentMainEra = eras[mainEraIdx];
  const currentSubEra = currentMainEra.subEras[subEraIdx];
  const isAncientEra = currentMainEra.id === "bce" || currentMainEra.id === "ancient";

  const handleMainEraChange = (index) => {
    setMainEraIdx(index);
    setSubEraIdx(0);
    setSelectedPlace(eras[index].subEras[0].places[0]);
    setSearchQuery("");
  };

  const handleSubEraChange = (index) => {
    setSubEraIdx(index);
    setSelectedPlace(currentMainEra.subEras[index].places[0]);
  };

  const handleGeoSearch = async () => {
    if (!geoQuery.trim()) return;
    setGeoLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(geoQuery)}&viewbox=66.0,36.0,99.0,5.0&bounded=1&limit=5`
      );
      const data = await res.json();
      setGeoResults(data);
    } catch (err) {
      alert("লোকেশন খুঁজতে সমস্যা হয়েছে!");
    }
    setGeoLoading(false);
  };

  const openAddModal = () => {
    setEditingDbId(null);
    setGeoQuery("");
    setGeoResults([]);
    setFormData({
      main_era_id: currentMainEra.id,
      sub_era_id: currentSubEra.id,
      name: "",
      year: "",
      ruler: "",
      lat: "23.6238",
      lng: "90.5000",
      story: ""
    });
    setShowModal(true);
  };

  const openEditModal = (place) => {
    setEditingDbId(place.db_id);
    setGeoQuery("");
    setGeoResults([]);
    setFormData({
      main_era_id: place.main_era_id,
      sub_era_id: place.sub_era_id,
      name: place.name,
      year: place.year,
      ruler: place.ruler,
      lat: place.coords[0].toString(),
      lng: place.coords[1].toString(),
      story: place.story
    });
    setShowModal(true);
  };

  const handleSavePlace = async (e) => {
    e.preventDefault();
    const url = editingDbId
      ? `http://127.0.0.1:8000/api/custom-places/${editingDbId}`
      : "http://127.0.0.1:8000/api/custom-places";
    const method = editingDbId ? "PUT" : "POST";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...formData,
          lat: parseFloat(formData.lat),
          lng: parseFloat(formData.lng)
        })
      });
      if (res.ok) {
        const updatedEras = await fetchCustomPlaces();
        setShowModal(false);
        if (updatedEras) {
          const mIdx = updatedEras.findIndex((m) => m.id === formData.main_era_id);
          const sIdx = updatedEras[mIdx].subEras.findIndex((s) => s.id === formData.sub_era_id);
          setMainEraIdx(mIdx);
          setSubEraIdx(sIdx);
          const targetPlaces = updatedEras[mIdx].subEras[sIdx].places;
          setSelectedPlace(targetPlaces[targetPlaces.length - 1]);
        }
      }
    } catch (err) {
      alert("❌ Python ব্যাকএন্ড সার্ভার চালু আছে কি না চেক করুন!");
    }
  };

  const handleDeletePlace = async (db_id) => {
    if (!window.confirm("আপনি কি নিশ্চিতভাবে এই স্থানটি ডাটাবেস থেকে মুছে ফেলতে চান?")) return;
    try {
      const res = await fetch(`http://127.0.0.1:8000/api/custom-places/${db_id}`, {
        method: "DELETE"
      });
      if (res.ok) {
        const updatedEras = await fetchCustomPlaces();
        if (updatedEras) {
          setSelectedPlace(updatedEras[mainEraIdx].subEras[subEraIdx].places[0]);
        }
      }
    } catch (err) {
      alert("ডিলিট করতে সমস্যা হয়েছে!");
    }
  };

  const searchResults = searchQuery.trim()
    ? eras.flatMap((mEra, mIdx) =>
        mEra.subEras.flatMap((sEra, sIdx) =>
          sEra.places
            .filter(
              (p) =>
                p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.ruler.toLowerCase().includes(searchQuery.toLowerCase()) ||
                p.year.toLowerCase().includes(searchQuery.toLowerCase())
            )
            .map((p) => ({
              ...p,
              mIdx,
              sIdx,
              breadcrumb: `${mEra.mainTitle} > ${sEra.subTitle}`
            }))
        )
      )
    : [];

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100vh", background: "var(--bg)", color: "var(--text)", overflow: "hidden" }}>
      {/* টপ নেভিগেশন */}
      <header style={{ background: "var(--bg)", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border)", zIndex: 1000 }}>
        <div>
          <h1 style={{ margin: 0, fontSize: "20px", color: "var(--accent)", fontFamily: "var(--heading)" }}>
            🏛️ Bengal Through Time
          </h1>
          <p style={{ margin: 0, fontSize: "11px", color: "var(--text-muted)" }}>
            Interactive Historical Atlas of Bengal
          </p>
        </div>

        {/* গ্লোবাল সার্চ বার */}
        <div style={{ position: "relative", width: "240px" }}>
          <input
            type="text"
            placeholder="🔍 স্থান, সাল বা শাসক খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{ width: "100%", padding: "7px 14px", borderRadius: "20px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text-h)", fontSize: "13px" }}
          />
          {searchResults.length > 0 && (
            <div style={{ position: "absolute", top: "38px", left: 0, right: 0, background: "var(--surface)", color: "var(--text-h)", borderRadius: "10px", border: "1px solid var(--border)", boxShadow: "var(--shadow)", maxHeight: "250px", overflowY: "auto", zIndex: 2000 }}>
              {searchResults.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    setMainEraIdx(item.mIdx);
                    setSubEraIdx(item.sIdx);
                    setSelectedPlace(item);
                    setSearchQuery("");
                  }}
                  style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-light)", cursor: "pointer", fontSize: "13px" }}
                >
                  <div style={{ fontWeight: "bold", color: "var(--accent)" }}>{item.name}</div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{item.breadcrumb}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* কন্ট্রোল বাটন */}
        <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
          <button
            onClick={openAddModal}
            style={{ padding: "7px 12px", borderRadius: "6px", border: "none", fontSize: "12px", fontWeight: "bold", background: "var(--success)", color: "#0f172a" }}
          >
            + নতুন স্থান
          </button>
          {isAncientEra && (
            <button
              onClick={() => setShowJanapadas((v) => !v)}
              style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--accent-border)", fontSize: "12px", fontWeight: "bold", background: showJanapadas ? "var(--accent)" : "var(--bg-secondary)", color: showJanapadas ? "var(--bg)" : "var(--accent)" }}
            >
              🔶 জনপদ সীমানা
            </button>
          )}
          <button
            onClick={() => setResetViewCount((c) => c + 1)}
            style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--border)", fontSize: "12px", fontWeight: "bold", background: "var(--bg-secondary)", color: "var(--text-h)" }}
          >
            🇧🇩 বাংলাদেশ ভিউ
          </button>
          <button
            onClick={() => setMapStyle("dark")}
            style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--border)", fontSize: "12px", fontWeight: "bold", background: mapStyle === "dark" ? "var(--accent)" : "var(--bg-secondary)", color: mapStyle === "dark" ? "var(--bg)" : "var(--text)" }}
          >
            🌑 ডার্ক ম্যাপ
          </button>
          <button
            onClick={() => setMapStyle("standard")}
            style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--border)", fontSize: "12px", fontWeight: "bold", background: mapStyle === "standard" ? "var(--accent)" : "var(--bg-secondary)", color: mapStyle === "standard" ? "var(--bg)" : "var(--text)" }}
          >
            🗺️ সাধারণ
          </button>
        </div>
      </header>

      {pickFromMap && (
        <div style={{ background: "var(--accent)", color: "var(--bg)", padding: "8px", textAlign: "center", fontWeight: "bold", fontSize: "13px", zIndex: 1500 }}>
          🎯 ম্যাপের যেকোনো জায়গায় মাউস দিয়ে ক্লিক করে লোকেশন সিলেক্ট করুন!
          <button
            onClick={() => { setPickFromMap(false); setShowModal(true); }}
            style={{ marginLeft: "12px", padding: "3px 10px", borderRadius: "4px", border: "none", background: "var(--bg)", color: "var(--text-h)" }}
          >
            ফর্মে ফিরে যান
          </button>
        </div>
      )}

      {/* মূল বডি */}
      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        {/* ডার্ক হিস্টোরিক্যাল সাইডবার */}
        <aside style={{ width: "390px", background: "var(--bg-secondary)", padding: "20px", borderRight: "1px solid var(--border)", overflowY: "auto", display: "flex", flexDirection: "column", gap: "14px" }}>
          <div>
            <div style={{ fontSize: "11px", fontWeight: "bold", color: "var(--accent)", letterSpacing: "0.4px" }}>
              {currentMainEra.mainTitle} ({currentMainEra.period})
            </div>
            <h2 style={{ margin: "6px 0", fontSize: "19px", color: "var(--text-h)" }}>{currentSubEra.subTitle}</h2>
            <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.5" }}>{currentSubEra.description}</p>
          </div>

          {selectedPlace && (
            <div style={{ background: "var(--surface)", padding: "16px", borderRadius: "var(--radius)", boxShadow: "var(--shadow)", borderLeft: "4px solid var(--accent)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <span style={{ fontSize: "12px", color: "var(--accent)", fontWeight: "bold" }}>⏳ {selectedPlace.year}</span>
                {selectedPlace.isCustom && (
                  <div style={{ display: "flex", gap: "6px" }}>
                    <button
                      onClick={() => openEditModal(selectedPlace)}
                      style={{ padding: "3px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--accent-border)", background: "var(--accent-bg)", color: "var(--accent)", fontWeight: "bold" }}
                    >
                      ✏️ এডিট
                    </button>
                    <button
                      onClick={() => handleDeletePlace(selectedPlace.db_id)}
                      style={{ padding: "3px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid rgba(229,115,115,0.4)", background: "rgba(229,115,115,0.12)", color: "var(--danger)", fontWeight: "bold" }}
                    >
                      🗑️ ডিলিট
                    </button>
                  </div>
                )}
              </div>
              <h3 style={{ margin: "4px 0", fontSize: "18px", color: "var(--text-h)" }}>{selectedPlace.name}</h3>
              <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "10px" }}>
                👑 <strong style={{ color: "var(--text)" }}>শাসক / প্রেক্ষাপট:</strong> {selectedPlace.ruler}
              </div>
              <p style={{ margin: 0, fontSize: "13.5px", color: "var(--text)", lineHeight: "1.65" }}>{selectedPlace.story}</p>
            </div>
          )}

          <div>
            <h4 style={{ fontSize: "12px", color: "var(--text-muted)", margin: "0 0 8px 0", fontFamily: "var(--sans)" }}>
              এই পর্যায়ের ঐতিহাসিক স্থানসমূহ ({currentSubEra.places.length}টি):
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {currentSubEra.places.map((place) => {
                const isSelected = selectedPlace?.id === place.id;
                return (
                  <button
                    key={place.id}
                    onClick={() => setSelectedPlace(place)}
                    style={{
                      textAlign: "left",
                      padding: "11px 12px",
                      borderRadius: "8px",
                      border: isSelected ? "1px solid var(--accent)" : "1px solid var(--border)",
                      background: isSelected ? "var(--accent-bg)" : "var(--surface)",
                      transition: "0.2s"
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontWeight: "bold", fontSize: "14px", color: isSelected ? "var(--accent)" : "var(--text-h)" }}>
                        📍 {place.name}
                      </span>
                      {place.isCustom && (
                        <span style={{ fontSize: "10px", background: "rgba(69,185,135,0.15)", color: "var(--success)", padding: "2px 6px", borderRadius: "4px", border: "1px solid rgba(69,185,135,0.3)" }}>
                          Custom
                        </span>
                      )}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "3px" }}>
                      {place.year} • {place.ruler}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* প্রাচীন জনপদ লিজেন্ড কার্ড */}
          {isAncientEra && showJanapadas && (
            <div style={{ background: "var(--surface)", padding: "12px", borderRadius: "var(--radius)", border: "1px solid var(--accent-border)" }}>
              <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)", marginBottom: "6px" }}>
                🔶 প্রাচীন বাংলার জনপদসমূহ (ম্যাপে ক্লিক করে নোট দেখুন):
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", fontSize: "11.5px" }}>
                {ancientJanapadas.map((j) => (
                  <div key={j.id} style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                    <span style={{ width: "11px", height: "11px", borderRadius: "3px", background: j.color, display: "inline-block" }}></span>
                    <span style={{ color: "var(--text-h)" }}>{j.name.split(" ")[0]}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </aside>

        {/* ইন্টারঅ্যাক্টিভ ম্যাপ */}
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

            <MapClickHandler
              pickMode={pickFromMap}
              onPick={(lat, lng) => {
                setFormData((prev) => ({ ...prev, lat: lat.toFixed(5), lng: lng.toFixed(5) }));
                setPickFromMap(false);
                setShowModal(true);
              }}
            />

            {/* প্রাচীন জনপদের পলিগন + boundaryNote পপআপ */}
            {isAncientEra &&
              showJanapadas &&
              ancientJanapadas.map((janapada) => (
                <Polygon
                  key={janapada.id}
                  positions={janapada.coords}
                  pathOptions={{
                    color: janapada.color,
                    fillColor: janapada.color,
                    fillOpacity: 0.22,
                    weight: 2,
                    dashArray: janapada.boundaryStatus === "approximate" ? "5, 5" : undefined
                  }}
                >
                  <Tooltip sticky>{janapada.name}</Tooltip>
                  <Popup>
                    <div style={{ maxWidth: "250px" }}>
                      <strong style={{ color: janapada.color, fontSize: "14px", fontFamily: "var(--heading)" }}>
                        {janapada.name}
                      </strong>
                      <div style={{ display: "flex", gap: "6px", alignItems: "center", margin: "4px 0 6px 0" }}>
                        <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>{janapada.period}</span>
                        {janapada.confidence && (
                          <span style={{ fontSize: "10px", padding: "1px 6px", borderRadius: "4px", background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)", textTransform: "uppercase" }}>
                            Confidence: {janapada.confidence}
                          </span>
                        )}
                      </div>
                      <p style={{ margin: "0 0 8px 0", fontSize: "12.5px", color: "var(--text)", lineHeight: "1.5" }}>
                        {janapada.description}
                      </p>
                      {janapada.boundaryNote && (
                        <div style={{ fontSize: "11px", color: "var(--warning)", background: "rgba(230, 183, 92, 0.1)", padding: "6px 8px", borderRadius: "6px", borderLeft: "2px solid var(--warning)" }}>
                          ⚠️ {janapada.boundaryNote}
                        </div>
                      )}
                    </div>
                  </Popup>
                </Polygon>
              ))}

            {currentSubEra.places.map((place) => (
              <Marker key={place.id} position={place.coords} eventHandlers={{ click: () => setSelectedPlace(place) }}>
                <Popup>
                  <strong style={{ color: "var(--accent)" }}>{place.name}</strong>
                  <div style={{ fontSize: "12px", color: "var(--text)" }}>{place.year}</div>
                </Popup>
              </Marker>
            ))}
          </MapContainer>
        </main>
      </div>

      {/* ২-স্তরের ডার্ক টাইমলাইন ফুটার */}
      <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
        <div style={{ background: "var(--bg-secondary)", padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap", borderBottom: "1px solid var(--border)" }}>
          <span style={{ color: "var(--accent)", fontSize: "12px", fontWeight: "bold" }}>↳ উপ-যুগ:</span>
          {currentMainEra.subEras.map((sub, idx) => {
            const isSubActive = subEraIdx === idx;
            return (
              <button
                key={sub.id}
                onClick={() => handleSubEraChange(idx)}
                style={{
                  padding: "5px 14px",
                  borderRadius: "15px",
                  border: isSubActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                  fontSize: "12.5px",
                  fontWeight: isSubActive ? "bold" : "normal",
                  background: isSubActive ? "var(--accent-bg)" : "var(--surface)",
                  color: isSubActive ? "var(--accent)" : "var(--text)"
                }}
              >
                {sub.subTitle}
              </button>
            );
          })}
        </div>

        <div style={{ padding: "10px 20px", overflowX: "auto" }}>
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minWidth: "max-content", margin: "0 auto" }}>
            {eras.map((mEra, index) => {
              const isMainActive = mainEraIdx === index;
              return (
                <button
                  key={mEra.id}
                  onClick={() => handleMainEraChange(index)}
                  style={{
                    padding: "8px 16px",
                    borderRadius: "8px",
                    border: isMainActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                    fontWeight: "bold",
                    fontSize: "13px",
                    background: isMainActive ? "var(--accent)" : "var(--surface)",
                    color: isMainActive ? "var(--bg)" : "var(--text-h)"
                  }}
                >
                  {mEra.mainTitle}
                </button>
              );
            })}
          </div>
        </div>
      </footer>

      {/* ডার্ক স্মার্ট অ্যাড / এডিট মডাল */}
      {showModal && (
        <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.75)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3000 }}>
          <form onSubmit={handleSavePlace} style={{ background: "var(--surface)", border: "1px solid var(--border)", padding: "22px", borderRadius: "12px", width: "450px", maxHeight: "90vh", overflowY: "auto", display: "flex", flexDirection: "column", gap: "10px" }}>
            <h3 style={{ margin: 0, color: "var(--accent)" }}>
              {editingDbId ? "✏️ ঐতিহাসিক স্থান এডিট করুন" : "📍 নতুন ঐতিহাসিক স্থান যোগ করুন"}
            </h3>

            <div style={{ background: "var(--bg-secondary)", padding: "10px", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <label style={{ fontSize: "12px", fontWeight: "bold", color: "var(--text-h)", display: "block", marginBottom: "5px" }}>
                🌐 জায়গার নাম লিখে ম্যাপের পয়েন্ট খুঁজুন (অথবা ম্যাপে ক্লিক করুন):
              </label>
              <div style={{ display: "flex", gap: "6px" }}>
                <input
                  type="text"
                  placeholder="যেমন: Idrakpur Fort বা বাগেরহাট..."
                  value={geoQuery}
                  onChange={(e) => setGeoQuery(e.target.value)}
                  style={{ flex: 1, padding: "7px", fontSize: "12.5px" }}
                />
                <button
                  type="button"
                  onClick={handleGeoSearch}
                  style={{ padding: "7px 12px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-h)", fontSize: "12px" }}
                >
                  {geoLoading ? "..." : "খুঁজুন"}
                </button>
                <button
                  type="button"
                  onClick={() => { setShowModal(false); setPickFromMap(true); }}
                  style={{ padding: "7px 10px", borderRadius: "6px", border: "none", background: "var(--accent)", color: "var(--bg)", fontWeight: "bold", fontSize: "12px" }}
                >
                  🎯 ম্যাপে পিন
                </button>
              </div>

              {geoResults.length > 0 && (
                <div style={{ marginTop: "6px", background: "var(--bg)", borderRadius: "6px", border: "1px solid var(--border)", maxHeight: "120px", overflowY: "auto" }}>
                  {geoResults.map((item, i) => (
                    <div
                      key={i}
                      onClick={() => {
                        setFormData({
                          ...formData,
                          lat: parseFloat(item.lat).toFixed(5),
                          lng: parseFloat(item.lon).toFixed(5),
                          name: formData.name || item.display_name.split(",")[0]
                        });
                        setGeoResults([]);
                      }}
                      style={{ padding: "6px 10px", fontSize: "12px", borderBottom: "1px solid var(--border-light)", cursor: "pointer", color: "var(--accent)" }}
                    >
                      📌 {item.display_name}
                    </div>
                  ))}
                </div>
              )}

              <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "6px" }}>
                ✅ নির্বাচিত পয়েন্ট: <strong style={{ color: "var(--text-h)" }}>Lat: {formData.lat}, Lng: {formData.lng}</strong>
              </div>
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <select
                value={formData.main_era_id}
                onChange={(e) => {
                  const selectedMain = eras.find((m) => m.id === e.target.value);
                  setFormData({ ...formData, main_era_id: e.target.value, sub_era_id: selectedMain.subEras[0].id });
                }}
                style={{ flex: 1, padding: "8px", fontSize: "12.5px" }}
              >
                {eras.map((m) => <option key={m.id} value={m.id}>{m.mainTitle}</option>)}
              </select>

              <select
                value={formData.sub_era_id}
                onChange={(e) => setFormData({ ...formData, sub_era_id: e.target.value })}
                style={{ flex: 1, padding: "8px", fontSize: "12.5px" }}
              >
                {eras.find((m) => m.id === formData.main_era_id)?.subEras.map((s) => (
                  <option key={s.id} value={s.id}>{s.subTitle}</option>
                ))}
              </select>
            </div>

            <input required placeholder="স্থানের নাম" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} style={{ padding: "8px" }} />
            <input required placeholder="সাল" value={formData.year} onChange={(e) => setFormData({ ...formData, year: e.target.value })} style={{ padding: "8px" }} />
            <input required placeholder="শাসক বা নির্মাতা" value={formData.ruler} onChange={(e) => setFormData({ ...formData, ruler: e.target.value })} style={{ padding: "8px" }} />

            <textarea required rows="3" placeholder="ঐতিহাসিক বিবরণ বা গল্প..." value={formData.story} onChange={(e) => setFormData({ ...formData, story: e.target.value })} style={{ padding: "8px" }} />

            <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px", marginTop: "4px" }}>
              <button type="button" onClick={() => setShowModal(false)} style={{ padding: "8px 14px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text)" }}>বাতিল</button>
              <button type="submit" style={{ padding: "8px 16px", borderRadius: "6px", border: "none", background: "var(--accent)", color: "var(--bg)", fontWeight: "bold" }}>
                {editingDbId ? "আপডেট করুন" : "ডাটাবেসে সেভ করুন"}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}