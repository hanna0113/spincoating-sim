import { useState } from "react";
import Controls from "./components/Controls";
import SimulationView from "./components/SimulationView";
import ValidationView from "./components/ValidationView";
import ChallengeView from "./components/ChallengeView";

export default function App() {
  const [tab, setTab] = useState("simulation");

  const [params, setParams] = useState({
    rpm: 3000,
    eta0: 0.1,
    h0Nm: 2000,
    ENmPerSec: 15,
    radiusMm: 150,
    rho: 1000,
    beta: 0.035,
    tFinal: 60,
    dt: 0.01,
    nr: 80,
    edgeBeadAmpNm: 120,
    edgeBeadSigmaMm: 8,
    gelRatio: 100,
  });

  return (
    <div
      style={{
        maxWidth: 1400,
        margin: "0 auto",
        padding: 24,
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h1>Spin Coating Thin-Film Simulator</h1>
      <p>
        EBP + Meyerhofer-inspired reduced-order radial simulator with animation,
        validation, and challenge mode.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "340px 1fr",
          gap: 20,
          alignItems: "start",
        }}
      >
        <Controls params={params} setParams={setParams} />

        <div>
          <div style={{ display: "flex", gap: 8, marginBottom: 16, flexWrap: "wrap" }}>
            <TabButton
              active={tab === "simulation"}
              onClick={() => setTab("simulation")}
            >
              Simulation
            </TabButton>

            <TabButton
              active={tab === "validation"}
              onClick={() => setTab("validation")}
            >
              Validation
            </TabButton>

            <TabButton
              active={tab === "challenge"}
              onClick={() => setTab("challenge")}
            >
              Challenge Mode
            </TabButton>
          </div>

          {tab === "simulation" && <SimulationView params={params} />}
          {tab === "validation" && <ValidationView params={params} />}
          {tab === "challenge" && <ChallengeView params={params} />}
        </div>
      </div>
    </div>
  );
}

function TabButton({ active, onClick, children }) {
  return (
    <button
      onClick={onClick}
      style={{
        padding: "10px 16px",
        borderRadius: 8,
        border: active ? "2px solid #2563eb" : "1px solid #ccc",
        background: active ? "#eff6ff" : "#fff",
        cursor: "pointer",
        fontWeight: 600,
      }}
    >
      {children}
    </button>
  );
}
