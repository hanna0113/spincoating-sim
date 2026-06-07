import { useMemo } from "react";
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
import { ebpAverageThicknessNm, runSpinCoatingSimulation } from "../simulator";

export default function ValidationView({ params }) {
  const noEvapParams = {
    ...params,
    ENmPerSec: 0,
    beta: 0,
    edgeBeadAmpNm: 0,
  };

  const sim = useMemo(() => runSpinCoatingSimulation(noEvapParams), [params]);
  const analytical = useMemo(
    () => ebpAverageThicknessNm(noEvapParams, sim.times),
    [sim.times, noEvapParams]
  );

  const data = sim.times.map((t, i) => ({
    t,
    simulation: sim.avgThicknessNm[i],
    analytical: analytical[i],
  }));

  return (
    <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 8 }}>
      <h3>Validation: Simulation vs Analytical EBP (E = 0)</h3>
      <p>
        This view compares the numerical average-thickness evolution with the
        analytical EBP limit in the no-evaporation case.
      </p>

      <div style={{ width: "100%", height: 360 }}>
        <ResponsiveContainer>
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis
              dataKey="t"
              label={{ value: "Time (s)", position: "insideBottom", offset: -5 }}
            />
            <YAxis
              label={{ value: "Thickness (nm)", angle: -90, position: "insideLeft" }}
            />
            <Tooltip />
            <Legend />
            <Line
              type="monotone"
              dataKey="simulation"
              stroke="#2563eb"
              dot={false}
              name="Simulation"
            />
            <Line
              type="monotone"
              dataKey="analytical"
              stroke="#dc2626"
              strokeDasharray="6 4"
              dot={false}
              name="Analytical EBP"
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
