import { useMemo } from "react";
import { sweepDesignSpace } from "../simulator";

export default function ChallengeView({ params }) {
  const rows = useMemo(() => sweepDesignSpace(params), [params]);

  return (
    <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
      <h3>Challenge Mode: Find (ω, η0) for ±2% Uniformity</h3>
      <p>
        The table below sweeps selected spin speeds and initial viscosities.
        A row passes when the predicted final radial uniformity is within ±2%.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse" }}>
          <thead>
            <tr>
              {[
                "rpm",
                "η0 (Pa·s)",
                "Final Thickness (nm)",
                "Uniformity (%)",
                "t_gel (s)",
                "Pass",
              ].map((h) => (
                <th
                  key={h}
                  style={{
                    borderBottom: "1px solid #ccc",
                    textAlign: "left",
                    padding: 8,
                    background: "#f8f8f8",
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, idx) => (
              <tr key={idx} style={{ background: row.pass ? "#ecfdf5" : "#fef2f2" }}>
                <td style={{ padding: 8 }}>{row.rpm}</td>
                <td style={{ padding: 8 }}>{row.eta0.toFixed(3)}</td>
                <td style={{ padding: 8 }}>{row.finalThicknessNm.toFixed(1)}</td>
                <td style={{ padding: 8 }}>±{row.uniformityPercent.toFixed(2)}</td>
                <td style={{ padding: 8 }}>
                  {row.tGel !== null ? row.tGel.toFixed(2) : "Not reached"}
                </td>
                <td style={{ padding: 8, fontWeight: 700 }}>
                  {row.pass ? "PASS" : "FAIL"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
