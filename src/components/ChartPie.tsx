"use client";
import { PieChart, Pie, Cell, Tooltip } from "recharts";

const data = [
  { name: "Makan", value: 400 },
  { name: "Transportasi", value: 300 },
  { name: "Belanja", value: 300 },
  { name: "Hiburan", value: 200 },
];

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

export default function ChartPie() {
  return (
    <PieChart width={300} height={300}>
      <Pie
        data={data}
        cx="50%"
        cy="50%"
        outerRadius={100}
        fill="#8884d8"
        dataKey="value"
        label
      >
        {data.map((_, index) => (
          <Cell key={index} fill={COLORS[index % COLORS.length]} />
        ))}
      </Pie>
      <Tooltip />
    </PieChart>
  );
}
