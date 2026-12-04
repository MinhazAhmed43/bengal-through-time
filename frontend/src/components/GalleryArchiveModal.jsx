import { useState, useMemo } from "react";
import { HISTORICAL_GALLERY, GALLERY_CATEGORIES } from "../data/historicalGallery";
import { getSourcesByIds } from "../data/historicalSources";
import { formatHistoricalYear } from "../utils/dateUtils";

const ARCHIVE_VISUAL_STYLES = {
  archaeology: { icon: "🏺", gradient: "linear-gradient(135deg, #1e293b 0%, #3b2f1e 100%)", badge: "প্রত্নতাত্ত্বিক নিদর্শন" },
  architecture: { icon: "🕌", gradient: "linear-gradient(135deg, #1e293b 0%, #2d1f3d 100%)", badge: "ঐতিহাসিক স্থাপত্য" },
  maps: { icon: "🗺️", gradient: "linear-gradient(135deg, #0f2942 0%, #1e3a5f 100%)", badge: "প্রাচীন মানচিত্র" },
  textiles: { icon: "🧵", gradient: "linear-gradient(135deg, #2b1d2e 0%, #3f2836 100%)", badge: "মসলিন ও বস্ত্রশিল্প" },
  colonial: { icon: "🏛️", gradient: "linear-gradient(135deg, #1b2a38 0%, #2a3b2c 100%)", badge: "ঐতিহাসিক নগরী" },
};

export default function GalleryArchiveModal({
  onClose,
  onExploreArtifactOnMap,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [lightboxItem, setLightboxItem] = useState(null);
  const [loadedImages, setLoadedImages] = useState({});

  const filteredItems = useMemo(() => {
    return HISTORICAL_GALLERY.filter((item) => {
      const matchesCat =
        selectedCategory === "all" || item.category === selectedCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.locationName.toLowerCase().includes(q) ||
        item.period.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [selectedCategory, searchQuery]);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 2500,
        background: "rgba(9, 14, 26, 0.9)",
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
          maxWidth: "1140px",
          height: "88vh",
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
            gap: "12px",
          }}
        >
          <div>
            <h2 style={{ margin: 0, fontSize: "18px", color: "var(--accent)" }}>
              🖼️ ঐতিহাসিক গ্যালারি ও ভিজ্যুয়াল আর্কাইভ (Visual Archive)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              প্রত্নতাত্ত্বিক নিদর্শন, ঐতিহাসিক মানচিত্র ও স্থাপত্যের প্রামাণিক সংগ্রহশালা (উৎস ও লাইসেন্সসহ)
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

        {/* ফিল্টার ও সার্চ বার */}
        <div
          style={{
            padding: "10px 20px",
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            gap: "10px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            {GALLERY_CATEGORIES.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  style={{
                    padding: "5px 11px",
                    borderRadius: "16px",
                    border: isSelected
                      ? "1px solid var(--accent)"
                      : "1px solid var(--border)",
                    background: isSelected ? "var(--accent)" : "var(--bg)",
                    color: isSelected ? "var(--bg)" : "var(--text-h)",
                    fontSize: "12px",
                    fontWeight: isSelected ? "bold" : "normal",
                    cursor: "pointer",
                  }}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <input
            type="text"
            placeholder="🔍 নিদর্শন, মানচিত্র বা স্থান খুঁজুন..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            style={{
              padding: "6px 12px",
              borderRadius: "8px",
              border: "1px solid var(--border)",
              background: "var(--bg)",
              color: "var(--text-h)",
              fontSize: "12.5px",
              minWidth: "230px",
            }}
          />
        </div>

        {/* গ্যালারি গ্রিড */}
        <div
          style={{
            flex: 1,
            overflowY: "auto",
            padding: "18px 20px",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))",
            gap: "16px",
            alignContent: "start",
          }}
        >
          {filteredItems.map((item) => {
            const styleInfo = ARCHIVE_VISUAL_STYLES[item.category] || ARCHIVE_VISUAL_STYLES.archaeology;
            const isImgLoaded = loadedImages[item.id];
            const wikiSearchUrl = `https://commons.wikimedia.org/w/index.php?search=${encodeURIComponent(item.title.split("(")[0].trim())}`;

            return (
              <div
                key={item.id}
                style={{
                  background: "var(--bg)",
                  border: "1px solid var(--border)",
                  borderRadius: "12px",
                  overflow: "hidden",
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                }}
              >
                <div>
                  {/* ছবির ধরন ব্যাজ */}
                  <div style={{ padding: "8px 12px", background: "var(--surface)", borderBottom: "1px solid var(--border)", display: "flex", justifyContent: "space-between", alignItems: "center", fontSize: "10.5px" }}>
                    <span style={{ color: "var(--accent)", fontWeight: "bold" }}>
                      🏷️ {item.imageType}
                    </span>
                    <span style={{ color: "var(--text-muted)" }}>{item.license}</span>
                  </div>

                  {/* ভিজ্যুয়াল আর্কাইভ ব্যানার + লাইভ ইমেজ */}
                  <div
                    onClick={() => setLightboxItem(item)}
                    style={{
                      height: "165px",
                      background: styleInfo.gradient,
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      cursor: "pointer",
                      overflow: "hidden",
                      position: "relative",
                      padding: "14px",
                      textAlign: "center",
                    }}
                  >
                    <img
                      src={item.imageUrl}
                      alt={item.title}
                      loading="lazy"
                      onLoad={() =>
                        setLoadedImages((prev) => ({ ...prev, [item.id]: true }))
                      }
                      style={{
                        display: isImgLoaded ? "block" : "none",
                        position: "absolute",
                        inset: 0,
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                      }}
                    />

                    {!isImgLoaded && (
                      <>
                        <div style={{ fontSize: "34px", marginBottom: "6px" }}>{styleInfo.icon}</div>
                        <div style={{ fontSize: "12.5px", fontWeight: "bold", color: "var(--accent)", lineHeight: "1.35" }}>
                          {item.title}
                        </div>
                        <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "4px" }}>
                          {styleInfo.badge} • {formatHistoricalYear(item.year)}
                        </div>
                      </>
                    )}
                  </div>

                  {/* বিবরণ */}
                  <div style={{ padding: "12px 14px" }}>
                    <div style={{ fontSize: "11px", color: "var(--accent)", fontWeight: "bold", marginBottom: "4px" }}>
                      ⏳ {item.period}
                    </div>
                    <h4 style={{ margin: "0 0 6px 0", fontSize: "14.5px", color: "var(--text-h)", lineHeight: "1.35" }}>
                      {item.title}
                    </h4>
                    <div style={{ fontSize: "11.5px", color: "var(--text-muted)", marginBottom: "8px" }}>
                      📍 {item.locationName}
                    </div>
                    <p style={{ margin: 0, fontSize: "12.5px", color: "var(--text)", lineHeight: "1.55" }}>
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* কার্ড ফুটার অ্যাকশন */}
                <div style={{ padding: "10px 14px", borderTop: "1px solid var(--border)", background: "var(--surface)", display: "flex", gap: "6px", flexWrap: "wrap" }}>
                  <button
                    onClick={() => setLightboxItem(item)}
                    style={{
                      flex: 1,
                      padding: "6px 9px",
                      borderRadius: "6px",
                      border: "1px solid var(--border)",
                      background: "var(--bg)",
                      color: "var(--text-h)",
                      fontSize: "11.5px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    🔍 আর্কাইভ বিবরণ
                  </button>
                  <a
                    href={wikiSearchUrl}
                    target="_blank"
                    rel="noreferrer"
                    style={{
                      padding: "6px 9px",
                      borderRadius: "6px",
                      border: "1px solid var(--accent-border)",
                      background: "var(--accent-bg)",
                      color: "var(--accent)",
                      fontSize: "11.5px",
                      fontWeight: "bold",
                      textDecoration: "none",
                    }}
                  >
                    🌐 মূল ছবি
                  </a>
                  <button
                    onClick={() => {
                      if (onExploreArtifactOnMap) onExploreArtifactOnMap(item);
                      onClose();
                    }}
                    style={{
                      padding: "6px 9px",
                      borderRadius: "6px",
                      border: "none",
                      background: "var(--accent)",
                      color: "var(--bg)",
                      fontSize: "11.5px",
                      fontWeight: "bold",
                      cursor: "pointer",
                    }}
                  >
                    🗺️ ম্যাপ
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* লাইটবক্স মোডাল */}
      {lightboxItem && (
        <div
          onClick={() => setLightboxItem(null)}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 2700,
            background: "rgba(0,0,0,0.92)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "20px",
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{
              maxWidth: "780px",
              width: "100%",
              maxHeight: "90vh",
              overflowY: "auto",
              background: "var(--bg-secondary)",
              border: "1px solid var(--accent-border)",
              borderRadius: "12px",
              padding: "20px",
              display: "flex",
              flexDirection: "column",
              gap: "12px",
            }}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)" }}>
                🏷️ {lightboxItem.imageType} • লাইসেন্স: {lightboxItem.license}
              </span>
              <button
                onClick={() => setLightboxItem(null)}
                style={{ padding: "4px 10px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-h)", cursor: "pointer" }}
              >
                ✕
              </button>
            </div>

            {loadedImages[lightboxItem.id] && (
              <img
                src={lightboxItem.imageUrl}
                alt={lightboxItem.title}
                style={{ width: "100%", maxHeight: "380px", objectFit: "contain", background: "#050811", borderRadius: "8px" }}
              />
            )}

            <h3 style={{ margin: 0, fontSize: "19px", color: "var(--text-h)" }}>
              {lightboxItem.title}
            </h3>

            <div style={{ fontSize: "12.5px", color: "var(--accent)", fontWeight: "bold" }}>
              📅 {lightboxItem.period} ({formatHistoricalYear(lightboxItem.year)}) • 📍 {lightboxItem.locationName}
            </div>

            <p style={{ margin: 0, fontSize: "14px", lineHeight: "1.65", color: "var(--text)" }}>
              {lightboxItem.description}
            </p>

            <div style={{ padding: "10px 12px", borderRadius: "8px", background: "var(--bg)", border: "1px solid var(--border)", fontSize: "12px", color: "var(--text-muted)" }}>
              <div><strong style={{ color: "var(--text-h)" }}>উৎস (Source):</strong> {lightboxItem.source}</div>
              <div><strong style={{ color: "var(--text-h)" }}>স্বত্ব ও স্বীকৃতি (Attribution):</strong> {lightboxItem.attribution} ({lightboxItem.license})</div>
              <div style={{ marginTop: "4px" }}>
                <strong style={{ color: "var(--accent)" }}>📚 একাডেমিক রেফারেন্স:</strong>{" "}
                {getSourcesByIds(lightboxItem.sourceIds).map((s) => s.title).join(" • ")}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}