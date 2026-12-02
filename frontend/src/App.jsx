import TradeComparisonModal from "./components/TradeComparisonModal";
import { useState, useEffect, useMemo } from "react";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { historyData } from "./data/historyData";
import { ancientJanapadas } from "./data/janapadas";
import { historicalTradeRoutes } from "./data/mapLayersData";
import { filterTradeRoutes } from "./utils/routeUtils";
import Navbar from "./components/Navbar";
import InfoPanel from "./components/InfoPanel";
import HistoricalMap from "./components/HistoricalMap";
import Timeline from "./components/Timeline";
import { DynastyModal, QuizModal } from "./components/ExplorerModals";

import icon from "leaflet/dist/images/marker-icon.png";
import iconShadow from "leaflet/dist/images/marker-shadow.png";
let DefaultIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [25, 41],
  iconAnchor: [12, 41],
});
L.Marker.prototype.options.icon = DefaultIcon;

function getEraIndexByYear(year) {
  if (year < 0) return 0;
  if (year <= 1204) return 1;
  if (year <= 1757) return 2;
  if (year <= 1947) return 3;
  if (year <= 1971) return 4;
  return 5;
}

function getRepresentativeYear(mainId, subId) {
  const map = {
    "pre-maurya": -450,
    "maurya": -220,
    "gupta": 500,
    "pala": 850,
    "sena": 1150,
    "sultanate": 1400,
    "mughal": 1651,
    "nawabi": 1750,
    "company": 1760,
    "british-raj": 1905,
    "partition-1947": 1947,
    "language-1952": 1952,
    "six-point-1966": 1966,
    "liberation-1971": 1971,
    "post-1971": 2024,
  };
  if (map[subId] !== undefined) return map[subId];
  if (mainId === "bce") return -220;
  if (mainId === "ancient") return 500;
  if (mainId === "medieval") return 1651;
  if (mainId === "colonial") return 1760;
  if (mainId === "pakistani") return 1952;
  return 2024;
}

const DEFAULT_ROUTE_FILTERS = {
  useTimelineYear: true,
  routeType: "all",
  tradingPower: "all",
  commodity: "all",
  portName: "all",
  evidenceLevel: "all",
};

export default function App() {
  const [eras, setEras] = useState(historyData);
  const [mainEraIdx, setMainEraIdx] = useState(0);
  const [subEraIdx, setSubEraIdx] = useState(0);
  const [selectedPlace, setSelectedPlace] = useState(historyData[0].subEras[0].places[0]);
  const [selectedJanapada, setSelectedJanapada] = useState(null);
  const [focusCoords, setFocusCoords] = useState(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [mapStyle, setMapStyle] = useState("clean");
  const [viewPresetTrigger, setViewPresetTrigger] = useState({ preset: "local", count: 0 });
  const [fitRouteBounds, setFitRouteBounds] = useState(null);
  const [showJanapadas, setShowJanapadas] = useState(true);

  const [timeMachineMode, setTimeMachineMode] = useState(false);
  const [selectedYear, setSelectedYear] = useState(-220);

  // Phase 3 Trade Route & Port States
  const [routeFilters, setRouteFilters] = useState(DEFAULT_ROUTE_FILTERS);
  const [selectedRoute, setSelectedRoute] = useState(null);
  const [selectedPort, setSelectedPort] = useState(null);

  const [showDynastyModal, setShowDynastyModal] = useState(false);
  const [showQuizModal, setShowQuizModal] = useState(false);
  const [showCompareModal, setShowCompareModal] = useState(false);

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

  const activeYear = timeMachineMode
    ? selectedYear
    : getRepresentativeYear(currentMainEra.id, currentSubEra.id);

  const visibleJanapadas = ancientJanapadas.filter(
    (j) => activeYear >= j.periodStart && activeYear <= j.periodEnd
  );

  // Combined Route Filtering
  const filteredRoutes = useMemo(
    () => filterTradeRoutes(historicalTradeRoutes, { ...routeFilters, activeYear }),
    [routeFilters, activeYear]
  );

  const handleYearChange = (year) => {
    setSelectedYear(year);
    const targetEraIdx = getEraIndexByYear(year);
    if (targetEraIdx !== mainEraIdx) {
      setMainEraIdx(targetEraIdx);
      setSubEraIdx(0);
      const nextPlace = eras[targetEraIdx].subEras[0].places[0];
      setSelectedPlace(nextPlace);
      setFocusCoords(nextPlace.coords);
      setSelectedJanapada(null);
    }
  };

  const handleMainEraChange = (index) => {
    setMainEraIdx(index);
    setSubEraIdx(0);
    const nextPlace = eras[index].subEras[0].places[0];
    setSelectedPlace(nextPlace);
    setFocusCoords(nextPlace.coords);
    setSelectedJanapada(null);
    setSearchQuery("");
  };

  const handleSubEraChange = (index) => {
    setSubEraIdx(index);
    const nextPlace = currentMainEra.subEras[index].places[0];
    setSelectedPlace(nextPlace);
    setFocusCoords(nextPlace.coords);
    setSelectedJanapada(null);
  };

  const handleGeoSearch = async () => {
    if (!geoQuery.trim()) return;
    setGeoLoading(true);
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(geoQuery)}&limit=5`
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
          const latest = targetPlaces[targetPlaces.length - 1];
          setSelectedPlace(latest);
          setFocusCoords(latest.coords);
          setSelectedJanapada(null);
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
          const first = updatedEras[mainEraIdx].subEras[subEraIdx].places[0];
          setSelectedPlace(first);
          setFocusCoords(first.coords);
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
      <Navbar
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        searchResults={searchResults}
        onSelectSearchResult={(item) => {
          setMainEraIdx(item.mIdx);
          setSubEraIdx(item.sIdx);
          setSelectedPlace(item);
          setFocusCoords(item.coords);
          setSelectedJanapada(null);
          setSearchQuery("");
        }}
        openAddModal={openAddModal}
        isAncientEra={visibleJanapadas.length > 0}
        showJanapadas={showJanapadas}
        setShowJanapadas={setShowJanapadas}
        onSelectMapView={(preset) => setViewPresetTrigger((prev) => ({ preset, count: prev.count + 1 }))}
        mapStyle={mapStyle}
        setMapStyle={setMapStyle}
        onOpenDynastyModal={() => setShowDynastyModal(true)}
        onOpenQuizModal={() => setShowQuizModal(true)}
        onOpenCompareModal={() => setShowCompareModal(true)}
      />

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

      <div style={{ display: "flex", flex: 1, overflow: "hidden" }}>
        <InfoPanel
          currentMainEra={currentMainEra}
          currentSubEra={currentSubEra}
          selectedPlace={selectedPlace}
          onSelectPlace={(p) => {
            setSelectedPlace(p);
            setFocusCoords(p.coords);
          }}
          selectedJanapada={selectedJanapada}
          onSelectJanapada={setSelectedJanapada}
          onClearJanapada={() => setSelectedJanapada(null)}
          onEditPlace={openEditModal}
          onDeletePlace={handleDeletePlace}
          visibleJanapadas={visibleJanapadas}
          showJanapadas={showJanapadas}
          activeYear={activeYear}
          onFocusCoords={(coords) => setFocusCoords([...coords])}
          filteredRoutes={filteredRoutes}
          selectedRoute={selectedRoute}
          onSelectRoute={(route) => {
            setSelectedRoute(route);
            setSelectedPort(null);
            setSelectedJanapada(null);
            setFitRouteBounds(route.coords);
          }}
          onClearRoute={() => setSelectedRoute(null)}
          selectedPort={selectedPort}
          onSelectPort={(port) => {
            setSelectedPort(port);
            setSelectedRoute(null);
            setFocusCoords([port.lat, port.lng]);
          }}
          onClearPort={() => setSelectedPort(null)}
          routeFilters={routeFilters}
          setRouteFilters={setRouteFilters}
          onResetFilters={() => setRouteFilters(DEFAULT_ROUTE_FILTERS)}
        />

        <HistoricalMap
          mapStyle={mapStyle}
          focusCoords={focusCoords}
          fitRouteBounds={fitRouteBounds}
          filteredRoutes={filteredRoutes}
          selectedRoute={selectedRoute}
          onSelectRoute={(route) => {
            setSelectedRoute(route);
            setSelectedPort(null);
            setSelectedJanapada(null);
            setFitRouteBounds(route.coords);
          }}
          selectedPort={selectedPort}
          onSelectPort={(port) => {
            setSelectedPort(port);
            setSelectedRoute(null);
            setFocusCoords([port.lat, port.lng]);
          }}
          viewPresetTrigger={viewPresetTrigger}
          onSelectMapView={(preset) => setViewPresetTrigger((prev) => ({ preset, count: prev.count + 1 }))}
          onSelectPlace={(p) => {
            setSelectedPlace(p);
            setFocusCoords(p.coords);
          }}
          selectedJanapada={selectedJanapada}
          onSelectJanapada={setSelectedJanapada}
          onClearJanapada={() => setSelectedJanapada(null)}
          pickFromMap={pickFromMap}
          onPickLocation={(lat, lng) => {
            setFormData((prev) => ({ ...prev, lat: lat.toFixed(5), lng: lng.toFixed(5) }));
            setPickFromMap(false);
            setShowModal(true);
          }}
          showJanapadas={showJanapadas}
          setShowJanapadas={setShowJanapadas}
          visibleJanapadas={visibleJanapadas}
          places={currentSubEra.places}
          activeYear={activeYear}
        />
      </div>

      <Timeline
        eras={eras}
        mainEraIdx={mainEraIdx}
        subEraIdx={subEraIdx}
        currentMainEra={currentMainEra}
        onMainEraChange={handleMainEraChange}
        onSubEraChange={handleSubEraChange}
        timeMachineMode={timeMachineMode}
        setTimeMachineMode={setTimeMachineMode}
        selectedYear={selectedYear}
        onYearChange={handleYearChange}
      />

      {showDynastyModal && (
        <DynastyModal
          onClose={() => setShowDynastyModal(false)}
          onJumpToCapital={(coords) => setFocusCoords([...coords])}
        />
      )}

      {showQuizModal && <QuizModal onClose={() => setShowQuizModal(false)} />}
        {showCompareModal && (
  <TradeComparisonModal
    onClose={() => setShowCompareModal(false)}
    onSelectRouteFromCompare={(route) => {
      setSelectedRoute(route);
      setSelectedPort(null);
      setSelectedJanapada(null);
      setFitRouteBounds(route.coords);
    }}
  />
)}

      {/* স্মার্ট অ্যাড / এডিট মডাল */}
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