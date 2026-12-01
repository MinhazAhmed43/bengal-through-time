export default function Timeline({
  eras,
  mainEraIdx,
  subEraIdx,
  currentMainEra,
  onMainEraChange,
  onSubEraChange,
}) {
  return (
    <footer style={{ background: "var(--bg)", borderTop: "1px solid var(--border)", display: "flex", flexDirection: "column" }}>
      <div style={{ background: "var(--bg-secondary)", padding: "8px 20px", display: "flex", alignItems: "center", justifyContent: "center", gap: "8px", flexWrap: "wrap", borderBottom: "1px solid var(--border)" }}>
        <span style={{ color: "var(--accent)", fontSize: "12px", fontWeight: "bold" }}>↳ উপ-যুগ:</span>
        {currentMainEra.subEras.map((sub, idx) => {
          const isSubActive = subEraIdx === idx;
          return (
            <button
              key={sub.id}
              onClick={() => onSubEraChange(idx)}
              style={{
                padding: "5px 14px",
                borderRadius: "15px",
                border: isSubActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                fontSize: "12.5px",
                fontWeight: isSubActive ? "bold" : "normal",
                background: isSubActive ? "var(--accent-bg)" : "var(--surface)",
                color: isSubActive ? "var(--accent)" : "var(--text)"
              }}
            >
              {sub.subTitle}
            </button>
          );
        })}
      </div>

      <div style={{ padding: "10px 20px", overflowX: "auto" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px", minWidth: "max-content", margin: "0 auto" }}>
          {eras.map((mEra, index) => {
            const isMainActive = mainEraIdx === index;
            return (
              <button
                key={mEra.id}
                onClick={() => onMainEraChange(index)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: isMainActive ? "1px solid var(--accent)" : "1px solid var(--border)",
                  fontWeight: "bold",
                  fontSize: "13px",
                  background: isMainActive ? "var(--accent)" : "var(--surface)",
                  color: isMainActive ? "var(--bg)" : "var(--text-h)"
                }}
              >
                {mEra.mainTitle}
              </button>
            );
          })}
        </div>
      </div>
    </footer>
  );
}