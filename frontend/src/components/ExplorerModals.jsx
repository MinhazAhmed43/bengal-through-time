import { useState } from "react";
import { dynastiesData, historyQuizQuestions } from "../data/dynastyAndQuizData";

export function DynastyModal({ onClose, onJumpToCapital }) {
  const [selectedDynasty, setSelectedDynasty] = useState(dynastiesData[0]);

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.78)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3500, padding: "16px" }}>
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", width: "760px", maxWidth: "95vw", maxHeight: "88vh", display: "flex", flexDirection: "column", overflow: "hidden", boxShadow: "var(--shadow)" }}>
        {/* হেডার */}
        <div style={{ padding: "14px 20px", background: "var(--bg-secondary)", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <h3 style={{ margin: 0, color: "var(--accent)", fontSize: "18px" }}>👑 বাংলার প্রধান রাজবংশ ও শাসক পরিচিতি (Dynasty Explorer)</h3>
          <button onClick={onClose} style={{ padding: "4px 10px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-h)" }}>✕ বন্ধ করুন</button>
        </div>

        {/* বডি */}
        <div style={{ display: "flex", flex: 1, overflow: "hidden", flexWrap: "wrap" }}>
          {/* বাম পাশে রাজবংশের তালিকা */}
          <div style={{ width: "260px", background: "var(--bg)", borderRight: "1px solid var(--border)", overflowY: "auto", padding: "12px", display: "flex", flexDirection: "column", gap: "8px" }}>
            {dynastiesData.map((d) => {
              const active = selectedDynasty.id === d.id;
              return (
                <button
                  key={d.id}
                  onClick={() => setSelectedDynasty(d)}
                  style={{
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: active ? `1px solid ${d.color}` : "1px solid var(--border)",
                    background: active ? "var(--surface)" : "transparent",
                    borderLeft: `4px solid ${d.color}`
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "13px", color: "var(--text-h)" }}>{d.name.split("(")[0]}</div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "2px" }}>{d.period}</div>
                </button>
              );
            })}
          </div>

          {/* ডান পাশে বিস্তারিত */}
          <div style={{ flex: 1, padding: "20px", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
            <span style={{ fontSize: "12px", fontWeight: "bold", color: selectedDynasty.color }}>⏳ শাসনকাল: {selectedDynasty.period}</span>
            <h2 style={{ margin: 0, fontSize: "21px", color: "var(--text-h)" }}>{selectedDynasty.name}</h2>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "10px", background: "var(--bg-secondary)", padding: "12px", borderRadius: "8px", border: "1px solid var(--border)" }}>
              <div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>🛡️ প্রতিষ্ঠাতা</div>
                <div style={{ fontSize: "13px", fontWeight: "bold", color: "var(--text-h)" }}>{selectedDynasty.founder}</div>
              </div>
              <div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>🏛️ প্রধান রাজধানী</div>
                <div style={{ fontSize: "13px", fontWeight: "bold", color: "var(--accent)" }}>{selectedDynasty.capital}</div>
              </div>
            </div>

            <div>
              <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--text-h)", marginBottom: "6px" }}>👑 উল্লেখযোগ্য শাসকবর্গ:</div>
              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                {selectedDynasty.notableRulers.map((r, i) => (
                  <span key={i} style={{ fontSize: "12px", padding: "4px 10px", borderRadius: "14px", background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}>
                    {r}
                  </span>
                ))}
              </div>
            </div>

            <p style={{ margin: 0, fontSize: "13.5px", color: "var(--text)", lineHeight: "1.6" }}>{selectedDynasty.summary}</p>

            <div style={{ background: "rgba(69, 185, 135, 0.1)", borderLeft: "3px solid var(--success)", padding: "10px 12px", borderRadius: "6px", fontSize: "13px", color: "var(--text-h)" }}>
              <strong>🏆 প্রধান কীর্তি:</strong> {selectedDynasty.achievement}
            </div>

            <button
              onClick={() => {
                onJumpToCapital(selectedDynasty.focusCoords);
                onClose();
              }}
              style={{ marginTop: "6px", padding: "10px 16px", borderRadius: "8px", border: "none", background: "var(--accent)", color: "var(--bg)", fontWeight: "bold", fontSize: "13px", alignSelf: "flex-start" }}
            >
              🗺️ ম্যাপে এই রাজবংশের রাজধানী দেখুন
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuizModal({ onClose }) {
  const [qIdx, setQIdx] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const currentQ = historyQuizQuestions[qIdx];

  const handleSelectOption = (idx) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    if (idx === currentQ.correctIndex) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (qIdx + 1 < historyQuizQuestions.length) {
      setQIdx((i) => i + 1);
      setSelectedOpt(null);
    } else {
      setFinished(true);
    }
  };

  const restartQuiz = () => {
    setQIdx(0);
    setSelectedOpt(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.78)", display: "flex", alignItems: "center", justifyContent: "center", zIndex: 3500, padding: "16px" }}>
      <div style={{ background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "14px", width: "520px", maxWidth: "95vw", padding: "22px", boxShadow: "var(--shadow)", display: "flex", flexDirection: "column", gap: "14px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid var(--border-light)", paddingBottom: "10px" }}>
          <h3 style={{ margin: 0, color: "#c4b5fd", fontSize: "18px" }}>🎯 বাংলার ইতিহাস কুইজ চ্যালেঞ্জ</h3>
          <button onClick={onClose} style={{ padding: "4px 10px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text)" }}>✕ বন্ধ</button>
        </div>

        {!finished ? (
          <>
            <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", color: "var(--text-muted)" }}>
              <span>প্রশ্ন {qIdx + 1} / {historyQuizQuestions.length}</span>
              <span style={{ color: "var(--accent)", fontWeight: "bold" }}>স্কোর: {score}</span>
            </div>

            <div style={{ fontSize: "16px", fontWeight: "bold", color: "var(--text-h)", lineHeight: "1.5" }}>
              {currentQ.question}
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {currentQ.options.map((opt, idx) => {
                let bg = "var(--bg-secondary)";
                let border = "1px solid var(--border)";
                if (selectedOpt !== null) {
                  if (idx === currentQ.correctIndex) {
                    bg = "rgba(69, 185, 135, 0.22)";
                    border = "1px solid var(--success)";
                  } else if (idx === selectedOpt) {
                    bg = "rgba(229, 115, 115, 0.22)";
                    border = "1px solid var(--danger)";
                  }
                }
                return (
                  <button
                    key={idx}
                    onClick={() => handleSelectOption(idx)}
                    style={{ textAlign: "left", padding: "10px 14px", borderRadius: "8px", border, background: bg, color: "var(--text-h)", fontSize: "13.5px" }}
                  >
                    {idx + 1}. {opt}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div style={{ background: "var(--bg)", padding: "10px 12px", borderRadius: "8px", borderLeft: "3px solid var(--accent)", fontSize: "12.5px", color: "var(--text)" }}>
                💡 <strong>ব্যাখ্যা:</strong> {currentQ.explanation}
              </div>
            )}

            <div style={{ display: "flex", justifyContent: "flex-end" }}>
              <button
                disabled={selectedOpt === null}
                onClick={handleNext}
                style={{
                  padding: "9px 18px",
                  borderRadius: "8px",
                  border: "none",
                  background: selectedOpt === null ? "var(--border)" : "var(--accent)",
                  color: "var(--bg)",
                  fontWeight: "bold",
                  fontSize: "13px",
                  opacity: selectedOpt === null ? 0.6 : 1
                }}
              >
                {qIdx + 1 === historyQuizQuestions.length ? "ফলাফল দেখুন →" : "পরবর্তী প্রশ্ন →"}
              </button>
            </div>
          </>
        ) : (
          <div style={{ textAlign: "center", padding: "16px 0", display: "flex", flexDirection: "column", gap: "12px", alignItems: "center" }}>
            <div style={{ fontSize: "42px" }}>{score >= 4 ? "🏆" : "📚"}</div>
            <h2 style={{ margin: 0, color: "var(--accent)" }}>কুইজ সম্পন্ন হয়েছে!</h2>
            <p style={{ margin: 0, fontSize: "15px", color: "var(--text-h)" }}>
              আপনার মোট স্কোর: <strong>{score} / {historyQuizQuestions.length}</strong>
            </p>
            <button
              onClick={restartQuiz}
              style={{ padding: "9px 20px", borderRadius: "8px", border: "none", background: "var(--accent)", color: "var(--bg)", fontWeight: "bold", fontSize: "13.5px" }}
            >
              🔄 আবার খেলুন
            </button>
          </div>
        )}
      </div>
    </div>
  );
}