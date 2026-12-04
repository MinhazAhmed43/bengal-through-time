import { useState, useMemo } from "react";
import { HISTORICAL_CITIES, CITY_TYPES } from "../data/historicalCities";
import { HISTORICAL_EVENTS } from "../data/historicalEvents";
import { getSourcesByIds } from "../data/historicalSources";
import { formatHistoricalYear } from "../utils/dateUtils";

export default function CityExplorerModal({
  onClose,
  onNavigateToCityOnMap,
  onSelectEventFromCity,
}) {
  const [selectedType, setSelectedType] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeCityId, setActiveCityId] = useState(HISTORICAL_CITIES[0]?.id);

  const filteredCities = useMemo(() => {
    return HISTORICAL_CITIES.filter((city) => {
      const matchesType =
        selectedType === "all" || city.cityType === selectedType;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        city.name.toLowerCase().includes(q) ||
        city.modernName.toLowerCase().includes(q) ||
        city.alternativeNames.some((alt) => alt.toLowerCase().includes(q)) ||
        city.summary.toLowerCase().includes(q);
      return matchesType && matchesSearch;
    });
  }, [selectedType, searchQuery]);

  const activeCity = useMemo(() => {
    return (
      filteredCities.find((c) => c.id === activeCityId) ||
      filteredCities[0] ||
      null
    );
  }, [filteredCities, activeCityId]);

  const relatedEvents = useMemo(() => {
    if (!activeCity?.relatedEventIds) return [];
    return HISTORICAL_EVENTS.filter((evt) =>
      activeCity.relatedEventIds.includes(evt.id)
    );
  }, [activeCity]);

  const activeSources = useMemo(() => {
    return activeCity ? getSourcesByIds(activeCity.sourceIds) : [];
  }, [activeCity]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2500,
        background: "rgba(9, 14, 26, 0.88)",
        backdropFilter: "blur(6px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1120px",
          height: "88vh",
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          borderRadius: "14px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.75)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* হেডার */}
        <div
          style={{
            padding: "14px 20px",
            background: "var(--bg)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: "12px",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "18px", color: "var(--accent)" }}>
              🏛️ ঐতিহাসিক নগর ও বন্দর এক্সপ্লোরার (Historical City Explorer)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              বাংলার ১৩টি প্রাচীন ও মধ্যযুগীয় রাজধানী ও বন্দরের উত্থান, নদী-ভূগোল এবং পতনের ইতিহাস
            </div>
          </div>

          <button
            onClick={onClose}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text-h)",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            ✕ বন্ধ করুন
          </button>
        </div>

        {/* ফিল্টার ও সার্চ বার */}
        <div
          style={{
            padding: "10px 20px",
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {CITY_TYPES.map((t) => {
              const isSelected = selectedType === t.id;
              return (
                <button
                  key={t.id}
                  onClick={() => setSelectedType(t.id)}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "16px",
                    border: isSelected
                      ? "1px solid var(--accent)"
                      : "1px solid var(--border)",
                    background: isSelected ? "var(--accent)" : "var(--bg)",
                    color: isSelected ? "var(--bg)" : "var(--text-h)",
                    fontSize: "12px",
                    fontWeight: isSelected ? "bold" : "normal",
                    cursor: "pointer",
                  }}
                >
                  {t.label}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            placeholder="🔍 নগর, প্রাচীন নাম বা আধুনিক জেলা খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg)",
              color: "var(--text-h)",
              fontSize: "12.5px",
              minWidth: "240px",
            }}
          />
        </div>

        {/* মূল বডি: বামে শহর ডিরেক্টরি, ডানে শহরের বিস্তারিত প্রোফাইল */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "minmax(270px, 34%) 1fr",
            overflow: "hidden",
          }}
        >
          {/* বাম কলাম: নগর ও বন্দরের তালিকা */}
          <div
            style={{
              borderRight: "1px solid var(--border)",
              overflowY: "auto",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
            }}
          >
            {filteredCities.length === 0 ? (
              <div style={{ padding: "20px", textAlign: "center", color: "var(--text-muted)", fontSize: "13px" }}>
                কোনো শহর পাওয়া যায়নি।
              </div>
            ) : (
              filteredCities.map((city) => {
                const isSelected = activeCity?.id === city.id;
                return (
                  <button
                    key={city.id}
                    onClick={() => setActiveCityId(city.id)}
                    style={{
                      textAlign: "left",
                      padding: "11px 13px",
                      borderRadius: "10px",
                      border: isSelected
                        ? "1.5px solid var(--accent)"
                        : "1px solid var(--border)",
                      background: isSelected ? "var(--accent-bg)" : "var(--bg)",
                      cursor: "pointer",
                      display: "flex",
                      flexDirection: "column",
                      gap: "4px",
                    }}
                  >
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                      <span style={{ fontSize: "11px", fontWeight: "bold", color: "var(--accent)" }}>
                        ⏳ {city.activePeriods}
                      </span>
                      <span style={{ fontSize: "10.5px", color: "var(--text-muted)" }}>
                        {city.cityType === "port" ? "⚓ বন্দর" : city.cityType === "capital" ? "👑 রাজধানী" : "🏪 বাণিজ্য"}
                      </span>
                    </div>
                    <div style={{ fontSize: "14px", fontWeight: "bold", color: "var(--text-h)" }}>
                      {city.name}
                    </div>
                    <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
                      📍 আধুনিক: {city.modernName}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* ডান কলাম: শহরের বিস্তারিত প্রোফাইল */}
          <div style={{ overflowY: "auto", padding: "20px 24px" }}>
            {activeCity ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                  <span style={{ padding: "4px 10px", borderRadius: "6px", background: "var(--accent-bg)", border: "1px solid var(--accent-border)", color: "var(--accent)", fontSize: "12px", fontWeight: "bold" }}>
                    ⏳ সক্রিয় কাল: {activeCity.activePeriods}
                  </span>
                  <span style={{ padding: "4px 10px", borderRadius: "6px", background: "var(--surface)", color: "var(--text-muted)", fontSize: "11.5px" }}>
                    বিকল্প নাম: {activeCity.alternativeNames.join(", ")}
                  </span>
                </div>

                <h3 style={{ margin: 0, fontSize: "22px", color: "var(--text-h)" }}>
                  {activeCity.name}
                </h3>

                {/* প্রত্নতাত্ত্বিক বনাম আধুনিক অবস্থান সতর্কতা ও ব্যাখ্যা */}
                <div style={{ padding: "11px 14px", borderRadius: "9px", background: "rgba(245, 158, 11, 0.08)", border: "1px solid rgba(245, 158, 11, 0.3)", fontSize: "12.5px", color: "var(--text-h)" }}>
                  <strong style={{ color: "var(--accent)" }}>📍 আধুনিক অবস্থান:</strong> {activeCity.modernName}
                  <div style={{ marginTop: "4px", color: "var(--text-muted)", lineHeight: "1.55" }}>
                    <strong>প্রত্নতাত্ত্বিক ও ভৌগোলিক প্রেক্ষাপট:</strong> {activeCity.historicalLocationDescription}
                  </div>
                </div>

                {/* ম্যাপে দেখার বাটন */}
                <div>
                  <button
                    onClick={() => {
                      if (onNavigateToCityOnMap) onNavigateToCityOnMap(activeCity);
                      onClose();
                    }}
                    style={{
                      padding: "9px 16px",
                      borderRadius: "8px",
                      border: "none",
                      background: "var(--accent)",
                      color: "var(--bg)",
                      fontWeight: "bold",
                      fontSize: "13px",
                      cursor: "pointer",
                    }}
                  >
                    🗺️ মানচিত্রে {activeCity.name.split(" ")[0]} ({formatHistoricalYear(activeCity.peakYear)}) দেখুন
                  </button>
                </div>

                <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.65", color: "var(--text-h)", background: "var(--bg)", padding: "13px", borderRadius: "10px", border: "1px solid var(--border)" }}>
                  {activeCity.summary}
                </p>

                {/* ৪টি মূল বিশ্লেষণ কার্ড */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "12px" }}>
                  <div style={{ padding: "12px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div style={{ fontWeight: "bold", fontSize: "13px", color: "var(--accent)", marginBottom: "5px" }}>
                      💰 অর্থনীতি ও বাণিজ্য
                    </div>
                    <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "var(--text)" }}>
                      {activeCity.economicHistory}
                    </div>
                  </div>

                  <div style={{ padding: "12px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div style={{ fontWeight: "bold", fontSize: "13px", color: "var(--accent)", marginBottom: "5px" }}>
                      👑 রাজনৈতিক ইতিহাস
                    </div>
                    <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "var(--text)" }}>
                      {activeCity.politicalHistory}
                    </div>
                  </div>

                  <div style={{ padding: "12px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div style={{ fontWeight: "bold", fontSize: "13px", color: "#38bdf8", marginBottom: "5px" }}>
                      🌊 নদী ও ভৌগোলিক গুরুত্ব
                    </div>
                    <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "var(--text)" }}>
                      {activeCity.geographyAndRivers}
                    </div>
                  </div>

                  <div style={{ padding: "12px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                    <div style={{ fontWeight: "bold", fontSize: "13px", color: "#f87171", marginBottom: "5px" }}>
                      📉 উত্থান ও পরিবর্তনের কারণ
                    </div>
                    <div style={{ fontSize: "12.5px", lineHeight: "1.6", color: "var(--text)" }}>
                      {activeCity.riseAndDecline}
                    </div>
                  </div>
                </div>

                {/* সংশ্লিষ্ট ঐতিহাসিক ঘটনাবলি (Cross-Link) */}
                {relatedEvents.length > 0 && (
                  <div style={{ padding: "12px 14px", borderRadius: "10px", background: "var(--surface)", border: "1px solid var(--border)" }}>
                    <div style={{ fontSize: "12.5px", fontWeight: "bold", color: "var(--accent)", marginBottom: "8px" }}>
                      📜 এই শহরের সাথে যুক্ত ঐতিহাসিক ঘটনাবলি:
                    </div>
                    <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                      {relatedEvents.map((evt) => (
                        <button
                          key={evt.id}
                          onClick={() => {
                            if (onSelectEventFromCity) onSelectEventFromCity(evt);
                          }}
                          style={{
                            textAlign: "left",
                            padding: "8px 11px",
                            borderRadius: "7px",
                            border: "1px solid var(--border)",
                            background: "var(--bg)",
                            color: "var(--text-h)",
                            fontSize: "12.5px",
                            cursor: "pointer",
                            display: "flex",
                            justifyContent: "space-between",
                            alignItems: "center",
                          }}
                        >
                          <span>• {evt.title}</span>
                          <span style={{ color: "var(--accent)", fontSize: "11px", fontWeight: "bold" }}>
                            {evt.date} →
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {/* প্রামাণিক উৎসসমূহ */}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)", marginBottom: "6px" }}>
                    📚 প্রামাণিক সূত্র ও রেফারেন্স ({activeCity.confidence}):
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12px", color: "var(--text-muted)", lineHeight: "1.6" }}>
                    {activeSources.map((src) => (
                      <li key={src.id}>
                        <strong style={{ color: "var(--text-h)" }}>{src.title}</strong>
                        {src.author ? ` — ${src.author}` : ""} ({src.publisher})
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}