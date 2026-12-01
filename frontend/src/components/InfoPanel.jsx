import { ancientJanapadas } from "../data/janapadas";

export default function InfoPanel({
  currentMainEra,
  currentSubEra,
  selectedPlace,
  onSelectPlace,
  selectedJanapada,
  onSelectJanapada,
  onClearJanapada,
  onEditPlace,
  onDeletePlace,
  isAncientEra,
  showJanapadas,
}) {
  return (
    <aside style={{ width: "390px", background: "var(--bg-secondary)", padding: "20px", borderRight: "1px solid var(--border)", overflowY: "auto", display: "flex", flexDirection: "column", gap: "14px" }}>
      <div>
        <div style={{ fontSize: "11px", fontWeight: "bold", color: "var(--accent)", letterSpacing: "0.4px" }}>
          {currentMainEra.mainTitle} ({currentMainEra.period})
        </div>
        <h2 style={{ margin: "6px 0", fontSize: "19px", color: "var(--text-h)" }}>{currentSubEra.subTitle}</h2>
        <p style={{ margin: 0, fontSize: "13px", color: "var(--text-muted)", lineHeight: "1.5" }}>{currentSubEra.description}</p>
      </div>

      {/* জনপদ বা ঐতিহাসিক অঞ্চল সিলেক্ট করা থাকলে বিস্তারিত কার্ড দেখাবে */}
      {selectedJanapada ? (
        <div style={{ background: "var(--surface)", padding: "16px", borderRadius: "var(--radius)", boxShadow: "var(--shadow)", borderLeft: `4px solid ${selectedJanapada.color}` }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
            <span style={{ fontSize: "11px", color: selectedJanapada.color, fontWeight: "bold" }}>
              🔶 {selectedJanapada.categoryLabel || "প্রাচীন জনপদ"}
            </span>
            <button
              onClick={onClearJanapada}
              style={{ padding: "2px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text)" }}
            >
              ✕ বন্ধ করুন
            </button>
          </div>

          <h3 style={{ margin: "4px 0", fontSize: "18px", color: "var(--text-h)" }}>{selectedJanapada.name}</h3>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "10px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>⏳ {selectedJanapada.period}</span>
            {selectedJanapada.confidence && (
              <span style={{ fontSize: "10px", padding: "2px 6px", borderRadius: "4px", background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)", textTransform: "uppercase" }}>
                Confidence: {selectedJanapada.confidence}
              </span>
            )}
          </div>

          {selectedJanapada.capital && (
            <div style={{ fontSize: "12px", color: "var(--text)", marginBottom: "6px" }}>
              🏛️ <strong>প্রধান কেন্দ্র / রাজধানী:</strong> {selectedJanapada.capital}
            </div>
          )}

          {selectedJanapada.modernRegions && (
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "10px" }}>
              📍 <strong style={{ color: "var(--text)" }}>বর্তমান অঞ্চল:</strong> {selectedJanapada.modernRegions.join(", ")}
            </div>
          )}

          <p style={{ margin: "0 0 10px 0", fontSize: "13.5px", color: "var(--text)", lineHeight: "1.65" }}>
            {selectedJanapada.description}
          </p>

          {selectedJanapada.sources && selectedJanapada.sources.length > 0 && (
            <div style={{ fontSize: "11.5px", color: "var(--text-muted)", marginBottom: "10px", paddingTop: "8px", borderTop: "1px solid var(--border-light)" }}>
              📚 <strong style={{ color: "var(--text-h)" }}>ঐতিহাসিক সূত্র:</strong> {selectedJanapada.sources.join(" • ")}
            </div>
          )}

          {selectedJanapada.boundaryNote && (
            <div style={{ fontSize: "11.5px", color: "var(--warning)", background: "rgba(230, 183, 92, 0.1)", padding: "8px 10px", borderRadius: "6px", borderLeft: "3px solid var(--warning)", lineHeight: "1.5" }}>
              ⚠️ {selectedJanapada.boundaryNote}
            </div>
          )}
        </div>
      ) : (
        /* নির্বাচিত ঐতিহাসিক স্থানের কার্ড */
        selectedPlace && (
          <div style={{ background: "var(--surface)", padding: "16px", borderRadius: "var(--radius)", boxShadow: "var(--shadow)", borderLeft: "4px solid var(--accent)" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
              <span style={{ fontSize: "12px", color: "var(--accent)", fontWeight: "bold" }}>⏳ {selectedPlace.year}</span>
              {selectedPlace.isCustom && (
                <div style={{ display: "flex", gap: "6px" }}>
                  <button
                    onClick={() => onEditPlace(selectedPlace)}
                    style={{ padding: "3px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--accent-border)", background: "var(--accent-bg)", color: "var(--accent)", fontWeight: "bold" }}
                  >
                    ✏️ এডিট
                  </button>
                  <button
                    onClick={() => onDeletePlace(selectedPlace.db_id)}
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
        )
      )}

      {/* এই পর্যায়ের ঐতিহাসিক স্থানসমূহের তালিকা */}
      <div>
        <h4 style={{ fontSize: "12px", color: "var(--text-muted)", margin: "0 0 8px 0", fontFamily: "var(--sans)" }}>
          এই পর্যায়ের ঐতিহাসিক স্থানসমূহ ({currentSubEra.places.length}টি):
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {currentSubEra.places.map((place) => {
            const isSelected = !selectedJanapada && selectedPlace?.id === place.id;
            return (
              <button
                key={place.id}
                onClick={() => {
                  onClearJanapada();
                  onSelectPlace(place);
                }}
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

      {/* ৯টি ঐতিহাসিক অঞ্চলের লিজেন্ড কার্ড */}
      {isAncientEra && showJanapadas && (
        <div style={{ background: "var(--surface)", padding: "12px", borderRadius: "var(--radius)", border: "1px solid var(--accent-border)" }}>
          <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)", marginBottom: "8px" }}>
            🔶 প্রাচীন বাংলার ৯টি জনপদ ও অঞ্চল (বিস্তারিত দেখতে ক্লিক করুন):
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", fontSize: "11.5px" }}>
            {ancientJanapadas.map((j) => (
              <button
                key={j.id}
                onClick={() => onSelectJanapada(j)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "5px 8px",
                  borderRadius: "6px",
                  border: selectedJanapada?.id === j.id ? `1px solid ${j.color}` : "1px solid var(--border)",
                  background: selectedJanapada?.id === j.id ? "var(--bg-secondary)" : "transparent",
                  textAlign: "left"
                }}
              >
                <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: j.color, display: "inline-block", flexShrink: 0 }}></span>
                <span style={{ color: "var(--text-h)" }}>{j.name.split(" ")[0]}</span>
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}