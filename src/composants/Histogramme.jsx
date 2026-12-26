import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const data = [
  { mois: "Jan", revenus: 320000, depenses: 210000 },
  { mois: "Fév", revenus: 410000, depenses: 280000 },
  { mois: "Mars", revenus: 205000, depenses: 120000 },
  { mois: "Avril", revenus: 50000, depenses: 150000 },
  { mois: "Mai", revenus: 340000, depenses: 680000 },
  // ...
];

export default function Histogramme({className}) {
  return (
    <ResponsiveContainer className={className}  width="100%" height={320}>
      <BarChart data={data} barGap={4}>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(128,128,128,0.12)" vertical={false} />
        <XAxis dataKey="mois" tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
        <YAxis tickFormatter={v => `${v/1000}k`} tick={{ fontSize: 11 }} axisLine={false} tickLine={false} />
        <Tooltip formatter={(v) => `${v.toLocaleString('fr-FR')} FCFA`} />
        <Bar dataKey="revenus" fill="#38BDF8" radius={[4,4,0,0]} />
        <Bar dataKey="depenses" fill="#A78BFA" radius={[4,4,0,0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}