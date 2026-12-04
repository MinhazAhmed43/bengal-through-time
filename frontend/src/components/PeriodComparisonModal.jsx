import { useState, useMemo } from "react";
import {
  COMPARABLE_PERIODS,
  generatePeriodComparisonAnalysis,
} from "../data/periodComparisonData";
import { getSourcesByIds } from "../data/historicalSources";

const COMPARISON_CATEGORIES = [
  { key: "politicalStructure", label: "👑 রাজনৈতিক কাঠামো" },
  { key: "majorDynasties", label: "🏰 প্রধান রাজবংশ ও শক্তি", isList: true },
  { key: "importantCities", label: "🏙️ গুরুত্বপূর্ণ নগরী", isList: true },
  { key: "majorPorts", label: "⚓ প্রধান বন্দরসমূহ", isList: true },
  { key: "tradeRoutes", label: "⛵ বাণিজ্য রুট", isList: true },
  { key: "commodities", label: "📦 প্রধান বাণিজ্যিক পণ্য", isList: true },
  { key: "tradingPartners", label: "🤝 বাণিজ্যিক অংশীদার", isList: true },
  { key: "riverTransportation", label: "🌊 নদী ও জলপথ পরিবহন" },
  { key: "economicActivities", label: "💰 অর্থনৈতিক কর্মকাণ্ড" },
  { key: "culturalDevelopments", label: "🕌 স্থাপত্য ও সাংস্কৃতিক বিকাশ" },
];

export default function PeriodComparisonModal({
  onClose,
  onJumpToPeriodYear,
}) {
  const [periodAId, setPeriodAId] = useState("bengal-sultanate");
  const [periodBId, setPeriodBId] = useState("mughal-bengal");

  const periodA = useMemo(
    () =>
      COMPARABLE_PERIODS.find((p) => p.id === periodAId) ||
      COMPARABLE_PERIODS[0],
    [periodAId]
  );

  const periodB = useMemo(
    () =>
      COMPARABLE_PERIODS.find((p) => p.id === periodBId) ||
      COMPARABLE_PERIODS[2],
    [periodBId]
  );

  const aiAnalysis = useMemo(
    () => generatePeriodComparisonAnalysis(periodA, periodB),
    [periodA, periodB]
  );

  const combinedSources = useMemo(() => {
    const ids = Array.from(
      new Set([...(periodA.sourceIds || []), ...(periodB.sourceIds || [])])
    );
    return getSourcesByIds(ids);
  }, [periodA, periodB]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2600,
        background: "rgba(9, 14, 26, 0.9)",
        backdropFilter: "blur(7px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1180px",
          height: "90vh",
          background: "var(--bg-secondary)",
          border: "1px solid var(--accent-border)",
          borderRadius: "14px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.85)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* হেডার */}
        <div
          style={{
            padding: "13px 20px",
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
              ⚖️ ঐতিহাসিক যুগ তুলনা ইঞ্জিন (Period Comparison Engine)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              দুটি ঐতিহাসিক যুগের রাজনীতি, বন্দর, বাণিজ্য নেটওয়ার্ক ও অর্থনৈতিক রূপান্তরের প্রামাণিক তুলনা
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

        {/* যুগ নির্বাচন বার */}
        <div
          style={{
            padding: "12px 20px",
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            gap: "12px",
            alignItems: "center",
          }}
        >
          <div>
            <label style={{ fontSize: "11px", fontWeight: "bold", color: "#fbbf24", display: "block", marginBottom: "4px" }}>
              প্রথম যুগ (Period A):
            </label>
            <select
              value={periodAId}
              onChange={(e) => setPeriodAId(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: "8px",
                border: "1px solid #f59e0b",
                background: "var(--bg)",
                color: "var(--text-h)",
                fontWeight: "bold",
                fontSize: "13px",
              }}
            >
              {COMPARABLE_PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.timeRange})
                </option>
              ))}
            </select>
          </div>

          <div style={{ fontSize: "18px", fontWeight: "bold", color: "var(--accent)", paddingTop: "14px" }}>
            VS
          </div>

          <div>
            <label style={{ fontSize: "11px", fontWeight: "bold", color: "#38bdf8", display: "block", marginBottom: "4px" }}>
              দ্বিতীয় যুগ (Period B):
            </label>
            <select
              value={periodBId}
              onChange={(e) => setPeriodBId(e.target.value)}
              style={{
                width: "100%",
                padding: "8px 10px",
                borderRadius: "8px",
                border: "1px solid #38bdf8",
                background: "var(--bg)",
                color: "var(--text-h)",
                fontWeight: "bold",
                fontSize: "13px",
              }}
            >
              {COMPARABLE_PERIODS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.timeRange})
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* তুলনা বডি */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 22px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {/* AI প্রমাণভিত্তিক তুলনামূলক বিশ্লেষণ কার্ড */}
          {aiAnalysis && (
            <div
              style={{
                background: "var(--bg)",
                border: "1px solid var(--accent-border)",
                borderRadius: "12px",
                padding: "16px",
                display: "flex",
                flexDirection: "column",
                gap: "10px",
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                <span style={{ fontSize: "14px", fontWeight: "bold", color: "var(--accent)" }}>
                  🧠 ঐতিহাসিক রূপান্তর ও বিশ্লেষণ (Evidence-Based Synthesis)
                </span>
                <span style={{ fontSize: "11px", color: "var(--success)", fontWeight: "bold" }}>
                  ✓ Qualitative Historical Comparison
                </span>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "12px" }}>
                <div style={{ background: "var(--surface)", padding: "11px 13px", borderRadius: "9px", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "#fbbf24", marginBottom: "5px" }}>
                    🔄 কী কী পরিবর্তিত হয়েছে:
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12.5px", color: "var(--text)", lineHeight: "1.6" }}>
                    {aiAnalysis.whatChanged.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>

                <div style={{ background: "var(--surface)", padding: "11px 13px", borderRadius: "9px", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "12px", fontWeight: "bold", color: "#6ee7b7", marginBottom: "5px" }}>
                    🏛️ কী কী অপরিবর্তিত বা ধারাবাহিক ছিল:
                  </div>
                  <ul style={{ margin: 0, paddingLeft: "18px", fontSize: "12.5px", color: "var(--text)", lineHeight: "1.6" }}>
                    {aiAnalysis.whatRemainedSimilar.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div style={{ fontSize: "12.5px", color: "var(--text-h)", lineHeight: "1.6" }}>
                <strong style={{ color: "var(--accent)" }}>📌 পরিবর্তনের ঐতিহাসিক কারণ:</strong>{" "}
                {aiAnalysis.historicalFactors}
              </div>

              <div style={{ fontSize: "11px", color: "var(--text-muted)", fontStyle: "italic" }}>
                ℹ️ {aiAnalysis.evidenceNote}
              </div>
            </div>
          )}

          {/* পাশাপাশি তুলনা টেবিল (Side-by-Side Comparison) */}
          <div style={{ border: "1px solid var(--border)", borderRadius: "12px", overflow: "hidden" }}>
            {/* টেবিল হেডার */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "210px 1fr 1fr",
                background: "var(--surface)",
                borderBottom: "1px solid var(--border)",
                padding: "11px 14px",
                fontWeight: "bold",
                fontSize: "13px",
              }}
            >
              <div style={{ color: "var(--text-muted)" }}>তুলনার ক্ষেত্র</div>
              <div style={{ color: "#fbbf24" }}>
                {periodA.name}
                <div style={{ fontSize: "11px", fontWeight: "normal", color: "var(--text-muted)" }}>
                  {periodA.timeRange}
                </div>
              </div>
              <div style={{ color: "#38bdf8" }}>
                {periodB.name}
                <div style={{ fontSize: "11px", fontWeight: "normal", color: "var(--text-muted)" }}>
                  {periodB.timeRange}
                </div>
              </div>
            </div>

            {/* টেবিল রোসমূহ */}
            {COMPARISON_CATEGORIES.map((cat, idx) => {
              const valA = periodA[cat.key];
              const valB = periodB[cat.key];
              return (
                <div
                  key={cat.key}
                  style={{
                    display: "grid",
                    gridTemplateColumns: "210px 1fr 1fr",
                    background: idx % 2 === 0 ? "var(--bg)" : "var(--bg-secondary)",
                    borderBottom: "1px solid var(--border-light)",
                    padding: "11px 14px",
                    gap: "12px",
                    fontSize: "12.5px",
                    lineHeight: "1.55",
                  }}
                >
                  <div style={{ fontWeight: "bold", color: "var(--text-h)" }}>{cat.label}</div>
                  <div style={{ color: "var(--text)" }}>
                    {cat.isList && Array.isArray(valA) ? valA.join(" • ") : valA}
                  </div>
                  <div style={{ color: "var(--text)" }}>
                    {cat.isList && Array.isArray(valB) ? valB.join(" • ") : valB}
                  </div>
                </div>
              );
            })}
          </div>

          {/* ম্যাপে যাওয়ার অ্যাকশন বাটন ও প্রামাণিক সূত্র */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "10px", paddingTop: "4px" }}>
            <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
              <strong style={{ color: "var(--accent)" }}>📚 প্রামাণিক সূত্র:</strong>{" "}
              {combinedSources.map((s) => s.title).join(" • ")}
            </div>

            <div style={{ display: "flex", gap: "8px" }}>
              <button
                onClick={() => {
                  if (onJumpToPeriodYear) onJumpToPeriodYear(periodA.representativeYear);
                  onClose();
                }}
                style={{
                  padding: "7px 13px",
                  borderRadius: "8px",
                  border: "1px solid #f59e0b",
                  background: "var(--accent-bg)",
                  color: "#fbbf24",
                  fontWeight: "bold",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                🗺️ মানচিত্রে {periodA.name.split(" ")[0]} দেখুন
              </button>

              <button
                onClick={() => {
                  if (onJumpToPeriodYear) onJumpToPeriodYear(periodB.representativeYear);
                  onClose();
                }}
                style={{
                  padding: "7px 13px",
                  borderRadius: "8px",
                  border: "1px solid #38bdf8",
                  background: "rgba(56, 189, 248, 0.14)",
                  color: "#7dd3fc",
                  fontWeight: "bold",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                🗺️ মানচিত্রে {periodB.name.split(" ")[0]} দেখুন
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}