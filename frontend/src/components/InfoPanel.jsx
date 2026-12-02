import { getActiveCapitalByYear } from "../data/administrativeHistory";
import { formatHistoricalYear } from "../utils/dateUtils";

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
  visibleJanapadas = [],
  showJanapadas = true,
  activeYear = -450,
  onFocusCoords,
}) {
  const activeCapital = getActiveCapitalByYear(activeYear);
  const safePlaces = currentSubEra?.places || [];

  return (
    <aside style={{ width: "390px", background: "var(--bg-secondary)", padding: "18px", borderRight: "1px solid var(--border)", overflowY: "auto", display: "flex", flexDirection: "column", gap: "13px" }}>
      {/* যুগ ও বর্তমান সক্রিয় সালের হেডার */}
      <div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
          <span style={{ fontSize: "11px", fontWeight: "bold", color: "var(--accent)", letterSpacing: "0.4px" }}>
            {currentMainEra?.mainTitle}
          </span>
          <span style={{ fontSize: "11px", fontWeight: "bold", padding: "2px 8px", borderRadius: "10px", background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}>
            ⏳ {formatHistoricalYear(activeYear)}
          </span>
        </div>
        <h2 style={{ margin: "6px 0", fontSize: "18px", color: "var(--text-h)" }}>{currentSubEra?.subTitle}</h2>
        <p style={{ margin: 0, fontSize: "12.5px", color: "var(--text-muted)", lineHeight: "1.5" }}>{currentSubEra?.description}</p>
      </div>

      {/* তৎকালীন প্রধান রাজধানী হাইলাইট কার্ড */}
      {activeCapital && (
        <div
          onClick={() => {
            if (onClearJanapada) onClearJanapada();
            if (onFocusCoords) onFocusCoords(activeCapital.coords);
          }}
          title="ম্যাপে রাজধানীটি দেখতে ক্লিক করুন"
          style={{
            background: "linear-gradient(135deg, rgba(220, 38, 38, 0.14), rgba(217, 119, 6, 0.14))",
            padding: "12px 14px",
            borderRadius: "var(--radius)",
            border: "1px solid rgba(245, 158, 11, 0.45)",
            cursor: "pointer",
            transition: "0.2s"
          }}
        >
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span style={{ fontSize: "11px", fontWeight: "bold", color: "#fbbf24" }}>
              👑 তৎকালীন প্রধান রাজধানী (ম্যাপে দেখতে ক্লিক করুন)
            </span>
          </div>
          <div style={{ fontSize: "15px", fontWeight: "bold", color: "var(--text-h)", marginTop: "4px" }}>
            {activeCapital.city}
          </div>
          <div style={{ fontSize: "11.5px", color: "var(--text-muted)", marginTop: "2px" }}>
            🛡️ {activeCapital.regime} • {activeCapital.yearLabel}
          </div>
          <p style={{ margin: "6px 0 0 0", fontSize: "12px", color: "var(--text)", lineHeight: "1.45" }}>
            {activeCapital.reason}
          </p>
        </div>
      )}

      {/* জনপদ বা ঐতিহাসিক অঞ্চল সিলেক্ট করা থাকলে বিস্তারিত কার্ড দেখাবে */}
      {selectedJanapada ? (
        <div style={{ background: "var(--surface)", padding: "15px", borderRadius: "var(--radius)", boxShadow: "var(--shadow)", borderLeft: `4px solid ${selectedJanapada.color}` }}>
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

          <h3 style={{ margin: "4px 0", fontSize: "17px", color: "var(--text-h)" }}>{selectedJanapada.name}</h3>
          <div style={{ display: "flex", gap: "8px", alignItems: "center", marginBottom: "8px", flexWrap: "wrap" }}>
            <span style={{ fontSize: "12px", color: "var(--text-muted)" }}>⏳ {selectedJanapada.period}</span>
            {selectedJanapada.confidence && (
              <span style={{ fontSize: "10px", padding: "2px 6px", borderRadius: "4px", background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)", textTransform: "uppercase" }}>
                Confidence: {selectedJanapada.confidence}
              </span>
            )}
          </div>

          {selectedJanapada.capital && (
            <div style={{ fontSize: "12px", color: "var(--text)", marginBottom: "6px" }}>
              💠 <strong>আঞ্চলিক রাজধানী:</strong> {selectedJanapada.capital}
            </div>
          )}

          {selectedJanapada.modernRegions && (
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px" }}>
              📍 <strong style={{ color: "var(--text)" }}>বর্তমান অঞ্চল:</strong> {selectedJanapada.modernRegions.join(", ")}
            </div>
          )}

          <p style={{ margin: "0 0 10px 0", fontSize: "13px", color: "var(--text)", lineHeight: "1.6" }}>
            {selectedJanapada.description}
          </p>

          {selectedJanapada.sources && selectedJanapada.sources.length > 0 && (
            <div style={{ fontSize: "11px", color: "var(--text-muted)", marginBottom: "8px", paddingTop: "6px", borderTop: "1px solid var(--border-light)" }}>
              📚 <strong style={{ color: "var(--text-h)" }}>ঐতিহাসিক সূত্র:</strong> {selectedJanapada.sources.join(" • ")}
            </div>
          )}

          {selectedJanapada.boundaryNote && (
            <div style={{ fontSize: "11px", color: "var(--warning)", background: "rgba(230, 183, 92, 0.1)", padding: "7px 9px", borderRadius: "6px", borderLeft: "3px solid var(--warning)", lineHeight: "1.45" }}>
              ⚠️ {selectedJanapada.boundaryNote}
            </div>
          )}
        </div>
      ) : (
        selectedPlace && (
          <div style={{ background: "var(--surface)", padding: "15px", borderRadius: "var(--radius)", boxShadow: "var(--shadow)", borderLeft: "4px solid var(--accent)" }}>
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
            <h3 style={{ margin: "4px 0", fontSize: "17px", color: "var(--text-h)" }}>{selectedPlace.name}</h3>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px" }}>
              👑 <strong style={{ color: "var(--text)" }}>শাসক / প্রেক্ষাপট:</strong> {selectedPlace.ruler}
            </div>
            <p style={{ margin: 0, fontSize: "13px", color: "var(--text)", lineHeight: "1.6" }}>{selectedPlace.story}</p>
          </div>
        )
      )}

      {/* এই সময়ে সক্রিয় জনপদ ও অঞ্চলসমূহ */}
      {visibleJanapadas.length > 0 && showJanapadas && (
        <div style={{ background: "var(--surface)", padding: "12px", borderRadius: "var(--radius)", border: "1px solid var(--accent-border)" }}>
          <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)", marginBottom: "8px" }}>
            🔶 এই সময়ে সক্রিয় জনপদসমূহ ({visibleJanapadas.length}টি):
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", fontSize: "11.5px" }}>
            {visibleJanapadas.map((j) => (
              <button
                key={j.id}
                onClick={() => {
                  onSelectJanapada(j);
                  if (onFocusCoords && j.capitalCoords) onFocusCoords(j.capitalCoords);
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "6px",
                  padding: "6px 8px",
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

      {/* এই পর্যায়ের ঐতিহাসিক স্থানসমূহের তালিকা */}
      <div>
        <h4 style={{ fontSize: "12px", color: "var(--text-muted)", margin: "0 0 8px 0", fontFamily: "var(--sans)" }}>
          এই পর্যায়ের ঐতিহাসিক স্থানসমূহ ({safePlaces.length}টি):
        </h4>
        <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
          {safePlaces.map((place) => {
            const isSelected = !selectedJanapada && selectedPlace?.id === place.id;
            return (
              <button
                key={place.id}
                onClick={() => {
                  if (onClearJanapada) onClearJanapada();
                  onSelectPlace(place);
                }}
                style={{
                  textAlign: "left",
                  padding: "10px 12px",
                  borderRadius: "8px",
                  border: isSelected ? "1px solid var(--accent)" : "1px solid var(--border)",
                  background: isSelected ? "var(--accent-bg)" : "var(--surface)",
                  transition: "0.2s"
                }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontWeight: "bold", fontSize: "13.5px", color: isSelected ? "var(--accent)" : "var(--text-h)" }}>
                    📍 {place.name}
                  </span>
                  {place.isCustom && (
                    <span style={{ fontSize: "10px", background: "rgba(69,185,135,0.15)", color: "var(--success)", padding: "2px 6px", borderRadius: "4px", border: "1px solid rgba(69,185,135,0.3)" }}>
                      Custom
                    </span>
                  )}
                </div>
                <div style={{ fontSize: "11.5px", color: "var(--text-muted)", marginTop: "3px" }}>
                  {place.year} • {place.ruler}
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </aside>
  );
}