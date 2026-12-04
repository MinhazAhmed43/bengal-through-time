import { useState, useMemo } from "react";
import { HISTORICAL_CITIES } from "../data/historicalCities";
import { HISTORICAL_EVENTS } from "../data/historicalEvents";
import { historicalTradeRoutes } from "../data/mapLayersData";
import { parseNaturalLanguageCommand } from "../utils/naturalLanguageExplorer";

const PORT_EVOLUTION_TIMELINE = [
  {
    port: "তাম্রলিপ্ত (তমলুক)",
    era: "প্রাচীন যুগ (৩০০ BCE – ৭০০ CE)",
    status: "প্রাচীন বাংলার প্রধান আন্তর্জাতিক সমুদ্রবন্দর",
    riverSystem: "রূপনারায়ণ ও বঙ্গোপসাগর মোহনা",
    peakYear: -200,
    coords: [22.29, 87.92],
  },
  {
    port: "সাতগাঁও (সপ্তগ্রাম)",
    era: "সুলতানি যুগ (১৩০০ – ১৫৭০ CE)",
    status: "দক্ষিণ-পশ্চিম বাংলার প্রধান রাজস্ব ও বাণিজ্য বন্দর",
    riverSystem: "সরস্বতী নদী (পলি জমে ভরাট হওয়ার পূর্ব পর্যন্ত)",
    peakYear: 1450,
    coords: [22.96, 88.38],
  },
  {
    port: "সোনারগাঁও",
    era: "সুলতানি ও বারো ভূঁইয়া যুগ (১৩০০ – ১৬১০ CE)",
    status: "পূর্ব বাংলার রাজধানী ও মসলিন বাণিজ্য কেন্দ্র",
    riverSystem: "মেঘনা, শীতলক্ষ্যা ও ব্রহ্মপুত্র সংযোগস্থল",
    peakYear: 1400,
    coords: [23.65, 90.60],
  },
  {
    port: "চট্টগ্রাম (পোর্তো গ্রান্দে)",
    era: "সুলতানি, পর্তুগিজ ও মুঘল যুগ (১৪০০ – বর্তমান)",
    status: "বঙ্গোপসাগরের পূর্ব উপকূলের গভীর সমুদ্রদ্বার",
    riverSystem: "কর্ণফুলী নদী মোহনা",
    peakYear: 1550,
    coords: [22.33, 91.81],
  },
  {
    port: "হুগলি বন্দর",
    era: "মুঘল ও ইউরোপীয় কুঠি যুগ (১৫৭৯ – ১৭৫০ CE)",
    status: "সাতগাঁওয়ের উত্তরসূরি ও ইউরোপীয় কোম্পানির প্রধান ঘাঁটি",
    riverSystem: "ভাগীরথী-হুগলি নদী",
    peakYear: 1651,
    coords: [22.90, 88.39],
  },
  {
    port: "ঢাকা (জাহাঙ্গীরনগর)",
    era: "মুঘল সুবা বাংলা (১৬১০ – ১৭০৪ CE)",
    status: "প্রাদেশিক রাজধানী ও বৈশ্বিক মসলিন রপ্তানি কেন্দ্র",
    riverSystem: "বুড়িগঙ্গা ও ধলেশ্বরী নদীপথ",
    peakYear: 1660,
    coords: [23.71, 90.40],
  },
  {
    port: "কলকাতা বন্দর",
    era: "ব্রিটিশ ঔপনিবেশিক যুগ (১৭৭২ – ১৯৪৭ CE)",
    status: "ব্রিটিশ ভারতের প্রশাসনিক ও সামুদ্রিক বাণিজ্য কেন্দ্র",
    riverSystem: "হুগলি নদীর পূর্ব তীর",
    peakYear: 1830,
    coords: [22.57, 88.36],
  },
];

const COMMODITY_MATRIX = [
  {
    commodity: "ঢাকাই মসলিন ও সূক্ষ্ম সুতিবস্ত্র",
    regions: ["ঢাকা", "সোনারগাঁও", "শীতলক্ষ্যা অববাহিকা"],
    exportPorts: ["হুগলি", "চট্টগ্রাম", "সাতগাঁও"],
    activePeriods: "প্রাচীন – ১৮শ শতাব্দী",
  },
  {
    commodity: "কাঁচা রেশম (Raw Silk)",
    regions: ["কাশিমবাজার", "মুর্শিদাবাদ", "মালদহ"],
    exportPorts: ["হুগলি", "চুঁচুড়া", "কলকাতা"],
    activePeriods: "১৭শ – ১৯শ শতাব্দী",
  },
  {
    commodity: "উদ্বৃত্ত চাল ও কৃষিজ পণ্য",
    regions: ["পূর্ব বাংলা ও গাঙ্গেয় বদ্বীপ"],
    exportPorts: ["চট্টগ্রাম", "সাতগাঁও", "বালেশ্বর"],
    activePeriods: "প্রাচীন – আধুনিক যুগ",
  },
  {
    commodity: "কাঁচা পাট, নীল ও চা",
    regions: ["নারায়ণগঞ্জ", "ময়মনসিংহ", "নদীয়া-যশোর", "সিলেট-দার্জিলিং"],
    exportPorts: ["কলকাতা বন্দর", "চট্টগ্রাম বন্দর"],
    activePeriods: "১৮শ – ২০শ শতাব্দী",
  },
];

const NL_EXAMPLE_COMMANDS = [
  "১৬৫০ সালের ঢাকা দেখাও",
  "সাতগাঁও ও হুগলির তুলনা করো",
  "ঐতিহাসিক সম্পর্ক নেটওয়ার্ক গ্রাফ খোলো",
  "তাম্রলিপ্তের ইতিহাস যাত্রা দেখাও",
];

export default function HistoricalAnalyticsModal({
  onClose,
  onExecuteNLAction,
}) {
  const [activeTab, setActiveTab] = useState("ports"); // "ports" | "commodities" | "events"
  const [nlInput, setNlInput] = useState("");
  const [nlFeedback, setNlFeedback] = useState(null);

  // যুগভিত্তিক নথিভুক্ত ঘটনার বণ্টন হিসাব
  const eventDistribution = useMemo(() => {
    const buckets = [
      { label: "প্রাচীন যুগ (BCE – ১২০৪ CE)", count: 0 },
      { label: "সুলতানি ও মুঘল যুগ (১২০৫ – ১৭৫৬ CE)", count: 0 },
      { label: "ঔপনিবেশিক যুগ (১৭৫৭ – ১৯৪৭ CE)", count: 0 },
      { label: "আধুনিক ও মুক্তিযুদ্ধ যুগ (১৯৪৮ – বর্তমান)", count: 0 },
    ];
    HISTORICAL_EVENTS.forEach((e) => {
      const y = e.startYear || 0;
      if (y <= 1204) buckets[0].count += 1;
      else if (y <= 1756) buckets[1].count += 1;
      else if (y <= 1947) buckets[2].count += 1;
      else buckets[3].count += 1;
    });
    const maxCount = Math.max(1, ...buckets.map((b) => b.count));
    return buckets.map((b) => ({
      ...b,
      pct: Math.round((b.count / maxCount) * 100),
    }));
  }, []);

  const handleRunCommand = (text) => {
    const cmdText = (text || nlInput).trim();
    if (!cmdText) return;
    const result = parseNaturalLanguageCommand(cmdText);
    if (result.status === "clarify") {
      setNlFeedback({ type: "warn", text: result.message });
    } else {
      setNlFeedback({ type: "ok", text: result.feedback });
      setTimeout(() => {
        if (onExecuteNLAction) onExecuteNLAction(result);
        onClose();
      }, 450);
    }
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
          maxWidth: "1160px",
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
          <div>
            <h2 style={{ margin: 0, fontSize: "18px", color: "var(--accent)" }}>
              📈 ঐতিহাসিক ডেটা ইন্টেলিজেন্স ও প্রাকৃতিক ভাষা অনুসন্ধান
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              বন্দরসমূহের বিবর্তন, পণ্য নেটওয়ার্ক বিশ্লেষণ এবং প্রাকৃতিক ভাষার কমান্ডে সরাসরি মানচিত্র নেভিগেশন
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

        {/* Stage 7: Natural Language Historical Exploration কমান্ড বার */}
        <div
          style={{
            padding: "12px 20px",
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            flexDirection: "column",
            gap: "8px",
          }}
        >
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleRunCommand(nlInput);
            }}
            style={{ display: "flex", gap: "8px" }}
          >
            <input
              type="text"
              placeholder="🧭 প্রাকৃতিক ভাষায় নির্দেশ দিন — যেমন: '১৬৫০ সালের ঢাকা দেখাও' বা 'সাতগাঁও ও হুগলির তুলনা করো'..."
              value={nlInput}
              onChange={(e) => setNlInput(e.target.value)}
              style={{
                flex: 1,
                padding: "9px 14px",
                borderRadius: "9px",
                border: "1px solid var(--accent-border)",
                background: "var(--bg)",
                color: "var(--text-h)",
                fontSize: "13px",
              }}
            />
            <button
              type="submit"
              style={{
                padding: "9px 16px",
                borderRadius: "9px",
                border: "none",
                background: "var(--accent)",
                color: "var(--bg)",
                fontWeight: "bold",
                fontSize: "12.5px",
                cursor: "pointer",
              }}
            >
              ⚡ নির্দেশ চালান
            </button>
          </form>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", alignItems: "center" }}>
            <span style={{ fontSize: "11px", color: "var(--text-muted)" }}>উদাহরণ:</span>
            {NL_EXAMPLE_COMMANDS.map((cmd, idx) => (
              <button
                key={idx}
                onClick={() => {
                  setNlInput(cmd);
                  handleRunCommand(cmd);
                }}
                style={{
                  padding: "3px 10px",
                  borderRadius: "12px",
                  border: "1px solid var(--border)",
                  background: "var(--bg)",
                  color: "var(--accent)",
                  fontSize: "11px",
                  cursor: "pointer",
                }}
              >
                {cmd}
              </button>
            ))}
          </div>

          {nlFeedback && (
            <div
              style={{
                fontSize: "12px",
                padding: "6px 10px",
                borderRadius: "6px",
                background: nlFeedback.type === "ok" ? "rgba(16, 185, 129, 0.14)" : "rgba(245, 158, 11, 0.14)",
                color: nlFeedback.type === "ok" ? "#6ee7b7" : "#fbbf24",
              }}
            >
              {nlFeedback.text}
            </div>
          )}
        </div>

        {/* অ্যানালিটিক্স ট্যাবসমূহ */}
        <div
          style={{
            padding: "9px 20px",
            background: "var(--bg)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            gap: "8px",
            flexWrap: "wrap",
          }}
        >
          {[
            { id: "ports", label: "⚓ বন্দরসমূহের ঐতিহাসিক বিবর্তন" },
            { id: "commodities", label: "📦 পণ্য ও বাণিজ্য নেটওয়ার্ক বিশ্লেষণ" },
            { id: "events", label: "📊 যুগভিত্তিক ঘটনা ও ডেটা কভারেজ" },
          ].map((tab) => {
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                style={{
                  padding: "6px 13px",
                  borderRadius: "8px",
                  border: active ? "1px solid var(--accent)" : "1px solid var(--border)",
                  background: active ? "var(--accent-bg)" : "var(--surface)",
                  color: active ? "var(--accent)" : "var(--text-h)",
                  fontWeight: "bold",
                  fontSize: "12px",
                  cursor: "pointer",
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* অ্যানালিটিক্স কন্টেন্ট */}
        <div style={{ flex: 1, overflowY: "auto", padding: "18px 22px", display: "flex", flexDirection: "column", gap: "14px" }}>
          {activeTab === "ports" && (
            <>
              <div style={{ fontSize: "13px", color: "var(--text-muted)" }}>
                কাল্পনিক স্কোরিং ছাড়াই প্রামাণিক ঐতিহাসিক কালানুক্রম অনুযায়ী বাংলার প্রধান সমুদ্র ও নদীবন্দরগুলোর রূপান্তর:
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                {PORT_EVOLUTION_TIMELINE.map((item, idx) => (
                  <div
                    key={idx}
                    style={{
                      padding: "13px 16px",
                      borderRadius: "10px",
                      background: "var(--bg)",
                      border: "1px solid var(--border)",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    <div>
                      <div style={{ fontSize: "11.5px", color: "var(--accent)", fontWeight: "bold" }}>
                        ⏳ {item.era}
                      </div>
                      <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "var(--text-h)", margin: "2px 0" }}>
                        {item.port}
                      </div>
                      <div style={{ fontSize: "12.5px", color: "var(--text)" }}>
                        {item.status} • <span style={{ color: "#7dd3fc" }}>🌊 {item.riverSystem}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        if (onExecuteNLAction) {
                          onExecuteNLAction({
                            actionType: "FOCUS_CITY",
                            city: {
                              name: item.port,
                              peakYear: item.peakYear,
                              activePeriods: item.era,
                              modernName: item.riverSystem,
                              summary: item.status,
                              coords: item.coords,
                            },
                            year: item.peakYear,
                          });
                        }
                        onClose();
                      }}
                      style={{
                        padding: "7px 12px",
                        borderRadius: "7px",
                        border: "none",
                        background: "var(--accent)",
                        color: "var(--bg)",
                        fontWeight: "bold",
                        fontSize: "12px",
                        cursor: "pointer",
                      }}
                    >
                      🗺️ মানচিত্রে দেখুন
                    </button>
                  </div>
                ))}
              </div>
            </>
          )}

          {activeTab === "commodities" && (
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: "14px" }}>
              {COMMODITY_MATRIX.map((c, idx) => (
                <div
                  key={idx}
                  style={{
                    padding: "15px",
                    borderRadius: "11px",
                    background: "var(--bg)",
                    border: "1px solid var(--border)",
                    display: "flex",
                    flexDirection: "column",
                    gap: "7px",
                  }}
                >
                  <div style={{ fontSize: "11px", color: "var(--accent)", fontWeight: "bold" }}>
                    ⏳ {c.activePeriods}
                  </div>
                  <div style={{ fontSize: "15.5px", fontWeight: "bold", color: "var(--text-h)" }}>
                    📦 {c.commodity}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "var(--text)" }}>
                    <strong>উৎপাদন অঞ্চল:</strong> {c.regions.join(", ")}
                  </div>
                  <div style={{ fontSize: "12.5px", color: "#6ee7b7" }}>
                    <strong>প্রধান রপ্তানি বন্দর:</strong> {c.exportPorts.join(", ")}
                  </div>
                </div>
              ))}
            </div>
          )}

          {activeTab === "events" && (
            <div style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(180px, 1fr))", gap: "10px" }}>
                <div style={{ padding: "14px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>মোট ঐতিহাসিক নগর ও বন্দর</div>
                  <div style={{ fontSize: "24px", fontWeight: "bold", color: "var(--accent)" }}>{HISTORICAL_CITIES.length}টি</div>
                </div>
                <div style={{ padding: "14px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>নথিভুক্ত ঐতিহাসিক ঘটনা</div>
                  <div style={{ fontSize: "24px", fontWeight: "bold", color: "#6ee7b7" }}>{HISTORICAL_EVENTS.length}টি</div>
                </div>
                <div style={{ padding: "14px", borderRadius: "10px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                  <div style={{ fontSize: "11.5px", color: "var(--text-muted)" }}>মানচিত্র বাণিজ্য রুট</div>
                  <div style={{ fontSize: "24px", fontWeight: "bold", color: "#7dd3fc" }}>{historicalTradeRoutes.length}টি</div>
                </div>
              </div>

              <div style={{ padding: "16px", borderRadius: "11px", background: "var(--bg)", border: "1px solid var(--border)" }}>
                <div style={{ fontSize: "13.5px", fontWeight: "bold", color: "var(--text-h)", marginBottom: "12px" }}>
                  যুগভিত্তিক নথিভুক্ত ঘটনার বণ্টন (Dataset Distribution):
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                  {eventDistribution.map((b, i) => (
                    <div key={i}>
                      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "12px", marginBottom: "4px" }}>
                        <span style={{ color: "var(--text-h)" }}>{b.label}</span>
                        <span style={{ color: "var(--accent)", fontWeight: "bold" }}>{b.count}টি ঘটনা</span>
                      </div>
                      <div style={{ height: "10px", borderRadius: "6px", background: "var(--surface)", overflow: "hidden" }}>
                        <div style={{ width: `${b.pct}%`, height: "100%", background: "var(--accent)" }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div style={{ fontSize: "11.5px", color: "var(--text-muted)", fontStyle: "italic" }}>
                ℹ️ গবেষণামূলক সতর্কতা: কোনো যুগে নথিভুক্ত ঘটনার সংখ্যা কম বা বেশি হওয়ার অর্থ এই নয় যে ওই যুগে ঐতিহাসিক ঘটনা কম ঘটেছে—এটি মূলত বর্তমান ডেটাসেটের কিউরেটেড কভারেজ নির্দেশ করে।
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}