import { useState, useMemo } from "react";
import {
  LEARNING_LEVELS,
  LEARNING_PATHS,
  EVIDENCE_LEVEL_META,
  HISTORICAL_CLAIMS_REGISTRY,
} from "../data/learningAndEvidenceData";
import { getSourcesByIds } from "../data/historicalSources";

const STORAGE_KEY = "btt_completed_learning_steps_v1";

export default function LearningAndVerificationModal({
  onClose,
  onJumpToLocation,
  onOpenQuiz,
  onOpenComparison,
}) {
  const [activeTab, setActiveTab] = useState("learning"); // "learning" | "evidence"
  const [selectedLevel, setSelectedLevel] = useState("all");
  const [evidenceFilter, setEvidenceFilter] = useState("all");

  const [completedSteps, setCompletedSteps] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const toggleStepComplete = (stepId) => {
    setCompletedSteps((prev) => {
      const updated = prev.includes(stepId)
        ? prev.filter((id) => id !== stepId)
        : [...prev, stepId];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // স্টোরেজ অনুপলব্ধ হলে সেশন স্টেট বজায় থাকবে
      }
      return updated;
    });
  };

  const resetProgress = () => {
    setCompletedSteps([]);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const filteredPaths = useMemo(() => {
    if (selectedLevel === "all") return LEARNING_PATHS;
    return LEARNING_PATHS.filter((p) => p.level === selectedLevel);
  }, [selectedLevel]);

  const totalStepsCount = useMemo(
    () => LEARNING_PATHS.reduce((acc, p) => acc + p.steps.length, 0),
    []
  );

  const filteredClaims = useMemo(() => {
    if (evidenceFilter === "all") return HISTORICAL_CLAIMS_REGISTRY;
    return HISTORICAL_CLAIMS_REGISTRY.filter(
      (c) => c.evidenceLevel === evidenceFilter
    );
  }, [evidenceFilter]);

  const handleStepAction = (step) => {
    if (!completedSteps.includes(step.stepId)) {
      toggleStepComplete(step.stepId);
    }
    if (step.actionType === "MAP_YEAR" && onJumpToLocation) {
      onJumpToLocation({
        year: step.year,
        coords: step.coords,
        name: step.locationName,
        period: `${step.year < 0 ? `${Math.abs(step.year)} BCE` : `${step.year} CE`}`,
        ruler: "শিক্ষা পথের নির্ধারিত স্থান",
        story: step.description,
      });
      onClose();
    } else if (step.actionType === "OPEN_QUIZ" && onOpenQuiz) {
      onClose();
      onOpenQuiz();
    } else if (step.actionType === "OPEN_COMPARISON" && onOpenComparison) {
      onClose();
      onOpenComparison();
    } else if (step.actionType === "SWITCH_EVIDENCE") {
      setActiveTab("evidence");
    }
  };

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
          maxWidth: "1160px",
          height: "89vh",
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
              🎓 ইতিহাস শিক্ষা পথ ও প্রমাণ যাচাইকরণ কেন্দ্র
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              ধাপে ধাপে বাংলার ইতিহাস শিখুন এবং ঐতিহাসিক দাবিগুলোর প্রামাণিক সূত্র ও অনিশ্চয়তা যাচাই করুন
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

        {/* প্রধান মোড ট্যাব */}
        <div
          style={{
            padding: "10px 20px",
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "10px",
          }}
        >
          <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
            <button
              onClick={() => setActiveTab("learning")}
              style={{
                padding: "7px 14px",
                borderRadius: "8px",
                border: activeTab === "learning" ? "1px solid var(--accent)" : "1px solid var(--border)",
                background: activeTab === "learning" ? "var(--accent)" : "var(--bg)",
                color: activeTab === "learning" ? "var(--bg)" : "var(--text-h)",
                fontWeight: "bold",
                fontSize: "12.5px",
                cursor: "pointer",
              }}
            >
              🎓 ব্যক্তিকেন্দ্রিক শিক্ষা পথ ({completedSteps.length}/{totalStepsCount} সম্পন্ন)
            </button>

            <button
              onClick={() => setActiveTab("evidence")}
              style={{
                padding: "7px 14px",
                borderRadius: "8px",
                border: activeTab === "evidence" ? "1px solid #38bdf8" : "1px solid var(--border)",
                background: activeTab === "evidence" ? "rgba(56, 189, 248, 0.2)" : "var(--bg)",
                color: activeTab === "evidence" ? "#7dd3fc" : "var(--text-h)",
                fontWeight: "bold",
                fontSize: "12.5px",
                cursor: "pointer",
              }}
            >
              🛡️ ঐতিহাসিক প্রমাণ ও দাবি যাচাইকরণ ({HISTORICAL_CLAIMS_REGISTRY.length}টি)
            </button>
          </div>

          {activeTab === "learning" && completedSteps.length > 0 && (
            <button
              onClick={resetProgress}
              style={{
                padding: "5px 10px",
                borderRadius: "7px",
                border: "1px solid var(--border)",
                background: "var(--bg)",
                color: "var(--text-muted)",
                fontSize: "11.5px",
                cursor: "pointer",
              }}
            >
              ↺ অগ্রগতি রিসেট করুন
            </button>
          )}
        </div>

        {/* বডি কন্টেন্ট */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 22px", display: "flex", flexDirection: "column", gap: "16px" }}>
          {activeTab === "learning" ? (
            <>
              {/* লেভেল ফিল্টার */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", alignItems: "center" }}>
                <button
                  onClick={() => setSelectedLevel("all")}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "14px",
                    border: selectedLevel === "all" ? "1px solid var(--accent)" : "1px solid var(--border)",
                    background: selectedLevel === "all" ? "var(--accent-bg)" : "var(--bg)",
                    color: selectedLevel === "all" ? "var(--accent)" : "var(--text-h)",
                    fontSize: "12px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  সব স্তর
                </button>
                {LEARNING_LEVELS.map((lvl) => (
                  <button
                    key={lvl.id}
                    onClick={() => setSelectedLevel(lvl.id)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: "14px",
                      border: selectedLevel === lvl.id ? "1px solid var(--accent)" : "1px solid var(--border)",
                      background: selectedLevel === lvl.id ? "var(--accent-bg)" : "var(--bg)",
                      color: selectedLevel === lvl.id ? "var(--accent)" : "var(--text-h)",
                      fontSize: "12px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    {lvl.label}
                  </button>
                ))}
              </div>

              {/* লার্নিং পাথ কার্ডসমূহ */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(460px, 1fr))", gap: "16px" }}>
                {filteredPaths.map((path) => {
                  const doneInPath = path.steps.filter((s) =>
                    completedSteps.includes(s.stepId)
                  ).length;
                  const pct = Math.round((doneInPath / path.steps.length) * 100);
                  const levelMeta = LEARNING_LEVELS.find((l) => l.id === path.level);

                  return (
                    <div
                      key={path.id}
                      style={{
                        background: "var(--bg)",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        padding: "16px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "12px",
                      }}
                    >
                      <div>
                        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "8px", marginBottom: "4px" }}>
                          <span style={{ fontSize: "11px", color: "var(--accent)", fontWeight: "bold" }}>
                            {levelMeta?.label} • ⏱️ {path.estimatedTime}
                          </span>
                          <span style={{ fontSize: "11.5px", color: "var(--success)", fontWeight: "bold" }}>
                            {doneInPath}/{path.steps.length} ধাপ ({pct}%)
                          </span>
                        </div>

                        <h3 style={{ margin: "0 0 5px 0", fontSize: "16px", color: "var(--text-h)" }}>
                          {path.title}
                        </h3>
                        <p style={{ margin: 0, fontSize: "12.5px", color: "var(--text-muted)", lineHeight: "1.5" }}>
                          {path.summary}
                        </p>

                        {/* প্রগ্রেস বার */}
                        <div style={{ height: "6px", borderRadius: "4px", background: "var(--surface)", marginTop: "8px", overflow: "hidden" }}>
                          <div style={{ width: `${pct}%`, height: "100%", background: "var(--success)", transition: "width 0.25s ease" }} />
                        </div>
                      </div>

                      {/* ধাপসমূহ */}
                      <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                        {path.steps.map((step, idx) => {
                          const isDone = completedSteps.includes(step.stepId);
                          return (
                            <div
                              key={step.stepId}
                              style={{
                                padding: "10px 12px",
                                borderRadius: "9px",
                                background: "var(--bg-secondary)",
                                border: isDone ? "1px solid rgba(16, 185, 129, 0.45)" : "1px solid var(--border)",
                                display: "flex",
                                justifyContent: "space-between",
                                alignItems: "center",
                                gap: "10px",
                              }}
                            >
                              <div style={{ display: "flex", alignItems: "flex-start", gap: "9px" }}>
                                <input
                                  type="checkbox"
                                  checked={isDone}
                                  onChange={() => toggleStepComplete(step.stepId)}
                                  style={{ marginTop: "4px", accentColor: "var(--success)", cursor: "pointer" }}
                                />
                                <div>
                                  <div style={{ fontSize: "13px", fontWeight: "bold", color: isDone ? "#6ee7b7" : "var(--text-h)" }}>
                                    ধাপ {idx + 1}: {step.title}
                                  </div>
                                  <div style={{ fontSize: "11.5px", color: "var(--text)", lineHeight: "1.45" }}>
                                    {step.description}
                                  </div>
                                </div>
                              </div>

                              <button
                                onClick={() => handleStepAction(step)}
                                style={{
                                  padding: "6px 10px",
                                  borderRadius: "7px",
                                  border: "none",
                                  background: "var(--accent)",
                                  color: "var(--bg)",
                                  fontWeight: "bold",
                                  fontSize: "11.5px",
                                  cursor: "pointer",
                                  whiteSpace: "nowrap",
                                }}
                              >
                                {step.actionType === "OPEN_QUIZ"
                                  ? "🎯 কুইজ"
                                  : step.actionType === "OPEN_COMPARISON"
                                  ? "⚖️ তুলনা"
                                  : step.actionType === "SWITCH_EVIDENCE"
                                  ? "🛡️ প্রমাণ"
                                  : "🗺️ মানচিত্র"}
                              </button>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <>
              {/* Stage 9: Historical Evidence & Claim Verification */}
              <div style={{ display: "flex", gap: "7px", flexWrap: "wrap", alignItems: "center" }}>
                <button
                  onClick={() => setEvidenceFilter("all")}
                  style={{
                    padding: "5px 12px",
                    borderRadius: "14px",
                    border: evidenceFilter === "all" ? "1px solid var(--accent)" : "1px solid var(--border)",
                    background: evidenceFilter === "all" ? "var(--accent-bg)" : "var(--bg)",
                    color: evidenceFilter === "all" ? "var(--accent)" : "var(--text-h)",
                    fontSize: "12px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  সব দাবি ({HISTORICAL_CLAIMS_REGISTRY.length})
                </button>
                {Object.entries(EVIDENCE_LEVEL_META).map(([key, meta]) => (
                  <button
                    key={key}
                    onClick={() => setEvidenceFilter(key)}
                    style={{
                      padding: "5px 12px",
                      borderRadius: "14px",
                      border: evidenceFilter === key ? `1px solid ${meta.color}` : "1px solid var(--border)",
                      background: evidenceFilter === key ? meta.bg : "var(--bg)",
                      color: evidenceFilter === key ? meta.color : "var(--text-h)",
                      fontSize: "12px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    {meta.label}
                  </button>
                ))}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
                {filteredClaims.map((claim) => {
                  const evMeta = EVIDENCE_LEVEL_META[claim.evidenceLevel] || EVIDENCE_LEVEL_META["Strong Evidence"];
                  const sources = getSourcesByIds(claim.supportingSources);

                  return (
                    <div
                      key={claim.claimId}
                      style={{
                        background: "var(--bg)",
                        border: "1px solid var(--border)",
                        borderRadius: "12px",
                        padding: "16px 18px",
                        display: "flex",
                        flexDirection: "column",
                        gap: "9px",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px" }}>
                        <span style={{ fontSize: "11.5px", fontWeight: "bold", color: "var(--accent)" }}>
                          🆔 {claim.claimId} • সংশ্লিষ্ট বিষয়: {claim.relatedEntity}
                        </span>
                        <span
                          style={{
                            padding: "3px 10px",
                            borderRadius: "12px",
                            background: evMeta.bg,
                            border: `1px solid ${evMeta.color}`,
                            color: evMeta.color,
                            fontSize: "11px",
                            fontWeight: "bold",
                          }}
                        >
                          {evMeta.label}
                        </span>
                      </div>

                      <div style={{ fontSize: "14.5px", fontWeight: "bold", color: "var(--text-h)", lineHeight: "1.6" }}>
                        “{claim.claimText}”
                      </div>

                      <div style={{ fontSize: "12.5px", color: "var(--text)", background: "var(--surface)", padding: "10px 12px", borderRadius: "8px", border: "1px solid var(--border)" }}>
                        <div>
                          <strong style={{ color: "#6ee7b7" }}>🔬 গবেষণামূলক পর্যবেক্ষণ:</strong> {claim.researchNotes}
                        </div>
                        {claim.conflictingSources && (
                          <div style={{ marginTop: "6px" }}>
                            <strong style={{ color: "#fbbf24" }}>⚖️ বিকল্প বা বিরোধী ব্যাখ্যা:</strong> {claim.conflictingSources}
                          </div>
                        )}
                      </div>

                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "8px", fontSize: "11.5px", color: "var(--text-muted)" }}>
                        <div>
                          <strong style={{ color: "var(--accent)" }}>📚 সমর্থক একাডেমিক সূত্র:</strong>{" "}
                          {sources.map((s) => `${s.title}${s.author ? ` (${s.author})` : ""}`).join(" • ")}
                        </div>
                        <span>সর্বশেষ পর্যালোচনা: {claim.lastReviewed}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}