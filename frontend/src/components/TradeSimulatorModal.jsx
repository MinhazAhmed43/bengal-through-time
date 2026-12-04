import { useState, useMemo } from "react";
import { TRADE_SIMULATIONS } from "../data/tradeSimulations";
import { getSourcesByIds } from "../data/historicalSources";
import { formatHistoricalYear } from "../utils/dateUtils";

export default function TradeSimulatorModal({
  onClose,
  onVisualizeJourneyOnMap,
}) {
  const [selectedSimId, setSelectedSimId] = useState(TRADE_SIMULATIONS[0]?.id);
  const [activeStopIdx, setActiveStopIdx] = useState(0);

  const activeSim = useMemo(() => {
    return (
      TRADE_SIMULATIONS.find((s) => s.id === selectedSimId) ||
      TRADE_SIMULATIONS[0]
    );
  }, [selectedSimId]);

  const stops = activeSim?.stops || [];
  const currentStop = stops[activeStopIdx] || stops[0];

  const activeSources = useMemo(() => {
    return activeSim ? getSourcesByIds(activeSim.sourceIds) : [];
  }, [activeSim]);

  const handleSelectSim = (id) => {
    setSelectedSimId(id);
    setActiveStopIdx(0);
  };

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
          boxShadow: "0 20px 55px rgba(0,0,0,0.8)",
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
              ⛵ ঐতিহাসিক বাণিজ্য যাত্রা সিমুলেটর (Trade Journey Simulator)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              প্রাচীন ও মধ্যযুগীয় বাংলায় পণ্য ও বণিকদের ধাপে ধাপে যাতায়াত ও বাণিজ্য করিডোর বিশ্লেষণ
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

        {/* মূল বডি: বামে যাত্রাপথ নির্বাচন, ডানে ধাপে ধাপে যাত্রা সিমুলেশন */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "minmax(280px, 34%) 1fr",
            overflow: "hidden",
          }}
        >
          {/* বাম কলাম: বাণিজ্য করিডোরের তালিকা */}
          <div
            style={{
              borderRight: "1px solid var(--border)",
              overflowY: "auto",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              background: "var(--bg)",
            }}
          >
            <div style={{ fontSize: "11.5px", fontWeight: "bold", color: "var(--text-muted)", padding: "2px 4px" }}>
              🧭 একটি বাণিজ্য করিডোর নির্বাচন করুন:
            </div>

            {TRADE_SIMULATIONS.map((sim) => {
              const isSelected = sim.id === activeSim?.id;
              return (
                <button
                  key={sim.id}
                  onClick={() => handleSelectSim(sim.id)}
                  style={{
                    textAlign: "left",
                    padding: "12px 13px",
                    borderRadius: "10px",
                    border: isSelected
                      ? "1.5px solid var(--accent)"
                      : "1px solid var(--border)",
                    background: isSelected ? "var(--accent-bg)" : "var(--bg-secondary)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <div style={{ fontSize: "11px", color: "var(--accent)", fontWeight: "bold" }}>
                    ⏳ {sim.period}
                  </div>
                  <div style={{ fontSize: "13.5px", fontWeight: "bold", color: "var(--text-h)", lineHeight: "1.35" }}>
                    {sim.title}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                    🚩 {sim.origin} ➔ 🏁 {sim.destination}
                  </div>
                </button>
              );
            })}
          </div>

          {/* ডান কলাম: ধাপে ধাপে যাত্রার বিবরণ ও ম্যাপ অ্যাকশন */}
          <div style={{ overflowY: "auto", padding: "20px 24px", display: "flex", flexDirection: "column", gap: "15px" }}>
            {activeSim && (
              <>
                {/* প্রামাণিকতা ব্যাজ ও শিরোনাম */}
                <div style={{ display: "flex", flexWrap: "wrap", gap: "8px", alignItems: "center" }}>
                  <span style={{ padding: "4px 10px", borderRadius: "6px", background: "rgba(16, 185, 129, 0.12)", border: "1px solid rgba(16, 185, 129, 0.4)", color: "var(--success)", fontSize: "11.5px", fontWeight: "bold" }}>
                    ✓ {activeSim.evidenceLabel}
                  </span>
                  <span style={{ padding: "4px 10px", borderRadius: "6px", background: "var(--surface)", color: "var(--text-muted)", fontSize: "11.5px" }}>
                    {activeSim.transportType}
                  </span>
                </div>

                <h3 style={{ margin: 0, fontSize: "20px", color: "var(--text-h)" }}>
                  {activeSim.title}
                </h3>

                <p style={{ margin: 0, fontSize: "13.5px", lineHeight: "1.6", color: "var(--text)" }}>
                  {activeSim.summary}
                </p>

                {/* প্রস্থান, গন্তব্য, পণ্য ও রাজনৈতিক শক্তি */}
                <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "10px", background: "var(--bg)", padding: "12px 14px", borderRadius: "10px", border: "1px solid var(--border)", fontSize: "12.5px" }}>
                  <div>
                    <strong style={{ color: "var(--accent)" }}>🚩 প্রস্থান:</strong> {activeSim.origin}
                  </div>
                  <div>
                    <strong style={{ color: "var(--accent)" }}>🏁 গন্তব্য:</strong> {activeSim.destination}
                  </div>
                  <div>
                    <strong style={{ color: "var(--accent)" }}>📦 বাণিজ্যিক পণ্য:</strong> {activeSim.commodities.join(", ")}
                  </div>
                  <div>
                    <strong style={{ color: "var(--accent)" }}>👑 রাজনৈতিক শক্তি:</strong> {activeSim.politicalPower}
                  </div>
                </div>

                {/* ধাপে ধাপে যাত্রা পথ (Interactive Route Stops Stepper) */}
                <div style={{ background: "var(--bg)", padding: "15px", borderRadius: "12px", border: "1px solid var(--border)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "12px", flexWrap: "wrap", gap: "8px" }}>
                    <span style={{ fontSize: "13px", fontWeight: "bold", color: "var(--accent)" }}>
                      📍 যাত্রাপথের ধাপসমূহ ({stops.length}টি ঘাঁটি):
                    </span>

                    <button
                      onClick={() => {
                        if (onVisualizeJourneyOnMap) onVisualizeJourneyOnMap(activeSim, currentStop);
                        onClose();
                      }}
                      style={{
                        padding: "7px 14px",
                        borderRadius: "8px",
                        border: "none",
                        background: "var(--accent)",
                        color: "var(--bg)",
                        fontWeight: "bold",
                        fontSize: "12px",
                        cursor: "pointer",
                      }}
                    >
                      🗺️ পুরো রুটটি মানচিত্রে অ্যানিমেট করুন ({formatHistoricalYear(activeSim.year)})
                    </button>
                  </div>

                  {/* ধাপ বাটনসমূহ */}
                  <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "14px" }}>
                    {stops.map((stop, idx) => {
                      const isCurrent = idx === activeStopIdx;
                      return (
                        <button
                          key={stop.step}
                          onClick={() => setActiveStopIdx(idx)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: "8px",
                            border: isCurrent
                              ? "1.5px solid var(--accent)"
                              : "1px solid var(--border)",
                            background: isCurrent ? "var(--accent-bg)" : "var(--surface)",
                            color: isCurrent ? "var(--accent)" : "var(--text-h)",
                            fontSize: "12px",
                            fontWeight: "bold",
                            cursor: "pointer",
                          }}
                        >
                          ধাপ {stop.step}: {stop.name.split(" ")[0]}
                        </button>
                      );
                    })}
                  </div>

                  {/* নির্বাচিত ধাপের বিস্তারিত কার্ড */}
                  {currentStop && (
                    <div style={{ padding: "14px", borderRadius: "10px", background: "var(--surface)", border: "1px solid var(--accent-border)" }}>
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px", marginBottom: "6px" }}>
                        <div style={{ fontSize: "15px", fontWeight: "bold", color: "var(--text-h)" }}>
                          ধাপ {currentStop.step}: {currentStop.name}
                        </div>
                        <span style={{ fontSize: "11px", padding: "3px 8px", borderRadius: "12px", background: "var(--bg)", color: "var(--accent)", fontWeight: "bold" }}>
                          {currentStop.role}
                        </span>
                      </div>
                      <p style={{ margin: "0 0 10px 0", fontSize: "13.5px", lineHeight: "1.65", color: "var(--text)" }}>
                        {currentStop.note}
                      </p>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                        <button
                          onClick={() => setActiveStopIdx((i) => Math.max(0, i - 1))}
                          disabled={activeStopIdx === 0}
                          style={{
                            padding: "5px 12px",
                            borderRadius: "6px",
                            border: "1px solid var(--border)",
                            background: "var(--bg)",
                            color: "var(--text-h)",
                            fontSize: "12px",
                            cursor: "pointer",
                            opacity: activeStopIdx === 0 ? 0.4 : 1,
                          }}
                        >
                          ◀ আগের ঘাঁটি
                        </button>

                        <button
                          onClick={() => {
                            if (onVisualizeJourneyOnMap) onVisualizeJourneyOnMap(activeSim, currentStop);
                            onClose();
                          }}
                          style={{
                            padding: "5px 12px",
                            borderRadius: "6px",
                            border: "1px solid var(--accent)",
                            background: "var(--accent-bg)",
                            color: "var(--accent)",
                            fontSize: "12px",
                            fontWeight: "bold",
                            cursor: "pointer",
                          }}
                        >
                          📌 এই ঘাঁটিটি ম্যাপে দেখুন
                        </button>

                        <button
                          onClick={() => setActiveStopIdx((i) => Math.min(stops.length - 1, i + 1))}
                          disabled={activeStopIdx >= stops.length - 1}
                          style={{
                            padding: "5px 12px",
                            borderRadius: "6px",
                            border: "1px solid var(--border)",
                            background: "var(--bg)",
                            color: "var(--text-h)",
                            fontSize: "12px",
                            cursor: "pointer",
                            opacity: activeStopIdx >= stops.length - 1 ? 0.4 : 1,
                          }}
                        >
                          পরবর্তী ঘাঁটি ▶
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* বণিক সম্প্রদায় ও প্রামাণিক সূত্র */}
                <div style={{ fontSize: "12px", color: "var(--text-muted)", borderTop: "1px solid var(--border)", paddingTop: "10px" }}>
                  <div style={{ marginBottom: "4px" }}>
                    <strong style={{ color: "var(--text-h)" }}>👥 সংশ্লিষ্ট বণিক সম্প্রদায়:</strong>{" "}
                    {activeSim.tradingCommunities.join(" • ")}
                  </div>
                  <div>
                    <strong style={{ color: "var(--accent)" }}>📚 প্রামাণিক সূত্র:</strong>{" "}
                    {activeSources.map((s) => `${s.title}${s.author ? ` (${s.author})` : ""}`).join(" • ")}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}