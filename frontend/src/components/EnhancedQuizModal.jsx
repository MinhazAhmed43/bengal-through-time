import { useState, useMemo } from "react";
import {
  ENHANCED_QUIZ_QUESTIONS,
  QUIZ_DIFFICULTIES,
} from "../data/enhancedQuizData";
import { getSourcesByIds } from "../data/historicalSources";

export default function EnhancedQuizModal({ onClose }) {
  const [difficulty, setDifficulty] = useState("all");
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [answersRecord, setAnswersRecord] = useState([]);
  const [isFinished, setIsFinished] = useState(false);

  const questions = useMemo(() => {
    if (difficulty === "all") return ENHANCED_QUIZ_QUESTIONS;
    return ENHANCED_QUIZ_QUESTIONS.filter((q) => q.difficulty === difficulty);
  }, [difficulty]);

  const currentQuestion = questions[currentIdx] || questions[0];

  const handleRestart = (newDiff = difficulty) => {
    setDifficulty(newDiff);
    setCurrentIdx(0);
    setSelectedOption(null);
    setAnswersRecord([]);
    setIsFinished(false);
  };

  const handleSelectAnswer = (optionIdx) => {
    if (selectedOption !== null) return;
    setSelectedOption(optionIdx);
    const isCorrect = optionIdx === currentQuestion.correctAnswer;
    setAnswersRecord((prev) => [
      ...prev,
      {
        question: currentQuestion,
        chosen: optionIdx,
        isCorrect,
      },
    ]);
  };

  const handleNext = () => {
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedOption(null);
    } else {
      setIsFinished(true);
    }
  };

  const score = answersRecord.filter((a) => a.isCorrect).length;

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
          maxWidth: "780px",
          maxHeight: "88vh",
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
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "18px", color: "var(--accent)" }}>
              🎯 বাংলার ইতিহাস কুইজ ও জ্ঞান যাচাই (Historical Quiz)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              প্রামাণিক ঐতিহাসিক তথ্যের ওপর ভিত্তি করে নিজের জ্ঞান পরীক্ষা করুন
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

        {/* লেভেল ফিল্টার */}
        <div
          style={{
            padding: "10px 20px",
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: "12px", fontWeight: "bold", color: "var(--text-muted)" }}>
            কঠিনতার স্তর:
          </span>
          {QUIZ_DIFFICULTIES.map((d) => {
            const active = difficulty === d.id;
            return (
              <button
                key={d.id}
                onClick={() => handleRestart(d.id)}
                style={{
                  padding: "4px 12px",
                  borderRadius: "15px",
                  border: active
                    ? "1px solid var(--accent)"
                    : "1px solid var(--border)",
                  background: active ? "var(--accent)" : "var(--bg)",
                  color: active ? "var(--bg)" : "var(--text-h)",
                  fontSize: "12px",
                  fontWeight: active ? "bold" : "normal",
                  cursor: "pointer",
                }}
              >
                {d.label}
              </button>
            );
          })}
        </div>

        {/* কুইজ বডি */}
        <div style={{ flex: 1, overflowY: "auto", padding: "22px 24px" }}>
          {!isFinished && currentQuestion ? (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {/* অগ্রগতি */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "12.5px" }}>
                <span style={{ color: "var(--accent)", fontWeight: "bold" }}>
                  প্রশ্ন {currentIdx + 1} / {questions.length} • {currentQuestion.category}
                </span>
                <span style={{ color: "var(--success)", fontWeight: "bold" }}>
                  বর্তমান স্কোর: {score}
                </span>
              </div>

              {/* প্রশ্ন */}
              <h3 style={{ margin: 0, fontSize: "18px", color: "var(--text-h)", lineHeight: "1.45" }}>
                {currentQuestion.question}
              </h3>

              {/* অপশনসমূহ */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {currentQuestion.options.map((opt, idx) => {
                  const isAnswered = selectedOption !== null;
                  const isCorrect = idx === currentQuestion.correctAnswer;
                  const isChosen = idx === selectedOption;

                  let bg = "var(--bg)";
                  let border = "1px solid var(--border)";
                  let color = "var(--text-h)";

                  if (isAnswered) {
                    if (isCorrect) {
                      bg = "rgba(16, 185, 129, 0.16)";
                      border = "1.5px solid var(--success)";
                      color = "#6ee7b7";
                    } else if (isChosen) {
                      bg = "rgba(239, 68, 68, 0.16)";
                      border = "1.5px solid #ef4444";
                      color = "#fca5a5";
                    }
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectAnswer(idx)}
                      disabled={isAnswered}
                      style={{
                        textAlign: "left",
                        padding: "12px 15px",
                        borderRadius: "10px",
                        border,
                        background: bg,
                        color,
                        fontSize: "14px",
                        fontWeight: isAnswered && (isCorrect || isChosen) ? "bold" : "normal",
                        cursor: isAnswered ? "default" : "pointer",
                      }}
                    >
                      {String.fromCharCode(2453 + idx)}. {opt}
                      {isAnswered && isCorrect && "  ✅ (সঠিক উত্তর)"}
                      {isAnswered && isChosen && !isCorrect && "  ❌ (আপনার উত্তর)"}
                    </button>
                  );
                })}
              </div>

              {/* ব্যাখ্যা ও সূত্র (উত্তর দেওয়ার পর দেখাবে) */}
              {selectedOption !== null && (
                <div style={{ padding: "14px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--accent-border)" }}>
                  <div style={{ fontSize: "12.5px", fontWeight: "bold", color: "var(--accent)", marginBottom: "5px" }}>
                    📖 ঐতিহাসিক ব্যাখ্যা:
                  </div>
                  <div style={{ fontSize: "13.5px", color: "var(--text-h)", lineHeight: "1.6" }}>
                    {currentQuestion.explanation}
                  </div>
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "6px" }}>
                    📚 সূত্র: {getSourcesByIds(currentQuestion.sourceIds).map((s) => s.title).join(" • ")}
                  </div>
                </div>
              )}

              {/* পরবর্তী প্রশ্ন বাটন */}
              {selectedOption !== null && (
                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    onClick={handleNext}
                    style={{
                      padding: "9px 18px",
                      borderRadius: "8px",
                      border: "none",
                      background: "var(--accent)",
                      color: "var(--bg)",
                      fontWeight: "bold",
                      fontSize: "13.5px",
                      cursor: "pointer",
                    }}
                  >
                    {currentIdx + 1 < questions.length ? "পরবর্তী প্রশ্ন ▶" : "ফলাফল দেখুন 🏆"}
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* ফাইনাল স্কোর ও রিভিউ */
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              <div style={{ textAlign: "center", padding: "18px", borderRadius: "12px", background: "var(--bg)", border: "1px solid var(--accent-border)" }}>
                <div style={{ fontSize: "34px", marginBottom: "6px" }}>🏆</div>
                <h3 style={{ margin: "0 0 6px 0", fontSize: "21px", color: "var(--accent)" }}>
                  আপনার ফলাফল: {score} / {questions.length}
                </h3>
                <p style={{ margin: "0 0 12px 0", fontSize: "13.5px", color: "var(--text-muted)" }}>
                  {score === questions.length
                    ? "অসাধারণ! বাংলার ইতিহাসে আপনার দখল দারুণ।"
                    : "নিচে প্রতিটি প্রশ্নের সঠিক উত্তর ও ঐতিহাসিক ব্যাখ্যা দেখে নিন।"}
                </p>
                <button
                  onClick={() => handleRestart(difficulty)}
                  style={{
                    padding: "8px 18px",
                    borderRadius: "8px",
                    border: "none",
                    background: "var(--accent)",
                    color: "var(--bg)",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  🔄 আবার কুইজ দিন
                </button>
              </div>

              {/* উত্তর রিভিউ তালিকা */}
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                <div style={{ fontSize: "13px", fontWeight: "bold", color: "var(--text-h)" }}>
                  📋 প্রশ্নোত্তর রিভিউ:
                </div>
                {answersRecord.map((rec, i) => (
                  <div
                    key={i}
                    style={{
                      padding: "12px",
                      borderRadius: "9px",
                      background: "var(--bg)",
                      border: rec.isCorrect
                        ? "1px solid rgba(16, 185, 129, 0.4)"
                        : "1px solid rgba(239, 68, 68, 0.4)",
                    }}
                  >
                    <div style={{ fontSize: "13.5px", fontWeight: "bold", color: "var(--text-h)", marginBottom: "4px" }}>
                      {i + 1}. {rec.question.question} {rec.isCorrect ? "✅" : "❌"}
                    </div>
                    <div style={{ fontSize: "12px", color: "#6ee7b7" }}>
                      সঠিক উত্তর: {rec.question.options[rec.question.correctAnswer]}
                    </div>
                    <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "4px" }}>
                      {rec.question.explanation}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}