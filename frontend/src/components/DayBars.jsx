import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";

export default function DayBars({ dayProbs, color }) {
  return (
    <ResponsiveContainer width="100%" height={85}>
      <BarChart data={dayProbs} barCategoryGap="20%">
        <XAxis
          dataKey="day"
          tick={{ fontSize: 10, fill: "#475569", fontFamily: "monospace" }}
          axisLine={false} tickLine={false}
        />
        <YAxis domain={[0, 1]} hide />
        <Tooltip
          formatter={(v) => `${(v * 100).toFixed(0)}%`}
          contentStyle={{
            background: "#0d1117", border: "1px solid #1e293b",
            borderRadius: 8, fontSize: 11,
          }}
        />
        <Bar dataKey="prob" radius={[4, 4, 0, 0]}>
          {dayProbs.map((d, i) => (
            <Cell
              key={i}
              fill={d.prob > 0.7 ? color : d.prob < 0.4 ? "#1e293b" : color + "66"}
            />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}
