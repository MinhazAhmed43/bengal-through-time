export default function Navbar({
  searchQuery,
  setSearchQuery,
  searchResults,
  onSelectSearchResult,
  openAddModal,
  isAncientEra,
  showJanapadas,
  setShowJanapadas,
  onResetView,
  mapStyle,
  setMapStyle,
}) {
  return (
    <header style={{ background: "var(--bg)", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center", gap: "10px", borderBottom: "1px solid var(--border)", zIndex: 1000 }}>
      <div>
        <h1 style={{ margin: 0, fontSize: "20px", color: "var(--accent)", fontFamily: "var(--heading)" }}>
          🏛️ Bengal Through Time
        </h1>
        <p style={{ margin: 0, fontSize: "11px", color: "var(--text-muted)" }}>
          Interactive Historical Atlas of Bengal
        </p>
      </div>

      {/* গ্লোবাল সার্চ বার */}
      <div style={{ position: "relative", width: "240px" }}>
        <input
          type="text"
          placeholder="🔍 স্থান, সাল বা শাসক খুঁজুন..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          style={{ width: "100%", padding: "7px 14px", borderRadius: "20px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text-h)", fontSize: "13px" }}
        />
        {searchResults.length > 0 && (
          <div style={{ position: "absolute", top: "38px", left: 0, right: 0, background: "var(--surface)", color: "var(--text-h)", borderRadius: "10px", border: "1px solid var(--border)", boxShadow: "var(--shadow)", maxHeight: "250px", overflowY: "auto", zIndex: 2000 }}>
            {searchResults.map((item) => (
              <div
                key={item.id}
                onClick={() => onSelectSearchResult(item)}
                style={{ padding: "10px 14px", borderBottom: "1px solid var(--border-light)", cursor: "pointer", fontSize: "13px" }}
              >
                <div style={{ fontWeight: "bold", color: "var(--accent)" }}>{item.name}</div>
                <div style={{ fontSize: "11px", color: "var(--text-muted)" }}>{item.breadcrumb}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* কন্ট্রোল বাটন */}
      <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
        <button
          onClick={openAddModal}
          style={{ padding: "7px 12px", borderRadius: "6px", border: "none", fontSize: "12px", fontWeight: "bold", background: "var(--success)", color: "#0f172a" }}
        >
          + নতুন স্থান
        </button>
        {isAncientEra && (
          <button
            onClick={() => setShowJanapadas((v) => !v)}
            style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--accent-border)", fontSize: "12px", fontWeight: "bold", background: showJanapadas ? "var(--accent)" : "var(--bg-secondary)", color: showJanapadas ? "var(--bg)" : "var(--accent)" }}
          >
            🔶 জনপদ সীমানা
          </button>
        )}
        <button
          onClick={onResetView}
          style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--border)", fontSize: "12px", fontWeight: "bold", background: "var(--bg-secondary)", color: "var(--text-h)" }}
        >
          🇧🇩 বাংলাদেশ ভিউ
        </button>
        <button
          onClick={() => setMapStyle("dark")}
          style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--border)", fontSize: "12px", fontWeight: "bold", background: mapStyle === "dark" ? "var(--accent)" : "var(--bg-secondary)", color: mapStyle === "dark" ? "var(--bg)" : "var(--text)" }}
        >
          🌑 ডার্ক ম্যাপ
        </button>
        <button
          onClick={() => setMapStyle("standard")}
          style={{ padding: "7px 10px", borderRadius: "6px", border: "1px solid var(--border)", fontSize: "12px", fontWeight: "bold", background: mapStyle === "standard" ? "var(--accent)" : "var(--bg-secondary)", color: mapStyle === "standard" ? "var(--bg)" : "var(--text)" }}
        >
          🗺️ সাধারণ
        </button>
      </div>
    </header>
  );
}