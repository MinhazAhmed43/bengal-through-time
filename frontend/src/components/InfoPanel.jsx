import { useState, useMemo } from "react";
import { getActiveCapitalByYear } from "../data/administrativeHistory";
import { formatHistoricalYear } from "../utils/dateUtils";
import { historicalPorts, historicalSources } from "../data/mapLayersData";
import { getPortDetailsWithRelations } from "../utils/routeUtils";

export default function InfoPanel({
  currentMainEra,
  currentSubEra,
  selectedPlace,
  onSelectPlace,
  selectedJanapada,
  onSelectJanapada,
  onClearJanapada,
  onEditPlace,
  onDeletePlace,
  visibleJanapadas = [],
  showJanapadas = true,
  activeYear = -450,
  onFocusCoords,
  // Phase 3 Trade Props
  filteredRoutes = [],
  selectedRoute,
  onSelectRoute,
  onClearRoute,
  selectedPort,
  onSelectPort,
  onClearPort,
  routeFilters,
  setRouteFilters,
  onResetFilters,
}) {
  const [panelTab, setPanelTab] = useState("history"); // "history" | "trade"
  const activeCapital = getActiveCapitalByYear(activeYear);
  const safePlaces = currentSubEra?.places || [];

  // যদি ম্যাপ থেকে কোনো রুট বা বন্দর ক্লিক করা হয়, অটোমেটিক Trade ট্যাবে চলে যাবে
  const activeTab = selectedRoute || selectedPort ? "trade" : panelTab;

  const portDetails = useMemo(
    () => (selectedPort ? getPortDetailsWithRelations(selectedPort) : null),
    [selectedPort]
  );

  return (
    <aside style={{ width: "410px", background: "var(--bg-secondary)", padding: "16px", borderRight: "1px solid var(--border)", overflowY: "auto", display: "flex", flexDirection: "column", gap: "12px" }}>
      {/* টপ মোড সুইচার ট্যাব */}
      <div style={{ display: "flex", background: "var(--bg)", padding: "4px", borderRadius: "8px", border: "1px solid var(--border)", gap: "4px" }}>
        <button
          onClick={() => {
            if (onClearRoute) onClearRoute();
            if (onClearPort) onClearPort();
            setPanelTab("history");
          }}
          style={{
            flex: 1,
            padding: "7px 10px",
            borderRadius: "6px",
            border: "none",
            background: activeTab === "history" ? "var(--accent)" : "transparent",
            color: activeTab === "history" ? "var(--bg)" : "var(--text-h)",
            fontWeight: "bold",
            fontSize: "12px"
          }}
        >
          🏛️ ইতিহাস ও জনপদ
        </button>
        <button
          onClick={() => setPanelTab("trade")}
          style={{
            flex: 1,
            padding: "7px 10px",
            borderRadius: "6px",
            border: "none",
            background: activeTab === "trade" ? "var(--accent)" : "transparent",
            color: activeTab === "trade" ? "var(--bg)" : "var(--text-h)",
            fontWeight: "bold",
            fontSize: "12px"
          }}
        >
          🧭 বাণিজ্য নেটওয়ার্ক ({filteredRoutes.length})
        </button>
      </div>

      {/* ================== ট্যাব ১: ইতিহাস, রাজধানী ও জনপদ ================== */}
      {activeTab === "history" && (
        <>
          <div>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "6px" }}>
              <span style={{ fontSize: "11px", fontWeight: "bold", color: "var(--accent)" }}>
                {currentMainEra?.mainTitle}
              </span>
              <span style={{ fontSize: "11px", fontWeight: "bold", padding: "2px 8px", borderRadius: "10px", background: "var(--accent-bg)", color: "var(--accent)", border: "1px solid var(--accent-border)" }}>
                ⏳ {formatHistoricalYear(activeYear)}
              </span>
            </div>
            <h2 style={{ margin: "6px 0", fontSize: "18px", color: "var(--text-h)" }}>{currentSubEra?.subTitle}</h2>
            <p style={{ margin: 0, fontSize: "12.5px", color: "var(--text-muted)", lineHeight: "1.5" }}>{currentSubEra?.description}</p>
          </div>

          {activeCapital && (
            <div
              onClick={() => {
                if (onClearJanapada) onClearJanapada();
                if (onFocusCoords) onFocusCoords(activeCapital.coords);
              }}
              style={{
                background: "linear-gradient(135deg, rgba(220, 38, 38, 0.14), rgba(217, 119, 6, 0.14))",
                padding: "12px 14px",
                borderRadius: "var(--radius)",
                border: "1px solid rgba(245, 158, 11, 0.45)",
                cursor: "pointer"
              }}
            >
              <span style={{ fontSize: "11px", fontWeight: "bold", color: "#fbbf24" }}>
                👑 তৎকালীন প্রধান রাজধানী (ম্যাপে দেখতে ক্লিক করুন)
              </span>
              <div style={{ fontSize: "15px", fontWeight: "bold", color: "var(--text-h)", marginTop: "4px" }}>
                {activeCapital.city}
              </div>
              <div style={{ fontSize: "11.5px", color: "var(--text-muted)", marginTop: "2px" }}>
                🛡️ {activeCapital.regime} • {activeCapital.yearLabel}
              </div>
              <p style={{ margin: "6px 0 0 0", fontSize: "12px", color: "var(--text)", lineHeight: "1.45" }}>
                {activeCapital.reason}
              </p>
            </div>
          )}

          {selectedJanapada ? (
            <div style={{ background: "var(--surface)", padding: "15px", borderRadius: "var(--radius)", boxShadow: "var(--shadow)", borderLeft: `4px solid ${selectedJanapada.color}` }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                <span style={{ fontSize: "11px", color: selectedJanapada.color, fontWeight: "bold" }}>
                  🔶 {selectedJanapada.categoryLabel || "প্রাচীন জনপদ"}
                </span>
                <button
                  onClick={onClearJanapada}
                  style={{ padding: "2px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text)" }}
                >
                  ✕ বন্ধ করুন
                </button>
              </div>
              <h3 style={{ margin: "4px 0", fontSize: "17px", color: "var(--text-h)" }}>{selectedJanapada.name}</h3>
              <p style={{ margin: "6px 0", fontSize: "13px", color: "var(--text)", lineHeight: "1.6" }}>
                {selectedJanapada.description}
              </p>
              {selectedJanapada.boundaryNote && (
                <div style={{ fontSize: "11px", color: "var(--warning)", background: "rgba(230, 183, 92, 0.1)", padding: "7px 9px", borderRadius: "6px", borderLeft: "3px solid var(--warning)" }}>
                  ⚠️ {selectedJanapada.boundaryNote}
                </div>
              )}
            </div>
          ) : (
            selectedPlace && (
              <div style={{ background: "var(--surface)", padding: "15px", borderRadius: "var(--radius)", boxShadow: "var(--shadow)", borderLeft: "4px solid var(--accent)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
                  <span style={{ fontSize: "12px", color: "var(--accent)", fontWeight: "bold" }}>⏳ {selectedPlace.year}</span>
                  {selectedPlace.isCustom && (
                    <div style={{ display: "flex", gap: "6px" }}>
                      <button onClick={() => onEditPlace(selectedPlace)} style={{ padding: "3px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--accent-border)", background: "var(--accent-bg)", color: "var(--accent)", fontWeight: "bold" }}>✏️ এডিট</button>
                      <button onClick={() => onDeletePlace(selectedPlace.db_id)} style={{ padding: "3px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid rgba(229,115,115,0.4)", background: "rgba(229,115,115,0.12)", color: "var(--danger)", fontWeight: "bold" }}>🗑️ ডিলিট</button>
                    </div>
                  )}
                </div>
                <h3 style={{ margin: "4px 0", fontSize: "17px", color: "var(--text-h)" }}>{selectedPlace.name}</h3>
                <div style={{ fontSize: "12px", color: "var(--text-muted)", marginBottom: "8px" }}>
                  👑 <strong style={{ color: "var(--text)" }}>শাসক / প্রেক্ষাপট:</strong> {selectedPlace.ruler}
                </div>
                <p style={{ margin: 0, fontSize: "13px", color: "var(--text)", lineHeight: "1.6" }}>{selectedPlace.story}</p>
              </div>
            )
          )}

          {visibleJanapadas.length > 0 && showJanapadas && (
            <div style={{ background: "var(--surface)", padding: "12px", borderRadius: "var(--radius)", border: "1px solid var(--accent-border)" }}>
              <div style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)", marginBottom: "8px" }}>
                🔶 এই সময়ে সক্রিয় জনপদসমূহ ({visibleJanapadas.length}টি):
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px", fontSize: "11.5px" }}>
                {visibleJanapadas.map((j) => (
                  <button
                    key={j.id}
                    onClick={() => {
                      onSelectJanapada(j);
                      if (onFocusCoords && j.capitalCoords) onFocusCoords(j.capitalCoords);
                    }}
                    style={{ display: "flex", alignItems: "center", gap: "6px", padding: "6px 8px", borderRadius: "6px", border: "1px solid var(--border)", background: "transparent", textAlign: "left" }}
                  >
                    <span style={{ width: "10px", height: "10px", borderRadius: "3px", background: j.color }}></span>
                    <span style={{ color: "var(--text-h)" }}>{j.name.split(" ")[0]}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div>
            <h4 style={{ fontSize: "12px", color: "var(--text-muted)", margin: "0 0 8px 0" }}>
              এই পর্যায়ের ঐতিহাসিক স্থানসমূহ ({safePlaces.length}টি):
            </h4>
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              {safePlaces.map((place) => (
                <button
                  key={place.id}
                  onClick={() => {
                    if (onClearJanapada) onClearJanapada();
                    onSelectPlace(place);
                  }}
                  style={{
                    textAlign: "left",
                    padding: "10px 12px",
                    borderRadius: "8px",
                    border: selectedPlace?.id === place.id ? "1px solid var(--accent)" : "1px solid var(--border)",
                    background: selectedPlace?.id === place.id ? "var(--accent-bg)" : "var(--surface)"
                  }}
                >
                  <div style={{ fontWeight: "bold", fontSize: "13.5px", color: "var(--text-h)" }}>📍 {place.name}</div>
                  <div style={{ fontSize: "11.5px", color: "var(--text-muted)", marginTop: "3px" }}>{place.year} • {place.ruler}</div>
                </button>
              ))}
            </div>
          </div>
        </>
      )}

      {/* ================== ট্যাব ২: ঐতিহাসিক বাণিজ্য নেটওয়ার্ক এক্সপ্লোরার ================== */}
      {activeTab === "trade" && routeFilters && (
        <>
          {/* Combined Filters বক্স */}
          <div style={{ background: "var(--surface)", padding: "12px", borderRadius: "var(--radius)", border: "1px solid var(--border)", display: "flex", flexDirection: "column", gap: "8px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)" }}>🔍 বাণিজ্য রুট ফিল্টার</span>
              <button
                onClick={onResetFilters}
                style={{ padding: "2px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text)" }}
              >
                ↺ রিসেট ফিল্টার
              </button>
            </div>

            <label style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "11.5px", color: "var(--text-h)", cursor: "pointer" }}>
              <input
                type="checkbox"
                checked={routeFilters.useTimelineYear}
                onChange={(e) => setRouteFilters((f) => ({ ...f, useTimelineYear: e.target.checked }))}
              />
              <span>⏳ শুধুমাত্র নির্বাচিত সালের ({formatHistoricalYear(activeYear)}) সক্রিয় রুট দেখান</span>
            </label>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "6px" }}>
              <select
                value={routeFilters.routeType}
                onChange={(e) => setRouteFilters((f) => ({ ...f, routeType: e.target.value }))}
                style={{ padding: "6px", fontSize: "11.5px" }}
              >
                <option value="all">সব ধরনের পথ</option>
                <option value="maritime">🚢 সমুদ্রপথ (Maritime)</option>
                <option value="riverine">🚤 নদীপথ (Riverine)</option>
                <option value="overland">🐪 স্থলপথ (Overland)</option>
              </select>

              <select
                value={routeFilters.tradingPower}
                onChange={(e) => setRouteFilters((f) => ({ ...f, tradingPower: e.target.value }))}
                style={{ padding: "6px", fontSize: "11.5px" }}
              >
                <option value="all">সব বাণিজ্য শক্তি</option>
                <option value="মৌর্য">মৌর্য ও গুপ্ত</option>
                <option value="পাল">পাল সাম্রাজ্য</option>
                <option value="সালতানাত">বাংলা সালতানাত</option>
                <option value="মুঘল">মুঘল সাম্রাজ্য</option>
                <option value="পর্তুগিজ">পর্তুগিজ বণিক</option>
                <option value="ডাচ">ডাচ (VOC)</option>
                <option value="ইস্ট ইন্ডিয়া">ইংলিশ ইস্ট ইন্ডিয়া (EIC)</option>
              </select>

              <select
                value={routeFilters.commodity}
                onChange={(e) => setRouteFilters((f) => ({ ...f, commodity: e.target.value }))}
                style={{ padding: "6px", fontSize: "11.5px" }}
              >
                <option value="all">সব বাণিজ্যিক পণ্য</option>
                <option value="মসলিন">ঢাকাই মসলিন</option>
                <option value="রেশম">কাঁচা রেশম (Silk)</option>
                <option value="শোরা">শোরা (Saltpetre)</option>
                <option value="চাল">চাল ও চিনি</option>
                <option value="কড়ি">কড়ি মুদ্রা</option>
              </select>

              <select
                value={routeFilters.portName}
                onChange={(e) => setRouteFilters((f) => ({ ...f, portName: e.target.value }))}
                style={{ padding: "6px", fontSize: "11.5px" }}
              >
                <option value="all">সব বন্দর ও শহর</option>
                {historicalPorts.map((p) => (
                  <option key={p.id} value={p.name.split(" ")[0]}>{p.name}</option>
                ))}
              </select>
            </div>
          </div>

          {/* নির্বাচিত রুটের পূর্ণ ডিটেইলস প্যানেল */}
          {selectedRoute && (
            <div style={{ background: "var(--surface)", padding: "14px", borderRadius: "var(--radius)", borderLeft: "4px solid #38bdf8", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", fontWeight: "bold", color: "#38bdf8" }}>
                  {selectedRoute.categoryLabel} • {selectedRoute.confidenceClassification}
                </span>
                <button
                  onClick={onClearRoute}
                  style={{ padding: "2px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text)" }}
                >
                  ✕ তালিকা
                </button>
              </div>

              <h3 style={{ margin: 0, fontSize: "16px", color: "var(--text-h)" }}>{selectedRoute.name}</h3>
              <div style={{ fontSize: "11.5px", color: "var(--accent)" }}>
                ⏳ <strong>সময়কাল:</strong> {selectedRoute.periodLabel} | <strong>Evidence:</strong> {selectedRoute.confidence}
              </div>

              <div style={{ background: "var(--bg-secondary)", padding: "8px 10px", borderRadius: "6px", fontSize: "12px" }}>
                <div>🚩 <strong>প্রস্থান:</strong> {selectedRoute.origin}</div>
                <div style={{ marginTop: "3px" }}>🏁 <strong>গন্তব্য:</strong> {selectedRoute.destination}</div>
              </div>

              {selectedRoute.stops?.length > 0 && (
                <div style={{ fontSize: "12px" }}>
                  <strong>📍 গুরুত্বপূর্ণ বিরতি ও বন্দরসমূহ:</strong>
                  <ul style={{ margin: "4px 0 0 18px", padding: 0, color: "var(--text-muted)" }}>
                    {selectedRoute.stops.map((s, i) => (
                      <li key={i}><strong style={{ color: "var(--text-h)" }}>{s.name}:</strong> {s.role}</li>
                    ))}
                  </ul>
                </div>
              )}

              <p style={{ margin: 0, fontSize: "12.5px", color: "var(--text)", lineHeight: "1.55" }}>
                {selectedRoute.historicalBackground}
              </p>

              <div style={{ fontSize: "12px", color: "var(--text)" }}>
                <strong>📦 বাণিজ্যিক পণ্য:</strong> {selectedRoute.commodities?.join(", ")}
              </div>

              <div style={{ fontSize: "12px", color: "var(--text)" }}>
                <strong>🛡️ জড়িত শক্তি:</strong> {selectedRoute.tradingPowers?.join(", ")}
              </div>

              {selectedRoute.navigationInformation && (
                <div style={{ background: "rgba(56, 189, 248, 0.08)", padding: "8px 10px", borderRadius: "6px", borderLeft: "3px solid #38bdf8", fontSize: "11.5px" }}>
                  <div>🧭 <strong>মৌসুমি নেভিগেশন:</strong> {selectedRoute.navigationInformation.sailingSeason}</div>
                  <div style={{ marginTop: "3px" }}>⚠️ <strong>ঝুঁকি:</strong> {selectedRoute.navigationInformation.hazards}</div>
                </div>
              )}

              {selectedRoute.uncertaintyNote && (
                <div style={{ fontSize: "11px", color: "var(--warning)", background: "rgba(230, 183, 92, 0.1)", padding: "6px 8px", borderRadius: "5px" }}>
                  ℹ️ {selectedRoute.uncertaintyNote}
                </div>
              )}

              {selectedRoute.resolvedSources?.length > 0 && (
                <div style={{ fontSize: "11px", borderTop: "1px solid var(--border-light)", paddingTop: "6px", color: "var(--text-muted)" }}>
                  <strong style={{ color: "var(--text-h)" }}>📚 একাডেমিক সূত্রসমূহ:</strong>
                  <ul style={{ margin: "4px 0 0 16px", padding: 0 }}>
                    {selectedRoute.resolvedSources.map((src) => (
                      <li key={src.id}>
                        <a href={src.url} target="_blank" rel="noreferrer" style={{ color: "var(--accent)", textDecoration: "underline" }}>
                          {src.title} ({src.year})
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}

          {/* নির্বাচিত বন্দরের ডিটেইলস প্যানেল */}
          {!selectedRoute && portDetails && (
            <div style={{ background: "var(--surface)", padding: "14px", borderRadius: "var(--radius)", borderLeft: "4px solid #0ea5e9", display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: "11px", fontWeight: "bold", color: "#38bdf8" }}>⚓ ঐতিহাসিক বন্দর পরিচিতি</span>
                <button
                  onClick={onClearPort}
                  style={{ padding: "2px 8px", fontSize: "11px", borderRadius: "4px", border: "1px solid var(--border)", background: "var(--bg-secondary)", color: "var(--text)" }}
                >
                  ✕ বন্ধ
                </button>
              </div>
              <h3 style={{ margin: 0, fontSize: "16.5px", color: "var(--text-h)" }}>{portDetails.name}</h3>
              <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>
                🏷️ <strong>অন্যান্য ঐতিহাসিক নাম:</strong> {portDetails.altNames?.join(", ")}<br />
                ⏳ <strong>সক্রিয় সময়কাল:</strong> {portDetails.activePeriod}
              </div>
              <p style={{ margin: 0, fontSize: "12.5px", color: "var(--text)", lineHeight: "1.5" }}>{portDetails.importance}</p>

              {portDetails.derivedCommodities.length > 0 && (
                <div style={{ fontSize: "12px" }}>
                  <strong>📦 এই বন্দরের বাণিজ্য পণ্য:</strong> {portDetails.derivedCommodities.join(", ")}
                </div>
              )}

              {portDetails.relatedRoutes.length > 0 && (
                <div>
                  <div style={{ fontSize: "12px", fontWeight: "bold", marginBottom: "4px" }}>🧭 সংযুক্ত বাণিজ্য রুটসমূহ ({portDetails.relatedRoutes.length}টি):</div>
                  <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                    {portDetails.relatedRoutes.map((r) => (
                      <button
                        key={r.id}
                        onClick={() => {
                          onClearPort();
                          onSelectRoute(r);
                        }}
                        style={{ textAlign: "left", padding: "7px 9px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg-secondary)", fontSize: "11.5px", color: "var(--accent)" }}
                      >
                        → {r.name}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {portDetails.sources?.length > 0 && (
                <div style={{ fontSize: "11px", color: "var(--text-muted)", borderTop: "1px solid var(--border-light)", paddingTop: "6px" }}>
                  📚 <strong>সূত্র:</strong> {portDetails.sources.map((sid) => historicalSources[sid]?.title).filter(Boolean).join(" • ")}
                </div>
              )}
            </div>
          )}

          {/* সক্রিয় ও ফিল্টারকৃত রুটসমূহের তালিকা */}
          {!selectedRoute && !portDetails && (
            <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
              <div style={{ fontSize: "12px", color: "var(--text-muted)" }}>
                প্রদর্শিত বাণিজ্য রুট ({filteredRoutes.length}টি):
              </div>
              {filteredRoutes.length === 0 ? (
                <div style={{ padding: "14px", background: "var(--surface)", borderRadius: "8px", fontSize: "12.5px", color: "var(--text-muted)", textAlign: "center" }}>
                  এই ফিল্টার বা সালে কোনো বাণিজ্য রুট পাওয়া যায়নি। <strong>"শুধুমাত্র নির্বাচিত সালের সক্রিয় রুট দেখান"</strong> টিকটি তুলে দিলে সব যুগের রুট একসাথে দেখতে পাবেন।
                </div>
              ) : (
                filteredRoutes.map((route) => (
                  <button
                    key={route.id}
                    onClick={() => onSelectRoute(route)}
                    style={{
                      textAlign: "left",
                      padding: "10px 12px",
                      borderRadius: "8px",
                      border: "1px solid var(--border)",
                      background: "var(--surface)",
                      borderLeft: `4px solid ${route.routeType === "maritime" ? "#38bdf8" : route.routeType === "riverine" ? "#14b8a6" : "#f59e0b"}`
                    }}
                  >
                    <div style={{ fontSize: "10.5px", color: "var(--accent)", fontWeight: "bold" }}>
                      {route.categoryLabel} • {route.periodLabel}
                    </div>
                    <div style={{ fontWeight: "bold", fontSize: "13px", color: "var(--text-h)", marginTop: "2px" }}>
                      {route.name}
                    </div>
                    <div style={{ fontSize: "11px", color: "var(--text-muted)", marginTop: "3px" }}>
                      🚩 {route.origin.split("(")[0]} → 🏁 {route.destination.split("(")[0]}
                    </div>
                  </button>
                ))
              )}
            </div>
          )}
        </>
      )}
    </aside>
  );
}