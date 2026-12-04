// Phase 6 — Stage 2: Structured Platform Overview & Quick Launch Hub
// ব্যবহারকারী প্রথমবার ওয়েবসাইটে এলে বা লোগোতে ক্লিক করলে ১০টি মূল সেকশন এক নজরে দেখতে পারবেন

export default function PlatformOverviewModal({
  onClose,
  onOpenStories,
  onOpenEvents,
  onOpenCities,
  onOpenTradeSim,
  onOpenGallery,
  onOpenQuiz,
  onOpenAiAssistant,
  onOpenKnowledgeGraph,
  onOpenPeriodComparison,
  onOpenLearningHub,
}) {
  const sections = [
    {
      icon: "🗺️",
      title: "ইন্টারেক্টিভ ঐতিহাসিক মানচিত্র",
      desc: "খ্রিস্টপূর্ব ৪৫০ অব্দ থেকে বর্তমান বাংলাদেশ পর্যন্ত ঐতিহাসিক নগর, প্রাচীন জনপদ ও নদীপথের বিবর্তন।",
      actionLabel: "মানচিত্র দেখুন",
      onClick: onClose,
      accent: "#f59e0b",
    },
    {
      icon: "⛵",
      title: "ঐতিহাসিক বাণিজ্য রুট ও বন্দর",
      desc: "তাম্রলিপ্ত, সাতগাঁও, সোনারগাঁও, চট্টগ্রাম, হুগলি ও কলকাতার সামুদ্রিক ও নদীপথ বাণিজ্য নেটওয়ার্ক।",
      actionLabel: "বাণিজ্য সিমুলেটর",
      onClick: () => { onClose(); onOpenTradeSim(); },
      accent: "#38bdf8",
    },
    {
      icon: "📖",
      title: "ইতিহাস যাত্রা (Historical Stories)",
      desc: "অধ্যায়ভিত্তিক বর্ণনা ও মানচিত্র সিঙ্ক্রোনাইজেশনের মাধ্যমে বাংলার ইতিহাসের ধারাবাহিক গল্প।",
      actionLabel: "গল্প শুরু করুন",
      onClick: () => { onClose(); onOpenStories(); },
      accent: "#a78bfa",
    },
    {
      icon: "🏛️",
      title: "ঐতিহাসিক নগর ও বন্দর প্রোফাইল",
      desc: "বাংলার ১৩টি প্রধান ঐতিহাসিক শহরের উত্থান, স্থাপত্য, শাসক ও অর্থনৈতিক গুরুত্ব।",
      actionLabel: "নগর তালিকা",
      onClick: () => { onClose(); onOpenCities(); },
      accent: "#fbbf24",
    },
    {
      icon: "📜",
      title: "ঐতিহাসিক ঘটনাবলি (Events Explorer)",
      desc: "পলাশীর যুদ্ধ থেকে ভাষা আন্দোলন ও মুক্তিযুদ্ধ—গুরুত্বপূর্ণ সন্ধিক্ষণগুলোর প্রামাণিক বিবরণ।",
      actionLabel: "ঘটনাবলি দেখুন",
      onClick: () => { onClose(); onOpenEvents(); },
      accent: "#fb7185",
    },
    {
      icon: "🤖",
      title: "AI ঐতিহাসিক গবেষণা সহকারী",
      desc: "একাডেমিক সূত্র-সমর্থিত প্রশ্নোত্তর, প্রমাণ শ্রেণিবিভাগ এবং সরাসরি মানচিত্র নেভিগেশন।",
      actionLabel: "AI সহকারী খুলুন",
      onClick: () => { onClose(); onOpenAiAssistant(); },
      accent: "#10b981",
    },
    {
      icon: "🕸️",
      title: "ঐতিহাসিক সম্পর্ক নেটওয়ার্ক (Graph)",
      desc: "নগর, নদী, রাজবংশ, বণিক শক্তি ও বাণিজ্যিক পণ্যের পারস্পরিক সম্পর্কের ইন্টারেক্টিভ গ্রাফ।",
      actionLabel: "গ্রাফ দেখুন",
      onClick: () => { onClose(); onOpenKnowledgeGraph(); },
      accent: "#6ee7b7",
    },
    {
      icon: "⚖️",
      title: "ঐতিহাসিক যুগ তুলনা ইঞ্জিন",
      desc: "সুলতানি, মুঘল ও ঔপনিবেশিক বাংলার রাজনীতি, বাণিজ্য ও অর্থনীতির পাশাপাশি তুলনা।",
      actionLabel: "যুগ তুলনা করুন",
      onClick: () => { onClose(); onOpenPeriodComparison(); },
      accent: "#7dd3fc",
    },
    {
      icon: "🖼️",
      title: "ঐতিহাসিক গ্যালারি ও আর্কাইভ",
      desc: "প্রত্নতাত্ত্বিক নিদর্শন, শিলালিপি, প্রাচীন মুদ্রা ও স্থাপত্যের তথ্যসূত্রসহ আর্কাইভ।",
      actionLabel: "গ্যালারি দেখুন",
      onClick: () => { onClose(); onOpenGallery(); },
      accent: "#f472b6",
    },
    {
      icon: "🎓",
      title: "শিক্ষা পথ, প্রমাণ যাচাই ও কুইজ",
      desc: "ধাপে ধাপে শেখার মডিউল, ঐতিহাসিক দাবি যাচাইকরণ এবং ইন্টারেক্টিভ ইতিহাস কুইজ।",
      actionLabel: "শেখা শুরু করুন",
      onClick: () => { onClose(); onOpenLearningHub(); },
      accent: "#c4b5fd",
    },
  ];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="btt-overview-title"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2800,
        background: "rgba(9, 14, 26, 0.92)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "14px",
      }}
    >
      <div
        className="btt-modal-container"
        style={{
          width: "100%",
          maxWidth: "1100px",
          maxHeight: "90vh",
          background: "var(--bg-secondary)",
          border: "1px solid var(--accent-border)",
          borderRadius: "16px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.88)",
          display: "flex",
          flexDirection: "column",
          overflow: "hidden",
        }}
      >
        {/* Hero Header */}
        <div
          style={{
            padding: "20px 24px",
            background: "linear-gradient(135deg, #0b1120 0%, #172033 100%)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "flex-start",
            gap: "14px",
          }}
        >
          <div>
            <div style={{ fontSize: "11.5px", fontWeight: "bold", color: "var(--accent)", letterSpacing: "0.8px", textTransform: "uppercase" }}>
              Interactive Historical Atlas & Research Platform
            </div>
            <h2 id="btt-overview-title" style={{ margin: "4px 0 6px 0", fontSize: "24px", color: "var(--text-h)" }}>
              🏛️ Bengal Through Time — বাংলার ২,৫০০ বছরের ইতিহাস মানচিত্রে
            </h2>
            <p style={{ margin: 0, fontSize: "13px", color: "var(--text)", maxWidth: "780px", lineHeight: "1.6" }}>
              প্রাচীন পুণ্ড্রনগর ও তাম্রলিপ্ত থেকে সুলতানি-মুঘল বাণিজ্য নেটওয়ার্ক এবং আধুনিক বাংলাদেশ—প্রামাণিক ঐতিহাসিক সূত্র, ইন্টারেক্টিভ মানচিত্র ও AI গবেষণার সমন্বিত প্ল্যাটফর্ম।
            </p>
          </div>

          <button
            onClick={onClose}
            aria-label="বন্ধ করুন"
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              border: "1px solid var(--accent)",
              background: "var(--accent)",
              color: "var(--bg)",
              fontWeight: "bold",
              fontSize: "12.5px",
              cursor: "pointer",
              whiteSpace: "nowrap",
            }}
          >
            🗺️ মানচিত্রে প্রবেশ করুন
          </button>
        </div>

        {/* ১০টি মূল সেকশন গ্রিড */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 22px" }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(290px, 1fr))",
              gap: "12px",
            }}
          >
            {sections.map((sec, idx) => (
              <div
                key={idx}
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: "11px",
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  gap: "10px",
                }}
              >
                <div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: sec.accent, marginBottom: "4px" }}>
                    {sec.icon} {sec.title}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "var(--text)", lineHeight: "1.55" }}>
                    {sec.desc}
                  </div>
                </div>

                <div style={{ display: "flex", justifyContent: "flex-end" }}>
                  <button
                    onClick={sec.onClick}
                    style={{
                      padding: "6px 12px",
                      borderRadius: "7px",
                      border: `1px solid ${sec.accent}`,
                      background: "transparent",
                      color: sec.accent,
                      fontWeight: "bold",
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    {sec.actionLabel} ➔
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Footer */}
        <div
          style={{
            padding: "11px 22px",
            background: "var(--bg)",
            borderTop: "1px solid var(--border)",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            flexWrap: "wrap",
            gap: "8px",
            fontSize: "11.5px",
            color: "var(--text-muted)",
          }}
        >
          <span>📚 একাডেমিক ও প্রত্নতাত্ত্বিক প্রামাণিক সূত্রের ভিত্তিতে নির্মিত • Bengal Through Time</span>
          <button
            onClick={() => { onClose(); onOpenQuiz(); }}
            style={{
              padding: "4px 10px",
              borderRadius: "6px",
              border: "1px solid var(--border)",
              background: "var(--surface)",
              color: "#c4b5fd",
              fontWeight: "bold",
              fontSize: "11.5px",
              cursor: "pointer",
            }}
          >
            🎯 ইতিহাস কুইজ টেস্ট দিন
          </button>
        </div>
      </div>
    </div>
  );
}