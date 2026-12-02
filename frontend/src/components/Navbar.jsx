export default function Navbar({
  searchQuery,
  setSearchQuery,
  searchResults,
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
}) {
  return (
    <header style={{ background: "var(--bg)", padding: "10px 20px", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "12px", zIndex: 2000, flexWrap: "wrap" }}>
      {/* লোগো ও টাইটেল */}
      <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
        <span style={{ fontSize: "24px" }}>🏛️</span>
        <div>
          <h1 style={{ margin: 0, fontSize: "19px", color: "var(--accent)", letterSpacing: "0.4px" }}>
            Bengal Through Time
          </h1>
          <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>
            Interactive Historical Atlas of Bengal
          </span>
        </div>
      </div>

      {/* গ্লোবাল সার্চ বার */}
      <div style={{ position: "relative", flex: 1, maxWidth: "310px" }}>
        <input
          type="text"
          placeholder="🔍 স্থান, সাল বা শাসক খুঁজুন..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: "100%", padding: "7px 14px", borderRadius: "20px", fontSize: "13px" }}
        />

        {searchResults.length > 0 && (
          <div style={{ position: "absolute", top: "38px", left: 0, right: 0, background: "var(--surface)", border: "1px solid var(--border)", borderRadius: "8px", boxShadow: "var(--shadow)", maxHeight: "260px", overflowY: "auto", zIndex: 3000 }}>
            {searchResults.map((item, idx) => (
              <div
                key={idx}
                onClick={() => onSelectSearchResult(item)}
                style={{ padding: "9px 12px", borderBottom: "1px solid var(--border-light)", cursor: "pointer" }}
              >
                <div style={{ fontWeight: "bold", fontSize: "13px", color: "var(--accent)" }}>{item.name}</div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>
                  {item.breadcrumb} • {item.year}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* অ্যাকশন বাটনসমূহ */}
      <div style={{ display: "flex", gap: "7px", alignItems: "center", flexWrap: "wrap" }}>
        <button
          onClick={onOpenDynastyModal}
          style={{ padding: "7px 11px", borderRadius: "6px", border: "1px solid var(--accent-border)", background: "var(--accent-bg)", color: "var(--accent)", fontWeight: "bold", fontSize: "12px" }}
        >
          👑 রাজবংশ
        </button>

        <button
          onClick={onOpenQuizModal}
          style={{ padding: "7px 11px", borderRadius: "6px", border: "1px solid rgba(139, 92, 246, 0.45)", background: "rgba(139, 92, 246, 0.16)", color: "#c4b5fd", fontWeight: "bold", fontSize: "12px" }}
        >
          🎯 কুইজ
        </button>
        <button
  onClick={onOpenCompareModal}
  style={{ padding: "7px 11px", borderRadius: "6px", border: "1px solid rgba(56, 189, 248, 0.45)", background: "rgba(56, 189, 248, 0.14)", color: "#7dd3fc", fontWeight: "bold", fontSize: "12px" }}
>
  ⚖️ যুগ তুলনা
</button>

        <button
          onClick={openAddModal}
          style={{ padding: "7px 11px", borderRadius: "6px", border: "none", background: "var(--success)", color: "var(--bg)", fontWeight: "bold", fontSize: "12px" }}
        >
          + নতুন স্থান
        </button>

        {isAncientEra && (
          <button
            onClick={() => setShowJanapadas((prev) => !prev)}
            style={{
              padding: "7px 10px",
              borderRadius: "6px",
              border: showJanapadas ? "1px solid var(--accent)" : "1px solid var(--border)",
              background: showJanapadas ? "var(--accent-bg)" : "var(--surface)",
              color: showJanapadas ? "var(--accent)" : "var(--text)",
              fontWeight: "bold",
              fontSize: "12px"
            }}
          >
            🔶 জনপদ
          </button>
        )}

        {/* ৩টি ভৌগোলিক ভিউ লেভেল (Global / Regional / Local) */}
        <div style={{ display: "flex", background: "var(--bg-secondary)", padding: "3px", borderRadius: "8px", border: "1px solid var(--border)", gap: "2px" }}>
          <button
            onClick={() => onSelectMapView("global")}
            title="Global View (ইউরোপ, আফ্রিকা, এশিয়া ও ভারত মহাসাগর)"
            style={{ padding: "5px 8px", borderRadius: "6px", border: "none", background: "transparent", color: "var(--text-h)", fontWeight: "bold", fontSize: "11.5px" }}
          >
            🌍 বিশ্ব
          </button>
          <button
            onClick={() => onSelectMapView("regional")}
            title="Regional View (ভারতীয় উপমহাদেশ, বঙ্গোপসাগর ও দক্ষিণ-পূর্ব এশিয়া)"
            style={{ padding: "5px 8px", borderRadius: "6px", border: "none", background: "transparent", color: "var(--text-h)", fontWeight: "bold", fontSize: "11.5px" }}
          >
            🧭 অঞ্চল
          </button>
          <button
            onClick={() => onSelectMapView("local")}
            title="Local View (ঐতিহাসিক বাংলা ও গঙ্গা ব-দ্বীপ)"
            style={{ padding: "5px 8px", borderRadius: "6px", border: "none", background: "var(--accent-bg)", color: "var(--accent)", fontWeight: "bold", fontSize: "11.5px" }}
          >
            🇧🇩 বাংলা
          </button>
        </div>

        {/* ম্যাপ থিম টগল */}
        <div style={{ display: "flex", background: "var(--bg-secondary)", padding: "3px", borderRadius: "8px", border: "1px solid var(--border)" }}>
          <button
            onClick={() => setMapStyle("clean")}
            style={{
              padding: "5px 9px",
              borderRadius: "6px",
              border: "none",
              background: mapStyle === "clean" ? "var(--accent)" : "transparent",
              color: mapStyle === "clean" ? "var(--bg)" : "var(--text)",
              fontWeight: "bold",
              fontSize: "11.5px"
            }}
          >
            🗺️ পরিষ্কার
          </button>
          <button
            onClick={() => setMapStyle("vintage")}
            style={{
              padding: "5px 9px",
              borderRadius: "6px",
              border: "none",
              background: mapStyle === "vintage" ? "var(--accent)" : "transparent",
              color: mapStyle === "vintage" ? "var(--bg)" : "var(--text)",
              fontWeight: "bold",
              fontSize: "11.5px"
            }}
          >
            📜 ভিন্টেজ
          </button>
        </div>
      </div>
    </header>
  );
}