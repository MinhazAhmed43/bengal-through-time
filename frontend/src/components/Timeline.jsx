import { formatHistoricalYear } from "../utils/dateUtils";

const CENTURY_MILESTONES = [
  { year: -500, label: "৫০০ BCE" },
  { year: -400, label: "৪০০ BCE" },
  { year: -300, label: "৩০০ BCE" },
  { year: -100, label: "১০০ BCE" },
  { year: 300, label: "৩০০ CE" },
  { year: 600, label: "৬০০ CE" },
  { year: 800, label: "৮০০ CE" },
  { year: 1000, label: "১০০০ CE" },
  { year: 1204, label: "১২০৪ CE" },
  { year: 1400, label: "১৪০০ CE" },
  { year: 1610, label: "১৬১০ CE" },
  { year: 1704, label: "১৭০৪ CE" },
  { year: 1772, label: "১৭৭২ CE" },
  { year: 1829, label: "১৮২৯ CE" },
  { year: 1905, label: "১৯০৫ CE" },
  { year: 1947, label: "১৯৪৭ CE" },
  { year: 1971, label: "১৯৭১ CE" },
  { year: 2015, label: "২০১৫ CE" },
];

export default function Timeline({
  eras,
  mainEraIdx,
  subEraIdx,
  currentMainEra,
  onMainEraChange,
  onSubEraChange,
  timeMachineMode,
  setTimeMachineMode,
  selectedYear,
  onYearChange,
}) {
  const handleSliderInput = (e) => {
    let val = Number(e.target.value);
    if (val === 0) val = 1;
    onYearChange(val);
  };

  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
      {/* ওপরের বার: মোড সুইচার + উপ-যুগ অথবা ইয়ার স্লাইডার */}
      <div style={{ background: "var(--bg-secondary)", padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", borderBottom: "1px solid var(--border)" }}>
        <button
          onClick={() => setTimeMachineMode((prev) => !prev)}
          style={{
            padding: "5px 12px",
            borderRadius: "15px",
            border: "1px solid var(--accent)",
            fontSize: "12px",
            fontWeight: "bold",
            background: timeMachineMode ? "var(--accent)" : "var(--surface)",
            color: timeMachineMode ? "var(--bg)" : "var(--accent)",
            flexShrink: 0
          }}
        >
          {timeMachineMode ? "📚 যুগ-ভিত্তিক মোডে ফিরুন" : "🕰️ Time Machine Slider চালু করুন"}
        </button>

        {!timeMachineMode ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap", flex: 1 }}>
            <span style={{ color: "var(--accent)", fontSize: "12px", fontWeight: "bold" }}>↳ উপ-যুগ:</span>
            {currentMainEra.subEras.map((sub, idx) => {
              const isSubActive = subEraIdx === idx;
              return (
                <button
                  key={sub.id}
                  onClick={() => onSubEraChange(idx)}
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
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: 1, minWidth: "280px" }}>
            <span style={{ fontSize: "13px", fontWeight: "bold", color: "var(--accent)", minWidth: "160px" }}>
              ⏳ {formatHistoricalYear(selectedYear)}
            </span>
            <input
              type="range"
              min="-500"
              max="2026"
              step="1"
              value={selectedYear}
              onChange={handleSliderInput}
              style={{ flex: 1, accentColor: "var(--accent)", cursor: "pointer" }}
            />
          </div>
        )}
      </div>

      {/* নিচের বার: ৬টি প্রধান যুগ অথবা প্রতি ১০০ বছরের Century Timeline */}
      <div style={{ padding: "9px 16px", overflowX: "auto" }}>
        {!timeMachineMode ? (
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minWidth: "max-content", margin: "0 auto" }}>
            {eras.map((mEra, index) => {
              const isMainActive = mainEraIdx === index;
              return (
                <button
                  key={mEra.id}
                  onClick={() => onMainEraChange(index)}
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
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "6px", minWidth: "max-content", margin: "0 auto" }}>
            <span style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: "bold", marginRight: "4px" }}>
              📅 শতাব্দী ও মাইলফলক:
            </span>
            {CENTURY_MILESTONES.map((item) => {
              const isYearActive = Math.abs(selectedYear - item.year) <= 20;
              return (
                <button
                  key={item.year}
                  onClick={() => onYearChange(item.year)}
                  style={{
                    padding: "5px 10px",
                    borderRadius: "6px",
                    border: isYearActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                    fontWeight: isYearActive ? "bold" : "normal",
                    fontSize: "11.5px",
                    background: isYearActive ? "var(--accent)" : "var(--surface)",
                    color: isYearActive ? "var(--bg)" : "var(--text-h)"
                  }}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </footer>
  );
}