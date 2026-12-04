import { useState, useMemo } from "react";
import {
  KNOWLEDGE_GRAPH_NODES,
  KNOWLEDGE_GRAPH_EDGES,
  GRAPH_ENTITY_TYPES,
} from "../data/knowledgeGraphData";
import { getSourcesByIds } from "../data/historicalSources";

const INITIAL_VISIBLE_IDS = [
  "dhaka",
  "satgaon",
  "hugli",
  "calcutta",
  "sonargaon",
  "chittagong",
  "tamralipta",
  "muslin",
  "saraswati_river",
  "mughal_bengal",
  "bengal_sultanate",
  "eic_british",
];

export default function KnowledgeGraphModal({
  onClose,
  onNavigateToEntityOnMap,
}) {
  const [visibleNodeIds, setVisibleNodeIds] = useState(INITIAL_VISIBLE_IDS);
  const [selectedNodeId, setSelectedNodeId] = useState("dhaka");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [zoom, setZoom] = useState(1);

  const selectedNode = useMemo(
    () =>
      KNOWLEDGE_GRAPH_NODES.find((n) => n.id === selectedNodeId) ||
      KNOWLEDGE_GRAPH_NODES[0],
    [selectedNodeId]
  );

  // নির্বাচিত নোডের সব সংযুক্ত সম্পর্ক (Edges)
  const connectedEdges = useMemo(() => {
    return KNOWLEDGE_GRAPH_EDGES.filter(
      (e) => e.sourceId === selectedNode.id || e.targetId === selectedNode.id
    ).map((edge) => {
      const otherId =
        edge.sourceId === selectedNode.id ? edge.targetId : edge.sourceId;
      const otherNode = KNOWLEDGE_GRAPH_NODES.find((n) => n.id === otherId);
      return { ...edge, otherNode };
    });
  }, [selectedNode]);

  // দৃশ্যমান নোডসমূহ ও তাদের বৃত্তাকার অবস্থান হিসাব
  const displayedNodes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = KNOWLEDGE_GRAPH_NODES.filter((n) => {
      const inVisible = q ? true : visibleNodeIds.includes(n.id);
      const matchesCat =
        categoryFilter === "all" || n.entityType === categoryFilter;
      const matchesSearch =
        !q ||
        n.label.toLowerCase().includes(q) ||
        n.description.toLowerCase().includes(q);
      return inVisible && matchesCat && matchesSearch;
    });

    const centerX = 370;
    const centerY = 250;
    const radius = Math.min(205, 130 + filtered.length * 4);

    return filtered.map((node, index) => {
      if (node.id === selectedNode.id) {
        return { ...node, x: centerX, y: centerY };
      }
      const angle = (2 * Math.PI * index) / Math.max(1, filtered.length);
      return {
        ...node,
        x: centerX + radius * Math.cos(angle),
        y: centerY + radius * Math.sin(angle),
      };
    });
  }, [visibleNodeIds, categoryFilter, searchQuery, selectedNode]);

  const displayedEdges = useMemo(() => {
    const nodeMap = new Map(displayedNodes.map((n) => [n.id, n]));
    return KNOWLEDGE_GRAPH_EDGES.filter(
      (e) => nodeMap.has(e.sourceId) && nodeMap.has(e.targetId)
    ).map((e) => ({
      ...e,
      from: nodeMap.get(e.sourceId),
      to: nodeMap.get(e.targetId),
      isHighlighted:
        e.sourceId === selectedNode.id || e.targetId === selectedNode.id,
    }));
  }, [displayedNodes, selectedNode]);

  const handleSelectAndExpandNode = (nodeId) => {
    setSelectedNodeId(nodeId);
    // প্রগ্রেসিভ এক্সপ্যানশন: ওই নোডের সাথে যুক্ত সব নোড দৃশ্যমান করা
    const neighbors = KNOWLEDGE_GRAPH_EDGES.filter(
      (e) => e.sourceId === nodeId || e.targetId === nodeId
    ).map((e) => (e.sourceId === nodeId ? e.targetId : e.sourceId));

    setVisibleNodeIds((prev) => Array.from(new Set([...prev, nodeId, ...neighbors])));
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
          maxWidth: "1180px",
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
              🕸️ ঐতিহাসিক সম্পর্ক নেটওয়ার্ক (Historical Knowledge Graph)
            </h2>
            <div style={{ fontSize: "12px", color: "var(--text-muted)", marginTop: "2px" }}>
              যেকোনো নোডে ক্লিক করে তার সাথে যুক্ত নদী, রাজবংশ, বন্দর ও বাণিজ্যিক পণ্যের সম্পর্ক প্রসারিত করুন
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

        {/* ফিল্টার ও কন্ট্রোল বার */}
        <div
          style={{
            padding: "10px 20px",
            background: "var(--surface)",
            borderBottom: "1px solid var(--border)",
            display: "flex",
            flexWrap: "wrap",
            gap: "8px",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
            <button
              onClick={() => setCategoryFilter("all")}
              style={{
                padding: "4px 11px",
                borderRadius: "14px",
                border: categoryFilter === "all" ? "1px solid var(--accent)" : "1px solid var(--border)",
                background: categoryFilter === "all" ? "var(--accent)" : "var(--bg)",
                color: categoryFilter === "all" ? "var(--bg)" : "var(--text-h)",
                fontSize: "11.5px",
                fontWeight: "bold",
                cursor: "pointer",
              }}
            >
              সব ক্যাটাগরি
            </button>
            {Object.entries(GRAPH_ENTITY_TYPES).map(([key, meta]) => {
              const active = categoryFilter === key;
              return (
                <button
                  key={key}
                  onClick={() => setCategoryFilter(key)}
                  style={{
                    padding: "4px 11px",
                    borderRadius: "14px",
                    border: active ? `1.5px solid ${meta.color}` : "1px solid var(--border)",
                    background: active ? "var(--accent-bg)" : "var(--bg)",
                    color: active ? meta.color : "var(--text-h)",
                    fontSize: "11.5px",
                    fontWeight: "bold",
                    cursor: "pointer",
                  }}
                >
                  {meta.icon} {meta.label}
                </button>
              );
            })}
          </div>

          <div style={{ display: "flex", gap: "6px", alignItems: "center" }}>
            <input
              type="text"
              placeholder="🔍 নোড খুঁজুন..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{
                padding: "5px 10px",
                borderRadius: "7px",
                border: "1px solid var(--border)",
                background: "var(--bg)",
                color: "var(--text-h)",
                fontSize: "12px",
                width: "160px",
              }}
            />
            <button
              onClick={() => setZoom((z) => Math.min(1.4, +(z + 0.15).toFixed(2)))}
              style={{ padding: "4px 9px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-h)", cursor: "pointer" }}
            >
              +
            </button>
            <button
              onClick={() => setZoom((z) => Math.max(0.7, +(z - 0.15).toFixed(2)))}
              style={{ padding: "4px 9px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--text-h)", cursor: "pointer" }}
            >
              -
            </button>
            <button
              onClick={() => {
                setVisibleNodeIds(INITIAL_VISIBLE_IDS);
                setCategoryFilter("all");
                setSearchQuery("");
                setZoom(1);
              }}
              style={{ padding: "4px 9px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--bg)", color: "var(--accent)", fontSize: "11.5px", cursor: "pointer" }}
            >
              রিসেট
            </button>
          </div>
        </div>

        {/* মূল বডি: বামে SVG গ্রাফ ক্যানভাস, ডানে নির্বাচিত নোড ও সম্পর্কের ব্যাখ্যা */}
        <div
          style={{
            flex: 1,
            display: "grid",
            gridTemplateColumns: "1fr minmax(320px, 36%)",
            overflow: "hidden",
          }}
        >
          {/* SVG গ্রাফ ভিজ্যুয়ালাইজেশন */}
          <div style={{ background: "#070b14", position: "relative", overflow: "auto", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <svg
              width="740"
              height="500"
              viewBox="0 0 740 500"
              style={{ transform: `scale(${zoom})`, transformOrigin: "center", transition: "transform 0.2s ease" }}
            >
              {/* সংযোগ রেখাসমূহ */}
              {displayedEdges.map((edge, idx) => {
                const midX = (edge.from.x + edge.to.x) / 2;
                const midY = (edge.from.y + edge.to.y) / 2;
                return (
                  <g key={idx}>
                    <line
                      x1={edge.from.x}
                      y1={edge.from.y}
                      x2={edge.to.x}
                      y2={edge.to.y}
                      stroke={edge.isHighlighted ? "#f59e0b" : "#334155"}
                      strokeWidth={edge.isHighlighted ? 2.4 : 1.2}
                      strokeDasharray={edge.isHighlighted ? "none" : "4 3"}
                    />
                    {edge.isHighlighted && (
                      <text
                        x={midX}
                        y={midY - 5}
                        fill="#fde68a"
                        fontSize="10"
                        textAnchor="middle"
                        style={{ pointerEvents: "none", fontWeight: "bold" }}
                      >
                        {edge.relationshipType}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* নোডসমূহ */}
              {displayedNodes.map((node) => {
                const meta = GRAPH_ENTITY_TYPES[node.entityType] || GRAPH_ENTITY_TYPES.city;
                const isSelected = node.id === selectedNode.id;
                return (
                  <g
                    key={node.id}
                    onClick={() => handleSelectAndExpandNode(node.id)}
                    style={{ cursor: "pointer" }}
                  >
                    <circle
                      cx={node.x}
                      cy={node.y}
                      r={isSelected ? 26 : 19}
                      fill={isSelected ? meta.color : "#0f172a"}
                      stroke={meta.color}
                      strokeWidth={isSelected ? 3.5 : 2}
                    />
                    <text
                      x={node.x}
                      y={node.y + 5}
                      textAnchor="middle"
                      fontSize={isSelected ? "16" : "13"}
                    >
                      {meta.icon}
                    </text>
                    <text
                      x={node.x}
                      y={node.y + (isSelected ? 40 : 32)}
                      textAnchor="middle"
                      fill={isSelected ? "#ffffff" : "#cbd5e1"}
                      fontSize={isSelected ? "12" : "10.5"}
                      fontWeight={isSelected ? "bold" : "normal"}
                    >
                      {node.label}
                    </text>
                  </g>
                );
              })}
            </svg>
          </div>

          {/* ডান কলাম: নোড প্রোফাইল ও প্রামাণিক সম্পর্কের ব্যাখ্যা */}
          <div style={{ borderLeft: "1px solid var(--border)", overflowY: "auto", padding: "18px", display: "flex", flexDirection: "column", gap: "14px", background: "var(--bg)" }}>
            <div>
              <span
                style={{
                  fontSize: "11px",
                  fontWeight: "bold",
                  padding: "3px 9px",
                  borderRadius: "12px",
                  background: "var(--surface)",
                  color: GRAPH_ENTITY_TYPES[selectedNode.entityType]?.color || "var(--accent)",
                }}
              >
                {GRAPH_ENTITY_TYPES[selectedNode.entityType]?.icon}{" "}
                {GRAPH_ENTITY_TYPES[selectedNode.entityType]?.label}
              </span>
              <h3 style={{ margin: "8px 0 4px 0", fontSize: "19px", color: "var(--text-h)" }}>
                {selectedNode.label}
              </h3>
              <div style={{ fontSize: "12px", color: "var(--accent)", fontWeight: "bold" }}>
                ⏳ {selectedNode.period}
              </div>
            </div>

            <p style={{ margin: 0, fontSize: "13.5px", lineHeight: "1.6", color: "var(--text)" }}>
              {selectedNode.description}
            </p>

            {selectedNode.coords && (
              <button
                onClick={() => {
                  if (onNavigateToEntityOnMap) onNavigateToEntityOnMap(selectedNode);
                  onClose();
                }}
                style={{
                  padding: "8px 14px",
                  borderRadius: "8px",
                  border: "none",
                  background: "var(--accent)",
                  color: "var(--bg)",
                  fontWeight: "bold",
                  fontSize: "12.5px",
                  cursor: "pointer",
                }}
              >
                🗺️ মূল মানচিত্রে {selectedNode.label} দেখুন
              </button>
            )}

            <div style={{ borderTop: "1px solid var(--border)", paddingTop: "12px" }}>
              <div style={{ fontSize: "13px", fontWeight: "bold", color: "var(--accent)", marginBottom: "8px" }}>
                🔗 প্রামাণিক ঐতিহাসিক সংযোগসমূহ ({connectedEdges.length}টি):
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: "9px" }}>
                {connectedEdges.map((edge, i) => {
                  const sources = getSourcesByIds(edge.sourceIds);
                  return (
                    <div
                      key={i}
                      onClick={() => edge.otherNode && handleSelectAndExpandNode(edge.otherNode.id)}
                      style={{
                        padding: "10px 12px",
                        borderRadius: "9px",
                        background: "var(--bg-secondary)",
                        border: "1px solid var(--border)",
                        cursor: "pointer",
                      }}
                    >
                      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                        <strong style={{ fontSize: "13px", color: "var(--text-h)" }}>
                          ➔ {edge.otherNode?.label}
                        </strong>
                        <span style={{ fontSize: "10.5px", color: "var(--success)", fontWeight: "bold" }}>
                          ✓ {edge.confidence}
                        </span>
                      </div>
                      <div style={{ fontSize: "11.5px", color: "var(--accent)", fontWeight: "bold", marginBottom: "3px" }}>
                        সম্পর্ক: {edge.relationshipType}
                      </div>
                      <div style={{ fontSize: "12px", color: "var(--text)", lineHeight: "1.5" }}>
                        {edge.description}
                      </div>
                      {sources.length > 0 && (
                        <div style={{ fontSize: "10.5px", color: "var(--text-muted)", marginTop: "4px" }}>
                          📚 সূত্র: {sources.map((s) => s.title).join(", ")}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}