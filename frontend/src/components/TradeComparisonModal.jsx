import { useState, useMemo } from "react";
import { historicalTradeRoutes } from "../data/mapLayersData";
import { getActiveCapitalByYear } from "../data/administrativeHistory";
import { formatHistoricalYear } from "../utils/dateUtils";

const PRESET_YEARS = [
  { year: -220, label: "খ্রিস্টপূর্ব ২২০ অব্দ (মৌর্য ও তাম্রলিপ্ত যুগ)" },
  { year: 850, label: "৮৫০ খ্রিস্টাব্দ (পাল সাম্রাজ্য)" },
  { year: 1400, label: "১৪০০ খ্রিস্টাব্দ (স্বাধীন সুলতানি আমল)" },
  { year: 1651, label: "১৬৫১ খ্রিস্টাব্দ (মুঘল সুবাহ ও হুগলি কুঠি)" },
  { year: 1750, label: "১৭৫০ খ্রিস্টাব্দ (নবাবী ও কলকাতা বাণিজ্য)" },
  { year: 1880, label: "১৮৮০ খ্রিস্টাব্দ (ব্রিটিশ রেল ও স্টিমার যুগ)" },
  { year: 2020, label: "২০২০ খ্রিস্টাব্দ (আধুনিক বাংলাদেশ)" },
];

function getSnapshotByYear(year) {
  const activeRoutes = historicalTradeRoutes.filter(
    (r) => year >= r.startYear && year <= r.endYear
  );
  const capital = getActiveCapitalByYear(year);

  const powers = new Set();
  const commodities = new Set();
  const ports = new Set();

  activeRoutes.forEach((r) => {
    r.tradingPowers?.forEach((p) => powers.add(p));
    r.commodities?.forEach((c) => commodities.add(c));
    if (r.origin) ports.add(r.origin.split("(")[0].trim());
    if (r.destination) ports.add(r.destination.split("(")[0].trim());
  });

  return {
    year,
    capital,
    activeRoutes,
    powers: Array.from(powers),
    commodities: Array.from(commodities),
    ports: Array.from(ports),
  };
}

export default function TradeComparisonModal({ onClose, onSelectRouteFromCompare }) {
  const [yearA, setYearA] = useState(1400);
  const [yearB, setYearB] = useState(1651);

  const snapA = useMemo(() => getSnapshotByYear(yearA), [yearA]);
  const snapB = useMemo(() => getSnapshotByYear(yearB), [yearB]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.8)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3500, padding: "16px" }}>
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", width: "860px", maxWidth: "96vw", maxHeight: "90vh", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "var(--shadow)" }}>
        {/* হেডার */}
        <div style={{ padding: "14px 20px", background: "var(--bg-secondary)", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <h3 style={{ margin: 0, color: "var(--accent)", fontSize: "17px" }}>⚖️ দুটি ঐতিহাসিক সময়ের বাণিজ্য নেটওয়ার্ক তুলনা</h3>
            <span style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
              বন্দর স্থানান্তর, নদীপথের পরিবর্তন, বাণিজ্য শক্তি ও পণ্যের বিবর্তন তুলনা করুন
            </span>
          </div>
          <button onClick={onClose} style={{ padding: "5px 11px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-h)" }}>
            ✕ বন্ধ করুন
          </button>
        </div>

        {/* সময় নির্বাচন বার */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", padding: "12px 20px", background: "var(--bg)", borderBottom: "1px solid var(--border)" }}>
          <div>
            <label style={{ fontSize: "11.5px", fontWeight: "bold", color: "#38bdf8", display: "block", marginBottom: "4px" }}>
              🔵 প্রথম সময়কাল নির্বাচন করুন:
            </label>
            <select
              value={yearA}
              onChange={(e) => setYearA(Number(e.target.value))}
              style={{ width: "100%", padding: "7px", fontSize: "12.5px" }}
            >
              {PRESET_YEARS.map((p) => (
                <option key={p.year} value={p.year}>{p.label}</option>
              ))}
            </select>
          </div>

          <div>
            <label style={{ fontSize: "11.5px", fontWeight: "bold", color: "#f59e0b", display: "block", marginBottom: "4px" }}>
              🟠 দ্বিতীয় সময়কাল নির্বাচন করুন:
            </label>
            <select
              value={yearB}
              onChange={(e) => setYearB(Number(e.target.value))}
              style={{ width: "100%", padding: "7px", fontSize: "12.5px" }}
            >
              {PRESET_YEARS.map((p) => (
                <option key={p.year} value={p.year}>{p.label}</option>
              ))}
            </select>
          </div>
        </div>

        {/* তুলনামূলক কন্টেন্ট */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "14px", padding: "16px 20px", overflowY: "auto" }}>
          {[snapA, snapB].map((snap, index) => {
            const accentColor = index === 0 ? "#38bdf8" : "#f59e0b";
            return (
              <div
                key={snap.year}
                style={{
                  background: "var(--bg-secondary)",
                  border: `1px solid ${accentColor}44`,
                  borderTop: `3px solid ${accentColor}`,
                  borderRadius: "10px",
                  padding: "14px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "10px"
                }}
              >
                <div style={{ fontSize: "15px", fontWeight: "bold", color: accentColor }}>
                  ⏳ {formatHistoricalYear(snap.year)}
                </div>

                {snap.capital && (
                  <div style={{ fontSize: "12px", background: "var(--surface)", padding: "8px 10px", borderRadius: "6px" }}>
                    👑 <strong>প্রধান রাজধানী:</strong> {snap.capital.city} <br />
                    <span style={{ color: "var(--text-muted)", fontSize: "11px" }}>🛡️ {snap.capital.regime}</span>
                  </div>
                )}

                <div style={{ fontSize: "12px" }}>
                  <strong>🛡️ সক্রিয় বাণিজ্য শক্তি ({snap.powers.length}টি):</strong>
                  <div style={{ color: "var(--text-muted)", marginTop: "3px", lineHeight: "1.45" }}>
                    {snap.powers.length > 0 ? snap.powers.join(", ") : "তথ্য সংযুক্ত হচ্ছে"}
                  </div>
                </div>

                <div style={{ fontSize: "12px" }}>
                  <strong>📦 প্রধান বাণিজ্যিক পণ্য:</strong>
                  <div style={{ color: "var(--text-muted)", marginTop: "3px", lineHeight: "1.45" }}>
                    {snap.commodities.length > 0 ? snap.commodities.slice(0, 7).join(", ") : "তথ্য সংযুক্ত হচ্ছে"}
                  </div>
                </div>

                <div>
                  <strong style={{ fontSize: "12px" }}>🧭 সক্রিয় বাণিজ্য রুট ({snap.activeRoutes.length}টি):</strong>
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px", marginTop: "6px" }}>
                    {snap.activeRoutes.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => {
                          onSelectRouteFromCompare(r);
                          onClose();
                        }}
                        style={{
                          textAlign: "left",
                          padding: "6px 8px",
                          borderRadius: "6px",
                          border: "1px solid var(--border)",
                          background: "var(--surface)",
                          fontSize: "11.5px",
                          color: "var(--text-h)"
                        }}
                      >
                        <span style={{ color: accentColor, fontWeight: "bold" }}>[{r.id}]</span> {r.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}