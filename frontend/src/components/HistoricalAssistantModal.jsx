import { buildApiUrl } from "../config/apiConfig";
import { useState, useRef, useEffect } from "react";
import { generateGroundedHistoricalResponse } from "../utils/historicalRagEngine";

const STARTER_QUESTIONS = [
  "তাম্রলিপ্ত কী ছিল এবং কেন এটি বিখ্যাত ছিল?",
  "সাতগাঁও কেন গুরুত্বপূর্ণ ছিল এবং কীভাবে এর পতন ঘটল?",
  "মুঘল আমলে ঢাকা ও মসলিন বাণিজ্যের গুরুত্ব কী ছিল?",
  "বাংলায় পর্তুগিজ বণিকদের আগমন ও প্রভাব কেমন ছিল?",
  "সাতগাঁও ও হুগলি বন্দরের মধ্যে পার্থক্য কী?",
  "১৭৫৭ সালের পলাশীর যুদ্ধের পর বাংলায় কী পরিবর্তন আসে?",
  "নদীপ্রবাহ কীভাবে বাংলার অর্থনীতি ও বন্দরগুলোকে প্রভাবিত করেছিল?",
];

export default function HistoricalAssistantModal({
  onClose,
  onNavigateToCity,
  onNavigateToEvent,
  onOpenStoryModal,
  onSelectTradeRoute,
}) {
  const [messages, setMessages] = useState([
    {
      id: "welcome",
      role: "assistant",
      isWelcome: true,
      text: "স্বাগতম! আমি Bengal Through Time-এর ঐতিহাসিক গবেষণা সহকারী। বাংলার প্রাচীন জনপদ, বন্দরনগরী, বাণিজ্য রুট, নদী-ভূগোল বা ঐতিহাসিক ঘটনাবলি সম্পর্কে প্রশ্ন করুন—আমি আমাদের যাচাইকৃত ডেটাবেস ও প্রামাণিক সূত্র থেকে উত্তর দেব।",
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isThinking, setIsThinking] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isThinking]);

  const handleAskQuestion = async (questionText) => {
    const q = (questionText || inputQuery).trim();
    if (!q || isThinking) return;

    const userMsg = {
      id: `u-${Date.now()}`,
      role: "user",
      text: q,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setIsThinking(true);

    // প্রথমে ব্যাকএন্ড AI সার্ভিস চেক করা, না থাকলে লোকাল Grounded RAG ইঞ্জিন ব্যবহার
    setTimeout(async () => {
      let ragResult = generateGroundedHistoricalResponse(q);

      try {
        fetch(buildApiUrl("/api/ai-assistant"),  {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ question: q, context: ragResult }),
        });
        if (res.ok) {
          const backendData = await res.json();
          if (backendData?.enhancedSummary) {
            ragResult = { ...ragResult, shortAnswer: backendData.enhancedSummary };
          }
        }
      } catch (err) {
        // ব্যাকএন্ড AI অফলাইন থাকলে নির্বিঘ্নে Local Grounded RAG উত্তর দেখাবে
      }

      const botMsg = {
        id: `a-${Date.now()}`,
        role: "assistant",
        structured: ragResult,
      };

      setMessages((prev) => [...prev, botMsg]);
      setIsThinking(false);
    }, 350);
  };

  const handleClearChat = () => {
    setMessages([
      {
        id: "welcome-reset",
        role: "assistant",
        isWelcome: true,
        text: "কথোপকথন পরিষ্কার করা হয়েছে। বাংলার ইতিহাস সম্পর্কে নতুন কোনো প্রশ্ন জিজ্ঞাসা করুন!",
      },
    ]);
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
          maxWidth: "980px",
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
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span style={{ fontSize: "24px" }}>🤖</span>
            <div>
              <h2 style={{ margin: 0, fontSize: "17.5px", color: "var(--accent)" }}>
                AI ঐতিহাসিক গবেষণা সহকারী (Historical Intelligence)
              </h2>
              <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
                Grounded RAG Engine • যাচাইকৃত ঐতিহাসিক ডেটাবেস ও একাডেমিক সূত্রভিত্তিক বিশ্লেষণ
              </div>
            </div>
          </div>

          <div style={{ display: "flex", gap: "8px" }}>
            <button
              onClick={handleClearChat}
              style={{
                padding: "6px 11px",
                borderRadius: "8px",
                border: "1px solid var(--border)",
                background: "var(--bg-secondary)",
                color: "var(--text-muted)",
                fontSize: "12px",
                cursor: "pointer",
              }}
            >
              🗑️ চ্যাট মুছুন
            </button>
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
        </div>

        {/* চ্যাট মেসেজ এরিয়া */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: "14px",
          }}
        >
          {messages.map((msg) => {
            if (msg.role === "user") {
              return (
                <div
                  key={msg.id}
                  style={{
                    alignSelf: "flex-end",
                    maxWidth: "75%",
                    background: "var(--accent)",
                    color: "var(--bg)",
                    padding: "10px 15px",
                    borderRadius: "14px 14px 2px 14px",
                    fontSize: "14px",
                    fontWeight: "bold",
                    lineHeight: "1.5",
                  }}
                >
                  {msg.text}
                </div>
              );
            }

            if (msg.isWelcome) {
              return (
                <div
                  key={msg.id}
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
                  <div style={{ fontSize: "14px", color: "var(--text-h)", lineHeight: "1.6" }}>
                    {msg.text}
                  </div>
                  <div>
                    <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)", marginBottom: "8px" }}>
                      💡 প্রস্তাবিত ঐতিহাসিক প্রশ্নসমূহ (ক্লিক করে জিজ্ঞাসা করুন):
                    </div>
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "7px" }}>
                      {STARTER_QUESTIONS.map((sq, i) => (
                        <button
                          key={i}
                          onClick={() => handleAskQuestion(sq)}
                          style={{
                            padding: "6px 12px",
                            borderRadius: "16px",
                            border: "1px solid var(--accent-border)",
                            background: "var(--accent-bg)",
                            color: "var(--text-h)",
                            fontSize: "12px",
                            cursor: "pointer",
                            textAlign: "left",
                          }}
                        >
                          {sq}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            const data = msg.structured;
            return (
              <div
                key={msg.id}
                style={{
                  alignSelf: "flex-start",
                  width: "100%",
                  maxWidth: "860px",
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  padding: "16px 18px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "12px",
                }}
              >
                {/* প্রমাণিকতা ব্যাজ */}
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "6px" }}>
                  <span style={{ padding: "3px 10px", borderRadius: "12px", background: "rgba(16, 185, 129, 0.14)", border: "1px solid rgba(16, 185, 129, 0.4)", color: "var(--success)", fontSize: "11px", fontWeight: "bold" }}>
                    ✓ {data.evidenceStatus}
                  </span>
                </div>

                {/* সংক্ষিপ্ত উত্তর */}
                <div style={{ fontSize: "15px", fontWeight: "bold", color: "var(--text-h)", lineHeight: "1.6" }}>
                  {data.shortAnswer}
                </div>

                {/* ঐতিহাসিক প্রেক্ষাপট */}
                {data.background && (
                  <div style={{ fontSize: "13.5px", color: "var(--text)", lineHeight: "1.7", whiteSpace: "pre-line", background: "var(--surface)", padding: "12px 14px", borderRadius: "9px", border: "1px solid var(--border)" }}>
                    {data.background}
                  </div>
                )}

                {/* গুরুত্বপূর্ণ সাল */}
                {data.keyDates?.length > 0 && (
                  <div style={{ fontSize: "12.5px", color: "var(--accent)" }}>
                    <strong>📅 গুরুত্বপূর্ণ সময়কাল:</strong> {data.keyDates.join("  •  ")}
                  </div>
                )}

                {/* ইন্টারঅ্যাক্টিভ নেভিগেশন অ্যাকশন বাটন (Verified Entity Links) */}
                {(data.cities?.length > 0 || data.events?.length > 0 || data.routes?.length > 0 || data.stories?.length > 0) && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "7px", paddingTop: "4px" }}>
                    {data.cities.map((city) => (
                      <button
                        key={city.id}
                        onClick={() => {
                          if (onNavigateToCity) onNavigateToCity(city);
                          onClose();
                        }}
                        style={{
                          padding: "6px 11px",
                          borderRadius: "7px",
                          border: "none",
                          background: "var(--accent)",
                          color: "var(--bg)",
                          fontWeight: "bold",
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        🗺️ মানচিত্রে {city.name.split(" ")[0]} দেখুন
                      </button>
                    ))}

                    {data.events.map((evt) => (
                      <button
                        key={evt.id}
                        onClick={() => {
                          if (onNavigateToEvent) onNavigateToEvent(evt);
                          onClose();
                        }}
                        style={{
                          padding: "6px 11px",
                          borderRadius: "7px",
                          border: "1px solid var(--accent-border)",
                          background: "var(--accent-bg)",
                          color: "var(--accent)",
                          fontWeight: "bold",
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        📜 {evt.title} ({evt.date})
                      </button>
                    ))}

                    {data.routes.map((route) => (
                      <button
                        key={route.id}
                        onClick={() => {
                          if (onSelectTradeRoute) onSelectTradeRoute(route);
                          onClose();
                        }}
                        style={{
                          padding: "6px 11px",
                          borderRadius: "7px",
                          border: "1px solid rgba(56, 189, 248, 0.4)",
                          background: "rgba(56, 189, 248, 0.14)",
                          color: "#7dd3fc",
                          fontWeight: "bold",
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        ⛵ বাণিজ্য রুট: {route.name}
                      </button>
                    ))}

                    {data.stories.length > 0 && (
                      <button
                        onClick={() => {
                          onClose();
                          if (onOpenStoryModal) onOpenStoryModal();
                        }}
                        style={{
                          padding: "6px 11px",
                          borderRadius: "7px",
                          border: "1px solid var(--border)",
                          background: "var(--surface)",
                          color: "var(--text-h)",
                          fontWeight: "bold",
                          fontSize: "12px",
                          cursor: "pointer",
                        }}
                      >
                        📖 সম্পর্কিত ইতিহাস যাত্রা পড়ুন
                      </button>
                    )}
                  </div>
                )}

                {/* প্রামাণিক সূত্র ও সীমাবদ্ধতা নোট */}
                {data.sources?.length > 0 && (
                  <div style={{ borderTop: "1px solid var(--border)", paddingTop: "8px", fontSize: "11.5px", color: "var(--text-muted)" }}>
                    <strong style={{ color: "var(--accent)" }}>📚 প্রামাণিক সূত্র:</strong>{" "}
                    {data.sources.map((s) => `${s.title}${s.author ? ` (${s.author})` : ""}`).join(" • ")}
                  </div>
                )}

                {data.uncertaintyNote && (
                  <div style={{ fontSize: "11px", color: "var(--text-muted)", fontStyle: "italic" }}>
                    ℹ️ {data.uncertaintyNote}
                  </div>
                )}

                {/* পরবর্তী অনুসন্ধান সাজেশন */}
                {data.followUpSuggestions?.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginTop: "2px" }}>
                    {data.followUpSuggestions.map((sug, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAskQuestion(sug)}
                        style={{
                          padding: "4px 10px",
                          borderRadius: "14px",
                          border: "1px solid var(--border)",
                          background: "var(--bg-secondary)",
                          color: "var(--text-h)",
                          fontSize: "11.5px",
                          cursor: "pointer",
                        }}
                      >
                        ↳ {sug}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}

          {isThinking && (
            <div style={{ fontSize: "13px", color: "var(--accent)", fontWeight: "bold" }}>
              🔍 ঐতিহাসিক ডেটাবেস ও প্রামাণিক সূত্র অনুসন্ধান করা হচ্ছে...
            </div>
          )}

          <div ref={chatEndRef} />
        </div>

        {/* ইনপুট ফর্ম */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleAskQuestion(inputQuery);
          }}
          style={{
            padding: "12px 18px",
            background: "var(--bg)",
            borderTop: "1px solid var(--border)",
            display: "flex",
            gap: "10px",
          }}
        >
          <input
            type="text"
            placeholder="বাংলার ইতিহাস, বন্দর, বাণিজ্য বা যেকোনো যুগ সম্পর্কে প্রশ্ন লিখুন..."
            value={inputQuery}
            onChange={(e) => setInputQuery(e.target.value)}
            style={{
              flex: 1,
              padding: "10px 14px",
              borderRadius: "10px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "var(--text-h)",
              fontSize: "13.5px",
            }}
          />
          <button
            type="submit"
            disabled={!inputQuery.trim() || isThinking}
            style={{
              padding: "10px 18px",
              borderRadius: "10px",
              border: "none",
              background: "var(--accent)",
              color: "var(--bg)",
              fontWeight: "bold",
              fontSize: "13.5px",
              cursor: "pointer",
              opacity: !inputQuery.trim() || isThinking ? 0.5 : 1,
            }}
          >
            জিজ্ঞাসা করুন ➤
          </button>
        </form>
      </div>
    </div>
  );
}