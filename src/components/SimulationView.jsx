import { useEffect, useMemo, useState } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { runSpinCoatingSimulation } from "../simulator";

export default function SimulationView({ params }) {
  const result = useMemo(() => runSpinCoatingSimulation(params), [params]);
  const [frameIdx, setFrameIdx] = useState(0);
  const [playing, setPlaying] = useState(true);

  useEffect(() => {
    setFrameIdx(0);
  }, [result]);

  useEffect(() => {
    if (!playing) return;

    const id = setInterval(() => {
      setFrameIdx((prev) => (prev + 1) % result.framesNm.length);
    }, 120);

    return () => clearInterval(id);
  }, [playing, result]);

  const profileData = result.rMm.map((r, i) => ({
    r,
    h: result.framesNm[frameIdx][i],
  }));

  const avgData = result.times.map((t, i) => ({
    t,
    hAvg: result.avgThicknessNm[i],
  }));

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
        <MetricCard
          title="Final Avg Thickness"
          value={`${result.finalAvgThicknessNm.toFixed(1)} nm`}
        />
        <MetricCard
          title="Uniformity"
          value={`±${result.uniformityPercent.toFixed(2)} %`}
        />
        <MetricCard
          title="Edge Bead Height"
          value={`${result.edgeBeadHeightNm.toFixed(1)} nm`}
        />
        <MetricCard
          title="t_gel"
          value={result.tGel !== null ? `${result.tGel.toFixed(2)} s` : "Not reached"}
        />
      </div>

      <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            gap: 8,
            flexWrap: "wrap",
          }}
        >
          <h3 style={{ margin: 0 }}>Real-Time Radial Thickness h(r, t)</h3>
          <button onClick={() => setPlaying((p) => !p)} style={{ padding: "8px 12px" }}>
            {playing ? "Pause" : "Play"}
          </button>
        </div>

        <div style={{ marginTop: 12, marginBottom: 12 }}>
          <div style={{ marginBottom: 6 }}>
            Time: {result.times[frameIdx].toFixed(2)} s
          </div>
          <input
            type="range"
            min={0}
            max={result.framesNm.length - 1}
            value={frameIdx}
            onChange={(e) => setFrameIdx(Number(e.target.value))}
            style={{ width: "100%" }}
          />
        </div>

        <div style={{ width: "100%", height: 320 }}>
          <ResponsiveContainer>
            <LineChart data={profileData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="r"
                label={{ value: "Radius (mm)", position: "insideBottom", offset: -5 }}
              />
              <YAxis
                label={{ value: "Thickness (nm)", angle: -90, position: "insideLeft" }}
              />
              <Tooltip />
              <Legend />
              <Line type="monotone" dataKey="h" stroke="#2563eb" dot={false} name="h(r,t)" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
        <h3>Average Thickness vs Time</h3>
        <div style={{ width: "100%", height: 300 }}>
          <ResponsiveContainer>
            <LineChart data={avgData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis
                dataKey="t"
                label={{ value: "Time (s)", position: "insideBottom", offset: -5 }}
              />
              <YAxis
                label={{ value: "Avg Thickness (nm)", angle: -90, position: "insideLeft" }}
              />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="hAvg"
                stroke="#dc2626"
                dot={false}
                name="Average thickness"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

function MetricCard({ title, value }) {
  return (
    <div
      style={{
        minWidth: 180,
        padding: 16,
        border: "1px solid #ddd",
        borderRadius: 8,
        background: "#fafafa",
      }}
    >
      <div style={{ fontSize: 13, color: "#555" }}>{title}</div>
      <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{value}</div>
    </div>
  );
}
