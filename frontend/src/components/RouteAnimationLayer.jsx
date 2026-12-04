import { useState, useEffect, useMemo, useRef } from "react";
import { Polyline, Marker, Tooltip } from "react-leaflet";
import L from "leaflet";

function getVehicleEmoji(route) {
  if (!route) return "🚢";
  if (route.routeType === "maritime") return "🚢";
  if (route.routeType === "riverine") {
    return route.startYear >= 1840 && route.startYear < 1947 ? "⛴️" : "🚤";
  }
  // স্থলপথ (Overland): সাল অনুযায়ী বাহন পরিবর্তন
  if (route.startYear >= 1947) return "🚛"; // আধুনিক ট্রাক/গাড়ি
  if (route.startYear >= 1850) return "🚂"; // ব্রিটিশ রেল যুগ
  return "🐪"; // প্রাচীন ও মুঘল স্থল কাফেলা
}

function createVehicleIcon(emoji) {
  return L.divIcon({
    html: `<div style="font-size: 26px; filter: drop-shadow(0 2px 6px rgba(0,0,0,0.85)); transform: translate(-50%, -50%);">${emoji}</div>`,
    className: "custom-vehicle-marker",
    iconSize: [28, 28],
    iconAnchor: [0, 0],
  });
}

function interpolatePath(waypoints, progress) {
  if (!waypoints || waypoints.length === 0) return { currentPos: null, traveledCoords: [] };
  if (waypoints.length === 1 || progress <= 0) {
    return { currentPos: waypoints[0], traveledCoords: [waypoints[0]] };
  }
  if (progress >= 1) {
    return {
      currentPos: waypoints[waypoints.length - 1],
      traveledCoords: waypoints,
    };
  }

  const segmentLengths = [];
  let totalLength = 0;
  for (let i = 0; i < waypoints.length - 1; i++) {
    const [lat1, lng1] = waypoints[i];
    const [lat2, lng2] = waypoints[i + 1];
    const dist = Math.hypot(lat2 - lat1, lng2 - lng1);
    segmentLengths.push(dist);
    totalLength += dist;
  }

  if (totalLength === 0) {
    return { currentPos: waypoints[0], traveledCoords: [waypoints[0]] };
  }

  const targetDist = totalLength * progress;
  let accumulated = 0;
  const traveled = [waypoints[0]];

  for (let i = 0; i < segmentLengths.length; i++) {
    const segLen = segmentLengths[i];
    if (accumulated + segLen >= targetDist) {
      const ratio = segLen === 0 ? 0 : (targetDist - accumulated) / segLen;
      const [lat1, lng1] = waypoints[i];
      const [lat2, lng2] = waypoints[i + 1];
      const interpLat = lat1 + (lat2 - lat1) * ratio;
      const interpLng = lng1 + (lng2 - lng1) * ratio;
      const currentPos = [interpLat, interpLng];
      traveled.push(currentPos);
      return { currentPos, traveledCoords: traveled };
    }
    accumulated += segLen;
    traveled.push(waypoints[i + 1]);
  }

  return {
    currentPos: waypoints[waypoints.length - 1],
    traveledCoords: waypoints,
  };
}

export default function RouteAnimationLayer({ selectedRoute, onCloseAnimation }) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [speed, setSpeed] = useState(1);
  const reqRef = useRef(null);
  const lastTimeRef = useRef(null);

  useEffect(() => {
    setIsPlaying(false);
    setProgress(0);
    lastTimeRef.current = null;
    if (reqRef.current) cancelAnimationFrame(reqRef.current);
  }, [selectedRoute?.id]);

  useEffect(() => {
    if (!isPlaying) {
      lastTimeRef.current = null;
      return;
    }

    const animate = (timestamp) => {
      if (!lastTimeRef.current) lastTimeRef.current = timestamp;
      const deltaSeconds = (timestamp - lastTimeRef.current) / 1000;
      lastTimeRef.current = timestamp;

      setProgress((prev) => {
        const next = prev + deltaSeconds * 0.14 * speed;
        if (next >= 1) {
          setIsPlaying(false);
          return 1;
        }
        return next;
      });

      reqRef.current = requestAnimationFrame(animate);
    };

    reqRef.current = requestAnimationFrame(animate);
    return () => {
      if (reqRef.current) cancelAnimationFrame(reqRef.current);
    };
  }, [isPlaying, speed]);

  const vehicleEmoji = useMemo(() => getVehicleEmoji(selectedRoute), [selectedRoute]);
  const vehicleIcon = useMemo(() => createVehicleIcon(vehicleEmoji), [vehicleEmoji]);

  const { currentPos, traveledCoords } = useMemo(() => {
    if (!selectedRoute?.coords) return { currentPos: null, traveledCoords: [] };
    return interpolatePath(selectedRoute.coords, progress);
  }, [selectedRoute, progress]);

  if (!selectedRoute || !selectedRoute.coords || selectedRoute.coords.length < 2) {
    return null;
  }

  const isApprox = selectedRoute.geometryType !== "documented-corridor";

  return (
    <>
      {progress > 0 && traveledCoords.length >= 2 && (
        <Polyline
          positions={traveledCoords}
          pathOptions={{
            color: "#facc15",
            weight: 6,
            opacity: 0.95,
          }}
        />
      )}

      {currentPos && vehicleIcon && (
        <Marker position={currentPos} icon={vehicleIcon} zIndexOffset={2000}>
          <Tooltip direction="top" offset={[0, -14]}>
            {selectedRoute.name} ({Math.round(progress * 100)}%)
          </Tooltip>
        </Marker>
      )}

      {/* ওপরে মাঝখানে ভাসমান অ্যানিমেশন কন্ট্রোল বার (বন্ধ করার X বাটনসহ) */}
     {/* নিচে মাঝখানে স্লিম অ্যানিমেশন কন্ট্রোল বার */}
      <div
        style={{
          position: "absolute",
          bottom: "14px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 1200,
          background: "rgba(15, 23, 42, 0.94)",
          backdropFilter: "blur(8px)",
          border: "1px solid var(--accent)",
          borderRadius: "10px",
          padding: "7px 12px",
          boxShadow: "0 6px 20px rgba(0,0,0,0.6)",
          display: "flex",
          flexDirection: "column",
          gap: "4px",
          width: "310px",
          maxWidth: "85vw",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px" }}>
          <span style={{ fontSize: "12px", fontWeight: "bold", color: "var(--accent)" }}>
            {vehicleEmoji} {selectedRoute.routeType === "maritime" ? "সমুদ্রযাত্রা" : selectedRoute.routeType === "riverine" ? "নদীযাত্রা" : "স্থলযাত্রা"} অ্যানিমেশন
          </span>

          <div style={{ display: "flex", gap: "5px", alignItems: "center" }}>
            {!isPlaying ? (
              <button
                onClick={() => {
                  if (progress >= 1) setProgress(0);
                  setIsPlaying(true);
                }}
                style={{ padding: "4px 10px", borderRadius: "6px", border: "none", background: "var(--success)", color: "var(--bg)", fontWeight: "bold", fontSize: "11.5px", cursor: "pointer" }}
              >
                {progress > 0 && progress < 1 ? "▶ Resume" : "▶ Play"}
              </button>
            ) : (
              <button
                onClick={() => setIsPlaying(false)}
                style={{ padding: "4px 10px", borderRadius: "6px", border: "none", background: "#f59e0b", color: "#0f172a", fontWeight: "bold", fontSize: "11.5px", cursor: "pointer" }}
              >
                ⏸ Pause
              </button>
            )}

            <button
              onClick={() => {
                setIsPlaying(false);
                setProgress(0);
              }}
              style={{ padding: "4px 8px", borderRadius: "6px", border: "1px solid var(--border)", background: "var(--surface)", color: "var(--text-h)", fontSize: "11.5px", cursor: "pointer" }}
            >
              ↺ Replay
            </button>

            <button
              onClick={() => {
                setIsPlaying(false);
                setProgress(0);
                if (onCloseAnimation) onCloseAnimation();
              }}
              title="অ্যানিমেশন বন্ধ করুন"
              style={{ padding: "4px 8px", borderRadius: "6px", border: "1px solid rgba(239,68,68,0.5)", background: "rgba(239,68,68,0.18)", color: "#fca5a5", fontWeight: "bold", fontSize: "11.5px", cursor: "pointer" }}
            >
              ✕
            </button>
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <input
            type="range"
            min="0"
            max="1"
            step="0.01"
            value={progress}
            onChange={(e) => {
              setIsPlaying(false);
              setProgress(parseFloat(e.target.value));
            }}
            style={{ flex: 1, accentColor: "#facc15", cursor: "pointer" }}
          />
          <div style={{ display: "flex", gap: "3px" }}>
            {[
              { val: 0.5, label: "Slow" },
              { val: 1, label: "1x" },
              { val: 2, label: "Fast" },
            ].map((s) => (
              <button
                key={s.val}
                onClick={() => setSpeed(s.val)}
                style={{
                  padding: "2px 6px",
                  borderRadius: "4px",
                  border: speed === s.val ? "1px solid var(--accent)" : "1px solid var(--border)",
                  background: speed === s.val ? "var(--accent-bg)" : "transparent",
                  color: speed === s.val ? "var(--accent)" : "var(--text-muted)",
                  fontSize: "10.5px",
                  cursor: "pointer"
                }}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>

        {isApprox && (
          <div style={{ fontSize: "10.5px", color: "var(--warning)" }}>
            ℹ️ এটি ঐতিহাসিকভাবে সমর্থিত আনুমানিক করিডোরের দৃষ্টান্তমূলক অ্যানিমেশন।
          </div>
        )}
      </div>
    </>
  );
}