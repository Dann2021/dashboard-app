import { Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { mois: "Jan", revenus: 400 },
  { mois: "Fév", revenus: 800 },
  { mois: "Mar", revenus: 600 },
];

export default function MonGraphique() {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <XAxis dataKey="mois" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="revenus" stroke="#F97316" />
      </LineChart>
    </ResponsiveContainer>
  );
}