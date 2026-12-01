import { formatHistoricalYear } from "../utils/dateUtils";

const QUICK_YEARS = [
  { year: -450, label: "৪৫০ BCE" },
  { year: -300, label: "৩০০ BCE" },
  { year: 600, label: "৬০০ CE" },
  { year: 750, label: "৭৫০ CE" },
  { year: 1204, label: "১২০৪ CE" },
  { year: 1610, label: "১৬১০ CE" },
  { year: 1757, label: "১৭৫৭ CE" },
  { year: 1952, label: "১৯৫২ CE" },
  { year: 1971, label: "১৯৭১ CE" },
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
  // Year 0 এড়িয়ে যাওয়ার হ্যান্ডলার
  const handleSliderInput = (e) => {
    let val = Number(e.target.value);
    if (val === 0) val = 1;
    onYearChange(val);
  };

  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
      {/* ওপরের বার: মোড সুইচার + উপ-যুগ অথবা ইয়ার স্লাইডার */}
      <div style={{ background: "var(--bg-secondary)", padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px", flexWrap: "wrap", borderBottom: "1px solid var(--border)" }}>
        
        {/* মোড টগল বাটন */}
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
          /* সাধারণ উপ-যুগ বাটনসমূহ */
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
          /* ইন্টারঅ্যাক্টিভ টাইম ট্রাভেল স্লাইডার */
          <div style={{ display: "flex", alignItems: "center", gap: "14px", flex: 1, minWidth: "280px" }}>
            <span style={{ fontSize: "13px", fontWeight: "bold", color: "var(--accent)", minWidth: "155px" }}>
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

      {/* নিচের বার: ৬টি প্রধান যুগ অথবা গুরুত্বপূর্ণ সালের শর্টকাট */}
      <div style={{ padding: "10px 20px", overflowX: "auto" }}>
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
          <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", minWidth: "max-content", margin: "0 auto" }}>
            <span style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>⚡ দ্রুত জাম্প:</span>
            {QUICK_YEARS.map((item) => {
              const isYearActive = Math.abs(selectedYear - item.year) <= 15;
              return (
                <button
                  key={item.year}
                  onClick={() => onYearChange(item.year)}
                  style={{
                    padding: "6px 12px",
                    borderRadius: "8px",
                    border: isYearActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                    fontWeight: "bold",
                    fontSize: "12px",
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