function NumberInput({ label, value, step, min, max, onChange }) {
  return (
    <label style={{ display: "block", marginBottom: 12 }}>
      <div style={{ fontWeight: 600, marginBottom: 4 }}>{label}</div>
      <input
        type="number"
        value={value}
        step={step}
        min={min}
        max={max}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{ width: "100%", padding: 8, boxSizing: "border-box" }}
      />
    </label>
  );
}

export default function Controls({ params, setParams }) {
  return (
    <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
      <h3>Process Inputs</h3>

      <NumberInput
        label="Spin Speed (rpm)"
        value={params.rpm}
        step={100}
        min={100}
        max={10000}
        onChange={(v) => setParams((p) => ({ ...p, rpm: v }))}
      />

      <NumberInput
        label="Initial Viscosity η0 (Pa·s)"
        value={params.eta0}
        step={0.01}
        min={0.001}
        max={5}
        onChange={(v) => setParams((p) => ({ ...p, eta0: v }))}
      />

      <NumberInput
        label="Initial Thickness h0 (nm)"
        value={params.h0Nm}
        step={50}
        min={10}
        max={10000}
        onChange={(v) => setParams((p) => ({ ...p, h0Nm: v }))}
      />

      <NumberInput
        label="Evaporation Rate E (nm/s)"
        value={params.ENmPerSec}
        step={1}
        min={0}
        max={200}
        onChange={(v) => setParams((p) => ({ ...p, ENmPerSec: v }))}
      />

      <NumberInput
        label="Wafer Radius R (mm)"
        value={params.radiusMm}
        step={5}
        min={25}
        max={200}
        onChange={(v) => setParams((p) => ({ ...p, radiusMm: v }))}
      />

      <NumberInput
        label="Viscosity Growth β (1/s)"
        value={params.beta}
        step={0.005}
        min={0}
        max={1}
        onChange={(v) => setParams((p) => ({ ...p, beta: v }))}
      />

      <NumberInput
        label="Simulation Time (s)"
        value={params.tFinal}
        step={1}
        min={1}
        max={300}
        onChange={(v) => setParams((p) => ({ ...p, tFinal: v }))}
      />

      <NumberInput
        label="Time Step dt (s)"
        value={params.dt}
        step={0.001}
        min={0.001}
        max={0.1}
        onChange={(v) => setParams((p) => ({ ...p, dt: v }))}
      />

      <NumberInput
        label="Radial Grid Points"
        value={params.nr}
        step={1}
        min={20}
        max={300}
        onChange={(v) => setParams((p) => ({ ...p, nr: v }))}
      />

      <NumberInput
        label="Initial Edge Bead Amplitude (nm)"
        value={params.edgeBeadAmpNm}
        step={10}
        min={0}
        max={1000}
        onChange={(v) => setParams((p) => ({ ...p, edgeBeadAmpNm: v }))}
      />

      <NumberInput
        label="Edge Bead Width σ (mm)"
        value={params.edgeBeadSigmaMm}
        step={1}
        min={1}
        max={50}
        onChange={(v) => setParams((p) => ({ ...p, edgeBeadSigmaMm: v }))}
      />

      <NumberInput
        label="Gel Threshold Ratio η/η0"
        value={params.gelRatio}
        step={10}
        min={2}
        max={1000}
        onChange={(v) => setParams((p) => ({ ...p, gelRatio: v }))}
      />
    </div>
  );
}
