import { useState } from "react";

export default function Navbar({
  searchQuery,
  setSearchQuery,
  searchResults,
  onOpenOverview,
  onOpenLearningHub,
  onOpenAnalytics,
  onOpenPeriodComparison,
  onOpenKnowledgeGraph,
  onOpenAiAssistant,
  onOpenCities,
  onOpenStories,
  onOpenTradeSim,
  onOpenGallery,
  onSelectSearchResult,
  openAddModal,
  isAncientEra,
  showJanapadas,
  setShowJanapadas,
  onSelectMapView,
  mapStyle,
  setMapStyle,
  onOpenDynastyModal,
  onOpenQuizModal,
  onOpenCompareModal,
  onOpenEvents,
}) {
  const [openMenu, setOpenMenu] = useState(null); // "explore" | "map" | null

  const toggleMenu = (name) => {
    setOpenMenu((prev) => (prev === name ? null : name));
  };

  const menuItemStyle = {
    width: "100%",
    textAlign: "left",
    padding: "9px 13px",
    borderRadius: "7px",
    border: "1px solid transparent",
    background: "transparent",
    color: "var(--text-h)",
    fontSize: "12.5px",
    fontWeight: "bold",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "8px",
  };

  return (
    <header
      className="btt-navbar"
      style={{
        background: "var(--bg)",
        padding: "8px 18px",
        borderBottom: "1px solid var(--border)",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        gap: "12px",
        zIndex: 2200,
      }}
    >
      {/* বাম পাশে: লোগো ও টাইটেল (ক্লিক করলে প্ল্যাটফর্ম ওভারভিউ খুলবে) */}
      <div
        onClick={() => {
          setOpenMenu(null);
          if (onOpenOverview) onOpenOverview();
        }}
        title="প্ল্যাটফর্ম পরিচিতি দেখুন"
        style={{
          display: "flex",
          alignItems: "center",
          gap: "9px",
          flexShrink: 0,
          cursor: "pointer",
        }}
      >
        <span style={{ fontSize: "22px" }}>🏛️</span>
        <div>
          <h1 style={{ margin: 0, fontSize: "17.5px", color: "var(--accent)", letterSpacing: "0.3px" }}>
            Bengal Through Time
          </h1>
          <span style={{ fontSize: "10.5px", color: "var(--text-muted)", display: "block" }}>
            Interactive Historical Atlas of Bengal
          </span>
        </div>
      </div>

      {/* মাঝখানে: ইউনিফায়েড গ্লোবাল সার্চ বার */}
      <div className="btt-navbar-search" style={{ position: "relative", flex: 1, maxWidth: "360px" }}>
        <input
          type="text"
          aria-label="ঐতিহাসিক স্থান, নগর বা ঘটনা খুঁজুন"
          placeholder="🔍 নগর, ঘটনা, গল্প, সাল বা শাসক খুঁজুন..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: "100%", padding: "6px 14px", borderRadius: "20px", fontSize: "12.5px" }}
        />

        {searchResults.length > 0 && (
          <div
            style={{
              position: "absolute",
              top: "36px",
              left: 0,
              right: 0,
              background: "var(--surface)",
              border: "1px solid var(--border)",
              borderRadius: "10px",
              boxShadow: "0 12px 30px rgba(0,0,0,0.7)",
              maxHeight: "280px",
              overflowY: "auto",
              zIndex: 3200,
            }}
          >
            {searchResults.map((item, idx) => (
              <div
                key={idx}
                onClick={() => onSelectSearchResult(item)}
                style={{ padding: "9px 12px", borderBottom: "1px solid var(--border-light)", cursor: "pointer" }}
              >
                <div style={{ fontWeight: "bold", fontSize: "13px", color: "var(--accent)" }}>
                  {item.name}
                </div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                  {item.breadcrumb} • {item.year}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ডান পাশে: AI সহকারী + ২টি স্লিম ড্রপডাউন মেনু */}
      <div
        className="btt-navbar-actions"
        style={{ display: "flex", gap: "8px", alignItems: "center", flexShrink: 0, flexWrap: "nowrap" }}
      >
        <button
          onClick={() => {
            setOpenMenu(null);
            if (onOpenAiAssistant) onOpenAiAssistant();
          }}
          style={{
            padding: "7px 14px",
            borderRadius: "8px",
            border: "1px solid rgba(16, 185, 129, 0.55)",
            background: "rgba(16, 185, 129, 0.16)",
            color: "#6ee7b7",
            fontWeight: "bold",
            fontSize: "12.5px",
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            whiteSpace: "nowrap",
          }}
        >
          🤖 AI সহকারী
        </button>

        {/* মেনু ১: ইতিহাস ও গবেষণা */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setOpenMenu("explore")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <button
            onClick={() => toggleMenu("explore")}
            style={{
              padding: "7px 14px",
              borderRadius: "8px",
              border: "1px solid var(--accent-border)",
              background: openMenu === "explore" ? "var(--accent)" : "var(--accent-bg)",
              color: openMenu === "explore" ? "var(--bg)" : "var(--accent)",
              fontWeight: "bold",
              fontSize: "12.5px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              whiteSpace: "nowrap",
            }}
          >
            🏛️ ইতিহাস ও গবেষণা <span style={{ fontSize: "10px" }}>▼</span>
          </button>

          {openMenu === "explore" && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                right: 0,
                paddingTop: "6px",
                zIndex: 3000,
                minWidth: "245px",
              }}
            >
              <div
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--accent-border)",
                  borderRadius: "11px",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.8)",
                  padding: "6px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "2px",
                  maxHeight: "78vh",
                  overflowY: "auto",
                }}
              >
                <button
                  onClick={() => { setOpenMenu(null); if (onOpenOverview) onOpenOverview(); }}
                  style={{ ...menuItemStyle, color: "var(--accent)" }}
                >
                  <span>🏠 প্ল্যাটফর্ম পরিচিতি (Overview)</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); if (onOpenKnowledgeGraph) onOpenKnowledgeGraph(); }}
                  style={{ ...menuItemStyle, color: "#6ee7b7" }}
                >
                  <span>🕸️ সম্পর্ক নেটওয়ার্ক (Graph)</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); onOpenStories(); }}
                  style={menuItemStyle}
                >
                  <span>📖 ইতিহাস যাত্রা (Stories)</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); onOpenEvents(); }}
                  style={menuItemStyle}
                >
                  <span>📜 ঐতিহাসিক ঘটনাবলি</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); onOpenCities(); }}
                  style={menuItemStyle}
                >
                  <span>🏛️ নগর ও বন্দর (১৩টি)</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); onOpenTradeSim(); }}
                  style={menuItemStyle}
                >
                  <span>⛵ বাণিজ্য যাত্রা সিমুলেটর</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); onOpenGallery(); }}
                  style={menuItemStyle}
                >
                  <span>🖼️ গ্যালারি ও আর্কাইভ</span>
                </button>

                <div style={{ height: "1px", background: "var(--border)", margin: "4px 6px" }} />

                <button
                  onClick={() => { setOpenMenu(null); onOpenDynastyModal(); }}
                  style={menuItemStyle}
                >
                  <span>👑 রাজবংশ তালিকা</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); onOpenCompareModal(); }}
                  style={{ ...menuItemStyle, color: "#7dd3fc" }}
                >
                  <span>⚖️ বাণিজ্য রুট তুলনা</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); if (onOpenPeriodComparison) onOpenPeriodComparison(); }}
                  style={{ ...menuItemStyle, color: "#fbbf24" }}
                >
                  <span>📊 ঐতিহাসিক যুগ তুলনা (AI)</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); if (onOpenAnalytics) onOpenAnalytics(); }}
                  style={{ ...menuItemStyle, color: "#38bdf8" }}
                >
                  <span>📈 ডেটা অ্যানালিটিক্স ও NL সার্চ</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); if (onOpenLearningHub) onOpenLearningHub(); }}
                  style={{ ...menuItemStyle, color: "#a7f3d0" }}
                >
                  <span>🎓 শিক্ষা পথ ও প্রমাণ যাচাই</span>
                </button>
                <button
                  onClick={() => { setOpenMenu(null); onOpenQuizModal(); }}
                  style={{ ...menuItemStyle, color: "#c4b5fd" }}
                >
                  <span>🎯 ইতিহাস কুইজ টেস্ট</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* মেনু ২: মানচিত্র ভিউ ও সেটিংস */}
        <div
          style={{ position: "relative" }}
          onMouseEnter={() => setOpenMenu("map")}
          onMouseLeave={() => setOpenMenu(null)}
        >
          <button
            onClick={() => toggleMenu("map")}
            style={{
              padding: "7px 14px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: openMenu === "map" ? "var(--surface)" : "var(--bg-secondary)",
              color: "var(--text-h)",
              fontWeight: "bold",
              fontSize: "12.5px",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              gap: "6px",
              whiteSpace: "nowrap",
            }}
          >
            🗺️ মানচিত্র ভিউ <span style={{ fontSize: "10px" }}>▼</span>
          </button>

          {openMenu === "map" && (
            <div
              style={{
                position: "absolute",
                top: "100%",
                right: 0,
                paddingTop: "6px",
                zIndex: 3000,
                minWidth: "230px",
              }}
            >
              <div
                style={{
                  background: "var(--bg-secondary)",
                  border: "1px solid var(--border)",
                  borderRadius: "11px",
                  boxShadow: "0 16px 40px rgba(0,0,0,0.8)",
                  padding: "10px",
                  display: "flex",
                  flexDirection: "column",
                  gap: "8px",
                }}
              >
                <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: "bold" }}>
                  ভৌগোলিক সীমানা:
                </div>
                <div style={{ display: "flex", gap: "4px" }}>
                  <button
                    onClick={() => { setOpenMenu(null); onSelectMapView("global"); }}
                    style={{ flex: 1, padding: "6px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-h)", fontSize: "11.5px", fontWeight: "bold", cursor: "pointer" }}
                  >
                    🌍 বিশ্ব
                  </button>
                  <button
                    onClick={() => { setOpenMenu(null); onSelectMapView("regional"); }}
                    style={{ flex: 1, padding: "6px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-h)", fontSize: "11.5px", fontWeight: "bold", cursor: "pointer" }}
                  >
                    🧭 অঞ্চল
                  </button>
                  <button
                    onClick={() => { setOpenMenu(null); onSelectMapView("local"); }}
                    style={{ flex: 1, padding: "6px", borderRadius: "6px", border: "1px solid var(--accent)", background: "var(--accent-bg)", color: "var(--accent)", fontSize: "11.5px", fontWeight: "bold", cursor: "pointer" }}
                  >
                    🇧🇩 বাংলা
                  </button>
                </div>

                <div style={{ fontSize: "11px", color: "var(--text-muted)", fontWeight: "bold", marginTop: "2px" }}>
                  মানচিত্রের ধরন:
                </div>
                <div style={{ display: "flex", gap: "5px" }}>
                  <button
                    onClick={() => setMapStyle("clean")}
                    style={{
                      flex: 1,
                      padding: "6px",
                      borderRadius: "6px",
                      border: "1px solid var(--border)",
                      background: mapStyle === "clean" ? "var(--accent)" : "var(--bg)",
                      color: mapStyle === "clean" ? "var(--bg)" : "var(--text-h)",
                      fontSize: "11.5px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    🗺️ পরিষ্কার
                  </button>
                  <button
                    onClick={() => setMapStyle("vintage")}
                    style={{
                      flex: 1,
                      padding: "6px",
                      borderRadius: "6px",
                      border: "1px solid var(--border)",
                      background: mapStyle === "vintage" ? "var(--accent)" : "var(--bg)",
                      color: mapStyle === "vintage" ? "var(--bg)" : "var(--text-h)",
                      fontSize: "11.5px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    📜 ভিন্টেজ
                  </button>
                </div>

                {isAncientEra && (
                  <button
                    onClick={() => setShowJanapadas((prev) => !prev)}
                    style={{
                      padding: "7px 10px",
                      borderRadius: "6px",
                      border: showJanapadas ? "1px solid var(--accent)" : "1px solid var(--border)",
                      background: showJanapadas ? "var(--accent-bg)" : "var(--bg)",
                      color: showJanapadas ? "var(--accent)" : "var(--text-h)",
                      fontWeight: "bold",
                      fontSize: "12px",
                      cursor: "pointer",
                    }}
                  >
                    {showJanapadas ? "✅ প্রাচীন জনপদ চালু আছে" : "🔶 প্রাচীন জনপদ দেখান"}
                  </button>
                )}

                <button
                  onClick={() => { setOpenMenu(null); openAddModal(); }}
                  style={{
                    padding: "7px 10px",
                    borderRadius: "6px",
                    border: "none",
                    background: "var(--success)",
                    color: "var(--bg)",
                    fontWeight: "bold",
                    fontSize: "12px",
                    cursor: "pointer",
                  }}
                >
                  + নতুন ঐতিহাসিক স্থান যোগ করুন
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}