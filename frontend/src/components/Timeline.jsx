import { useState, useEffect, useRef } from "react";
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
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [playSpeed, setPlaySpeed] = useState(1);
  const [openBottomMenu, setOpenBottomMenu] = useState(null); // "eras" | "milestones" | null

  const subEras = currentMainEra?.subEras || [];
  const currentSubEra = subEras[subEraIdx] || subEras[0];

  const stateRef = useRef({
    eras,
    mainEraIdx,
    subEraIdx,
    subEras,
    timeMachineMode,
    onMainEraChange,
    onSubEraChange,
    onYearChange,
  });

  useEffect(() => {
    stateRef.current = {
      eras,
      mainEraIdx,
      subEraIdx,
      subEras,
      timeMachineMode,
      onMainEraChange,
      onSubEraChange,
      onYearChange,
    };
  });

  useEffect(() => {
    if (!isAutoPlaying) return;

    const tickMs = timeMachineMode
      ? Math.round(450 / playSpeed)
      : Math.round(2400 / playSpeed);

    const timer = setInterval(() => {
      const s = stateRef.current;
      if (s.timeMachineMode) {
        s.onYearChange((prev) => {
          const next = prev + 10;
          if (next >= 2026) {
            setIsAutoPlaying(false);
            return 2026;
          }
          return next === 0 ? 1 : next;
        });
      } else {
        if (s.subEraIdx + 1 < s.subEras.length) {
          s.onSubEraChange(s.subEraIdx + 1);
        } else if (s.mainEraIdx + 1 < s.eras.length) {
          s.onMainEraChange(s.mainEraIdx + 1);
        } else {
          setIsAutoPlaying(false);
        }
      }
    }, tickMs);

    return () => clearInterval(timer);
  }, [isAutoPlaying, playSpeed, timeMachineMode]);

  const handleSliderInput = (e) => {
    setIsAutoPlaying(false);
    let val = Number(e.target.value);
    if (val === 0) val = 1;
    onYearChange(val);
  };

  const handlePrevChapter = () => {
    setIsAutoPlaying(false);
    if (subEraIdx > 0) {
      onSubEraChange(subEraIdx - 1);
    } else if (mainEraIdx > 0) {
      const prevEra = eras[mainEraIdx - 1];
      onMainEraChange(mainEraIdx - 1);
      if (prevEra?.subEras?.length > 0) {
        setTimeout(() => onSubEraChange(prevEra.subEras.length - 1), 20);
      }
    }
  };

  const handleNextChapter = () => {
    setIsAutoPlaying(false);
    if (subEraIdx + 1 < subEras.length) {
      onSubEraChange(subEraIdx + 1);
    } else if (mainEraIdx + 1 < eras.length) {
      onMainEraChange(mainEraIdx + 1);
    }
  };

  return (
    <footer
      style={{
        background: "var(--bg)",
        borderTop: "1px solid var(--border)",
        padding: "7px 18px",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "10px",
        flexWrap: "wrap",
        zIndex: 2100,
      }}
    >
      {/* বাম পাশে: ভিডিও অটো-প্লে, স্পিড এবং আগের/পরের */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <button
          onClick={() => setIsAutoPlaying((prev) => !prev)}
          style={{
            padding: "5px 12px",
            borderRadius: "15px",
            border: "none",
            fontSize: "12px",
            fontWeight: "bold",
            background: isAutoPlaying ? "#f59e0b" : "var(--success)",
            color: "#0f172a",
            cursor: "pointer",
          }}
        >
          {isAutoPlaying ? "⏸ থামান" : "▶ ইতিহাস চালান"}
        </button>

        <button
          onClick={() => setPlaySpeed((s) => (s === 1 ? 2 : 1))}
          title="গতি পরিবর্তন করুন"
          style={{
            padding: "4px 8px",
            borderRadius: "12px",
            border: "1px solid var(--border)",
            fontSize: "11px",
            fontWeight: "bold",
            background: "var(--surface)",
            color: "var(--accent)",
            cursor: "pointer",
          }}
        >
          {playSpeed}x
        </button>

        {!timeMachineMode && (
          <>
            <button
              onClick={handlePrevChapter}
              disabled={mainEraIdx === 0 && subEraIdx === 0}
              style={{
                padding: "4px 9px",
                borderRadius: "6px",
                border: "1px solid var(--border)",
                fontSize: "11.5px",
                background: "var(--surface)",
                color: "var(--text-h)",
                cursor: "pointer",
                opacity: mainEraIdx === 0 && subEraIdx === 0 ? 0.45 : 1,
              }}
            >
              ◀ আগের
            </button>

            <button
              onClick={handleNextChapter}
              disabled={mainEraIdx >= eras.length - 1 && subEraIdx >= subEras.length - 1}
              style={{
                padding: "4px 9px",
                borderRadius: "6px",
                border: "1px solid var(--border)",
                fontSize: "11.5px",
                background: "var(--surface)",
                color: "var(--text-h)",
                cursor: "pointer",
                opacity: mainEraIdx >= eras.length - 1 && subEraIdx >= subEras.length - 1 ? 0.45 : 1,
              }}
            >
              পরের ▶
            </button>
          </>
        )}
      </div>

      {/* মাঝখানে: বর্তমান যুগ/সাল নির্দেশক + পপ-আপ যুগ মেনু (Hover বা Click করলে খুলবে) */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px", flex: 1, justifyContent: "center" }}>
        {!timeMachineMode ? (
          <div
            style={{ position: "relative" }}
            onMouseEnter={() => setOpenBottomMenu("eras")}
            onMouseLeave={() => setOpenBottomMenu(null)}
          >
            <button
              onClick={() => setOpenBottomMenu((prev) => (prev === "eras" ? null : "eras"))}
              style={{
                padding: "6px 14px",
                borderRadius: "8px",
                border: "1px solid var(--accent-border)",
                background: "var(--accent-bg)",
                color: "var(--accent)",
                fontWeight: "bold",
                fontSize: "12.5px",
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span>
                📚 {currentMainEra.mainTitle} ➔ {currentSubEra?.subTitle}
              </span>
              <span style={{ fontSize: "10px" }}>▲</span>
            </button>

            {/* ওপরে ভেসে ওঠা যুগ ও উপ-যুগ মেনু */}
            {openBottomMenu === "eras" && (
              <div
                style={{
                  position: "absolute",
                  bottom: "100%",
                  left: "50%",
                  transform: "translateX(-50%)",
                  paddingBottom: "8px",
                  zIndex: 3100,
                  width: "540px",
                  maxWidth: "92vw",
                }}
              >
                <div
                  style={{
                    background: "var(--bg-secondary)",
                    border: "1px solid var(--accent-border)",
                    borderRadius: "12px",
                    boxShadow: "0 -14px 40px rgba(0,0,0,0.85)",
                    padding: "12px",
                    display: "flex",
                    flexDirection: "column",
                    gap: "10px",
                  }}
                >
                  <div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: "bold", marginBottom: "6px" }}>
                      ৬টি প্রধান ঐতিহাসিক যুগ:
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {eras.map((mEra, index) => {
                        const isMainActive = mainEraIdx === index;
                        return (
                          <button
                            key={mEra.id}
                            onClick={() => {
                              setIsAutoPlaying(false);
                              onMainEraChange(index);
                            }}
                            style={{
                              padding: "6px 11px",
                              borderRadius: "7px",
                              border: isMainActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                              fontWeight: "bold",
                              fontSize: "12px",
                              background: isMainActive ? "var(--accent)" : "var(--bg)",
                              color: isMainActive ? "var(--bg)" : "var(--text-h)",
                              cursor: "pointer",
                            }}
                          >
                            {mEra.mainTitle}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "8px" }}>
                    <div style={{ fontSize: "11px", color: "var(--accent)", fontWeight: "bold", marginBottom: "6px" }}>
                      ↳ {currentMainEra.mainTitle}-এর উপ-যুগসমূহ:
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "6px" }}>
                      {subEras.map((sub, idx) => {
                        const isSubActive = subEraIdx === idx;
                        return (
                          <button
                            key={sub.id}
                            onClick={() => {
                              setIsAutoPlaying(false);
                              onSubEraChange(idx);
                              setOpenBottomMenu(null);
                            }}
                            style={{
                              padding: "5px 12px",
                              borderRadius: "14px",
                              border: isSubActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                              fontSize: "12px",
                              fontWeight: isSubActive ? "bold" : "normal",
                              background: isSubActive ? "var(--accent-bg)" : "var(--bg)",
                              color: isSubActive ? "var(--accent)" : "var(--text-h)",
                              cursor: "pointer",
                            }}
                          >
                            {sub.subTitle}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : (
          <div style={{ display: "flex", alignItems: "center", gap: "10px", flex: 1, maxWidth: "480px" }}>
            <span style={{ fontSize: "12.5px", fontWeight: "bold", color: "var(--accent)", whiteSpace: "nowrap" }}>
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

      {/* ডান পাশে: শতাব্দী মাইলফলক পপ-আপ মেনু + Time Machine সুইচ */}
      <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setOpenBottomMenu("milestones")}
          onMouseLeave={() => setOpenBottomMenu(null)}
        >
          <button
            onClick={() => setOpenBottomMenu((prev) => (prev === "milestones" ? null : "milestones"))}
            style={{
              padding: "5px 11px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text-h)",
              fontSize: "12px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            📅 শতাব্দী মাইলফলক ▲
          </button>

          {openBottomMenu === "milestones" && (
            <div
              style={{
                position: "absolute",
                bottom: "100%",
                right: 0,
                paddingBottom: "8px",
                zIndex: 3100,
                width: "420px",
                maxWidth: "90vw",
              }}
            >
              <div
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  boxShadow: "0 -14px 40px rgba(0,0,0,0.85)",
                  padding: "12px",
                }}
              >
                <div style={{ fontSize: "11px", color: "var(--accent)", fontWeight: "bold", marginBottom: "8px" }}>
                  সরাসরি নির্দিষ্ট শতাব্দী বা মাইলফলকে যান:
                </div>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "5px" }}>
                  {CENTURY_MILESTONES.map((item) => {
                    const isYearActive = timeMachineMode && Math.abs(selectedYear - item.year) <= 20;
                    return (
                      <button
                        key={item.year}
                        onClick={() => {
                          setIsAutoPlaying(false);
                          setTimeMachineMode(true);
                          onYearChange(item.year);
                          setOpenBottomMenu(null);
                        }}
                        style={{
                          padding: "5px 9px",
                          borderRadius: "6px",
                          border: isYearActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                          fontWeight: isYearActive ? "bold" : "normal",
                          fontSize: "11px",
                          background: isYearActive ? "var(--accent)" : "var(--bg)",
                          color: isYearActive ? "var(--bg)" : "var(--text-h)",
                          cursor: "pointer",
                        }}
                      >
                        {item.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        <button
          onClick={() => {
            setIsAutoPlaying(false);
            setTimeMachineMode((prev) => !prev);
          }}
          style={{
            padding: "5px 11px",
            borderRadius: "15px",
            border: "1px solid var(--accent)",
            fontSize: "11.5px",
            fontWeight: "bold",
            background: timeMachineMode ? "var(--accent)" : "var(--surface)",
            color: timeMachineMode ? "var(--bg)" : "var(--accent)",
            cursor: "pointer",
            whiteSpace: "nowrap",
          }}
        >
          {timeMachineMode ? "📚 যুগ মোড" : "🕰️ স্লাইডার"}
        </button>
      </div>
    </footer>
  );
}