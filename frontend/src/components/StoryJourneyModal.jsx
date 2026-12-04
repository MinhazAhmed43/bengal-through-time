import { useState, useMemo } from "react";
import { HISTORICAL_STORIES } from "../data/historicalStories";
import { getSourcesByIds } from "../data/historicalSources";
import { formatHistoricalYear } from "../utils/dateUtils";

export default function StoryJourneyModal({
  onClose,
  onSyncChapterToMap,
}) {
  const [selectedStoryId, setSelectedStoryId] = useState(HISTORICAL_STORIES[0]?.id);
  const [chapterIdx, setChapterIdx] = useState(0);

  const activeStory = useMemo(() => {
    return (
      HISTORICAL_STORIES.find((s) => s.id === selectedStoryId) ||
      HISTORICAL_STORIES[0]
    );
  }, [selectedStoryId]);

  const chapters = activeStory?.chapters || [];
  const activeChapter = chapters[chapterIdx] || chapters[0];

  const activeSources = useMemo(() => {
    return activeStory ? getSourcesByIds(activeStory.sourceIds) : [];
  }, [activeStory]);

  const handleSelectStory = (storyId) => {
    setSelectedStoryId(storyId);
    setChapterIdx(0);
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2500,
        background: "rgba(9, 14, 26, 0.9)",
        backdropFilter: "blur(8px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "1120px",
          height: "88vh",
          background: "var(--bg-secondary)",
          border: "1px solid var(--border)",
          borderRadius: "14px",
          boxShadow: "0 24px 60px rgba(0,0,0,0.8)",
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
            gap: "12px",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "18px", color: "var(--accent)" }}>
              📖 ঐতিহাসিক যাত্রা ও গল্প (Historical Journey Mode)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              অধ্যায়ভিত্তিক ইতিহাসের গল্প পড়ুন এবং প্রতিটি অধ্যায় সরাসরি মানচিত্র ও টাইমলাইনে দেখুন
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

        {/* মূল বডি: বামে ৬টি গল্পের তালিকা, ডানে অধ্যায়ভিত্তিক সিনেমাটিক পাঠকক্ষ */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "minmax(270px, 33%) 1fr",
            overflow: "hidden",
          }}
        >
          {/* বাম কলাম: গল্প নির্বাচন */}
          <div
            style={{
              borderRight: "1px solid var(--border)",
              overflowY: "auto",
              padding: "12px",
              display: "flex",
              flexDirection: "column",
              gap: "8px",
              background: "var(--bg)",
            }}
          >
            <div style={{ fontSize: "11.5px", fontWeight: "bold", color: "var(--text-muted)", padding: "2px 4px" }}>
              📚 একটি ঐতিহাসিক আখ্যান বেছে নিন ({HISTORICAL_STORIES.length}টি):
            </div>

            {HISTORICAL_STORIES.map((story) => {
              const isSelected = story.id === activeStory?.id;
              return (
                <button
                  key={story.id}
                  onClick={() => handleSelectStory(story.id)}
                  style={{
                    textAlign: "left",
                    padding: "12px 14px",
                    borderRadius: "10px",
                    border: isSelected
                      ? "1.5px solid var(--accent)"
                      : "1px solid var(--border)",
                    background: isSelected ? "var(--accent-bg)" : "var(--bg-secondary)",
                    cursor: "pointer",
                    display: "flex",
                    flexDirection: "column",
                    gap: "5px",
                  }}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "var(--accent)", fontWeight: "bold" }}>
                    <span>⏳ {story.period}</span>
                    <span>⏱️ {story.estimatedReadingTime}</span>
                  </div>
                  <div style={{ fontSize: "13.5px", fontWeight: "bold", color: "var(--text-h)", lineHeight: "1.35" }}>
                    {story.title}
                  </div>
                  <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
                    {story.chapters.length}টি অধ্যায়
                  </div>
                </button>
              );
            })}
          </div>

          {/* ডান কলাম: অধ্যায়ভিত্তিক পাঠ ও ম্যাপ সিঙ্ক */}
          <div style={{ overflowY: "auto", padding: "22px 26px", display: "flex", flexDirection: "column", justifyContent: "space-between", gap: "18px" }}>
            {activeStory && activeChapter ? (
              <>
                <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                  {/* গল্পের শিরোনাম ও সারসংক্ষেপ */}
                  <div style={{ borderBottom: "1px solid var(--border)", paddingBottom: "12px" }}>
                    <div style={{ fontSize: "12px", color: "var(--accent)", fontWeight: "bold" }}>
                      {activeStory.title}
                    </div>
                    <div style={{ fontSize: "12.5px", color: "var(--text-muted)", marginTop: "4px" }}>
                      {activeStory.summary}
                    </div>
                  </div>

                  {/* অধ্যায় অগ্রগতি বার (Chapter Stepper) */}
                  <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                    {chapters.map((ch, idx) => {
                      const isCurrent = idx === chapterIdx;
                      return (
                        <button
                          key={ch.id}
                          onClick={() => setChapterIdx(idx)}
                          style={{
                            padding: "5px 12px",
                            borderRadius: "16px",
                            border: isCurrent
                              ? "1.5px solid var(--accent)"
                              : "1px solid var(--border)",
                            background: isCurrent ? "var(--accent)" : "var(--bg)",
                            color: isCurrent ? "var(--bg)" : "var(--text-h)",
                            fontSize: "11.5px",
                            fontWeight: "bold",
                            cursor: "pointer",
                          }}
                        >
                          অধ্যায় {idx + 1}
                        </button>
                      );
                    })}
                  </div>

                  {/* বর্তমান অধ্যায়ের শিরোনাম ও সাল */}
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px", alignItems: "center" }}>
                    <span style={{ padding: "4px 10px", borderRadius: "6px", background: "var(--accent-bg)", border: "1px solid var(--accent-border)", color: "var(--accent)", fontSize: "12px", fontWeight: "bold" }}>
                      📅 সময়কাল: {formatHistoricalYear(activeChapter.historicalYear)}
                    </span>
                    <span style={{ fontSize: "12.5px", color: "var(--text-h)", fontWeight: "bold" }}>
                      📍 স্থান: {activeChapter.locationName}
                    </span>
                  </div>

                  <h3 style={{ margin: 0, fontSize: "21px", color: "var(--text-h)", lineHeight: "1.35" }}>
                    {activeChapter.title}
                  </h3>

                  {/* ম্যাপ সিঙ্ক বাটন */}
                  <div>
                    <button
                      onClick={() => {
                        if (onSyncChapterToMap) onSyncChapterToMap(activeChapter);
                        onClose();
                      }}
                      style={{
                        padding: "9px 16px",
                        borderRadius: "8px",
                        border: "none",
                        background: "var(--accent)",
                        color: "var(--bg)",
                        fontWeight: "bold",
                        fontSize: "13px",
                        cursor: "pointer",
                      }}
                    >
                      🗺️ এই অধ্যায়টি মানচিত্র ও টাইমলাইনে দেখুন ({formatHistoricalYear(activeChapter.historicalYear)})
                    </button>
                  </div>

                  {/* মূল আখ্যান (Narrative) */}
                  <div style={{ padding: "16px 18px", borderRadius: "12px", background: "var(--bg)", border: "1px solid var(--border)", fontSize: "15px", lineHeight: "1.8", color: "var(--text-h)" }}>
                    {activeChapter.narrative}
                  </div>

                  {/* গুরুত্বপূর্ণ ঐতিহাসিক তথ্য (Key Fact) */}
                  <div style={{ padding: "12px 15px", borderRadius: "10px", background: "rgba(56, 189, 248, 0.08)", border: "1px solid rgba(56, 189, 248, 0.3)" }}>
                    <div style={{ fontSize: "12px", fontWeight: "bold", color: "#38bdf8", marginBottom: "4px" }}>
                      💡 ঐতিহাসিক তথ্যকণিকা:
                    </div>
                    <div style={{ fontSize: "13px", color: "var(--text-h)", lineHeight: "1.6" }}>
                      {activeChapter.keyFact}
                    </div>
                  </div>
                </div>

                {/* নিচের নেভিগেশন (আগের অধ্যায় / পরের অধ্যায়) ও সূত্র */}
                <div style={{ display: "flex", flexDirection: "column", gap: "12px", borderTop: "1px solid var(--border)", paddingTop: "14px" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <button
                      onClick={() => setChapterIdx((i) => Math.max(0, i - 1))}
                      disabled={chapterIdx === 0}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "8px",
                        border: "1px solid var(--border)",
                        background: "var(--surface)",
                        color: "var(--text-h)",
                        fontWeight: "bold",
                        fontSize: "13px",
                        cursor: "pointer",
                        opacity: chapterIdx === 0 ? 0.45 : 1,
                      }}
                    >
                      ◀ পূর্ববর্তী অধ্যায়
                    </button>

                    <span style={{ fontSize: "12px", color: "var(--text-muted)", fontWeight: "bold" }}>
                      অধ্যায় {chapterIdx + 1} / {chapters.length}
                    </span>

                    <button
                      onClick={() => setChapterIdx((i) => Math.min(chapters.length - 1, i + 1))}
                      disabled={chapterIdx >= chapters.length - 1}
                      style={{
                        padding: "8px 16px",
                        borderRadius: "8px",
                        border: "none",
                        background: chapterIdx >= chapters.length - 1 ? "var(--surface)" : "var(--success)",
                        color: chapterIdx >= chapters.length - 1 ? "var(--text-muted)" : "#0f172a",
                        fontWeight: "bold",
                        fontSize: "13px",
                        cursor: "pointer",
                        opacity: chapterIdx >= chapters.length - 1 ? 0.45 : 1,
                      }}
                    >
                      পরবর্তী অধ্যায় ▶
                    </button>
                  </div>

                  {/* প্রামাণিক উৎস */}
                  <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
                    <strong style={{ color: "var(--accent)" }}>📚 প্রামাণিক সূত্র:</strong>{" "}
                    {activeSources.map((s) => `${s.title}${s.author ? ` (${s.author})` : ""}`).join(" • ")}
                  </div>
                </div>
              </>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}