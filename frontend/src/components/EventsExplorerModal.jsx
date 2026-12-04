import { useState, useMemo } from "react";
import { HISTORICAL_EVENTS, EVENT_CATEGORIES } from "../data/historicalEvents";
import { getSourcesByIds } from "../data/historicalSources";
import { formatHistoricalYear } from "../utils/dateUtils";

export default function EventsExplorerModal({
  onClose,
  onExploreEventOnMap,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeEventId, setActiveEventId] = useState(HISTORICAL_EVENTS[0]?.id);

  const filteredEvents = useMemo(() => {
    return HISTORICAL_EVENTS.filter((evt) => {
      const matchesCat =
        selectedCategory === "all" || evt.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        evt.title.toLowerCase().includes(q) ||
        evt.locationName.toLowerCase().includes(q) ||
        evt.summary.toLowerCase().includes(q) ||
        evt.relatedEntities.some((ent) => ent.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  const activeEvent = useMemo(() => {
    return (
      filteredEvents.find((e) => e.id === activeEventId) ||
      filteredEvents[0] ||
      null
    );
  }, [filteredEvents, activeEventId]);

  const activeSources = useMemo(() => {
    return activeEvent ? getSourcesByIds(activeEvent.sourceIds) : [];
  }, [activeEvent]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2500,
        background: "rgba(9, 14, 26, 0.86)",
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
          maxWidth: "1080px",
          height: "86vh",
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          borderRadius: "14px",
          boxShadow: "0 20px 50px rgba(0,0,0,0.7)",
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
              📜 ঐতিহাসিক ঘটনাবলি এক্সপ্লোরার (Historical Events Explorer)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              প্রাচীনকাল থেকে আধুনিক বাংলাদেশ পর্যন্ত প্রামাণিক ঐতিহাসিক ঘটনাসমূহ ও মানচিত্র সংযোগ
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
            {EVENT_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    padding: "5px 11px",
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
                  {cat.label}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            placeholder="🔍 ঘটনা, স্থান বা শাসকের নাম খুঁজুন..."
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

        {/* মূল বডি: বামে ক্রনোলজিক্যাল তালিকা, ডানে বিস্তারিত ও ম্যাপ অ্যাকশন */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "minmax(280px, 38%) 1fr",
            overflow: "hidden",
          }}
        >
          {/* বাম কলাম: ঘটনাবলির ক্রনোলজিক্যাল তালিকা */}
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
            {filteredEvents.length === 0 ? (
              <div style={{ padding: "20px", textAlign: "center", color: "var(--text-muted)", fontSize: "13px" }}>
                কোনো মিল পাওয়া যায়নি। অন্য শব্দ বা ক্যাটাগরি দিয়ে খুঁজুন।
              </div>
            ) : (
              filteredEvents.map((evt) => {
                const isSelected = activeEvent?.id === evt.id;
                return (
                  <button
                    key={evt.id}
                    onClick={() => setActiveEventId(evt.id)}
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
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
                      <span style={{ fontSize: "11px", fontWeight: "bold", color: "var(--accent)" }}>
                        ⏳ {evt.date}
                      </span>
                      <span style={{ fontSize: "10px", padding: "2px 6px", borderRadius: "4px", background: "var(--surface)", color: "var(--text-muted)" }}>
                        {evt.confidence === "Strongly documented" ? "✓ প্রামাণিক" : "সমর্থিত"}
                      </span>
                    </div>
                    <div style={{ fontSize: "13.5px", fontWeight: "bold", color: "var(--text-h)" }}>
                      {evt.title}
                    </div>
                    <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
                      📍 {evt.locationName}
                    </div>
                  </button>
                );
              })
            )}
          </div>

          {/* ডান কলাম: নির্বাচিত ঘটনার পূর্ণ বিবরণ */}
          <div style={{ overflowY: "auto", padding: "20px 24px" }}>
            {activeEvent ? (
              <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                  <span style={{ padding: "4px 10px", borderRadius: "6px", background: "var(--accent-bg)", border: "1px solid var(--accent-border)", color: "var(--accent)", fontSize: "12px", fontWeight: "bold" }}>
                    📅 {activeEvent.date} ({formatHistoricalYear(activeEvent.startYear)})
                  </span>
                  <span style={{ padding: "4px 10px", borderRadius: "6px", background: "var(--surface)", color: "var(--text-muted)", fontSize: "11.5px" }}>
                    তারিখের নির্ভুলতা: {activeEvent.datePrecision}
                  </span>
                </div>

                <h3 style={{ margin: 0, fontSize: "21px", color: "var(--text-h)", lineHeight: "1.35" }}>
                  {activeEvent.title}
                </h3>

                <div style={{ fontSize: "13px", color: "var(--accent)", fontWeight: "bold" }}>
                  📍 ঐতিহাসিক স্থান: {activeEvent.locationName}
                </div>

                {/* ম্যাপ ও টাইমলাইনে দেখার অ্যাকশন বাটন */}
                <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => {
                      if (onExploreEventOnMap) onExploreEventOnMap(activeEvent);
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
                      display: "flex",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    🗺️ মানচিত্র ও টাইমলাইনে এই ঘটনাটি দেখুন
                  </button>
                </div>

                <div style={{ padding: "14px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)", lineHeight: "1.65", fontSize: "14px", color: "var(--text)" }}>
                  <p style={{ margin: "0 0 10px 0", fontWeight: "bold", color: "var(--text-h)" }}>
                    {activeEvent.summary}
                  </p>
                  <p style={{ margin: 0 }}>{activeEvent.details}</p>
                </div>

                <div style={{ padding: "12px 14px", borderRadius: "10px", background: "rgba(16, 185, 129, 0.08)", border: "1px solid rgba(16, 185, 129, 0.3)" }}>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--success)", marginBottom: "4px" }}>
                    🏛️ ঐতিহাসিক তাৎপর্য:
                  </div>
                  <div style={{ fontSize: "13.5px", color: "var(--text-h)" }}>
                    {activeEvent.significance}
                  </div>
                </div>

                <div>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--text-muted)", marginBottom: "6px" }}>
                    🔗 সংশ্লিষ্ট ব্যক্তিত্ব, শক্তি ও স্থান:
                  </div>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                    {activeEvent.relatedEntities.map((tag, i) => (
                      <span
                        key={i}
                        style={{
                          padding: "4px 10px",
                          borderRadius: "14px",
                          background: "var(--surface)",
                          border: "1px solid var(--border)",
                          fontSize: "12px",
                          color: "var(--text-h)",
                        }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* প্রামাণিক উৎসসমূহ */}
                <div style={{ borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)", marginBottom: "6px" }}>
                    📚 প্রামাণিক সূত্র ও রেফারেন্স ({activeEvent.confidence}):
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