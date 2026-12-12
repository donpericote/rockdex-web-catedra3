"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { useRocks } from "@/lib/RocksContext";
import { CLASSIFICATIONS } from "@/data/rocks";
import { discoveriesOf, TOTAL_USERS, USERS_BY_MONTH } from "@/lib/stats";

const COLORS = { "Ígnea": "#ea580c", "Sedimentaria": "#ca8a04", "Metamórfica": "#059669" };

function Kpi({ label, value, hint }) {
  return (
    <div className="rounded-xl bg-white p-4 shadow-sm">
      <p className="text-sm text-slate-500">{label}</p>
      <p className="mt-1 text-3xl font-extrabold">{value}</p>
      <p className="mt-1 text-xs text-slate-400">{hint}</p>
    </div>
  );
}

function Card({ title, children }) {
  return (
    <section className="rounded-xl bg-white p-4 shadow-sm">
      <h2 className="mb-3 font-bold">{title}</h2>
      <div className="h-72">{children}</div>
    </section>
  );
}

export default function DashboardView() {
  const { rocks } = useRocks();
  const active = rocks.filter((r) => r.status === "active").length;
  const discoveries = rocks.reduce((s, r) => s + discoveriesOf(r), 0);

  const byClass = CLASSIFICATIONS.map((c) => ({ name: c, value: rocks.filter((r) => r.classification === c).length })).filter((d) => d.value > 0);
  const top = [...rocks].sort((a, b) => discoveriesOf(b) - discoveriesOf(a)).slice(0, 8).map((r) => ({ name: r.name, descubrimientos: discoveriesOf(r) }));

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <Kpi label="Rocas en catálogo" value={rocks.length} hint="Se actualiza con el CRUD" />
        <Kpi label="Rocas activas" value={active} hint={`${rocks.length - active} inactivas`} />
        <Kpi label="Usuarios registrados" value={TOTAL_USERS.toLocaleString("es-CL")} hint="Dato ficticio" />
        <Kpi label="Descubrimientos totales" value={discoveries.toLocaleString("es-CL")} hint="Dato ficticio" />
      </div>
      <div className="grid gap-4 lg:grid-cols-2">
        <Card title="Nuevos usuarios por mes">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={USERS_BY_MONTH}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="month" /><YAxis allowDecimals={false} /><Tooltip />
              <Line type="monotone" dataKey="users" name="Usuarios" stroke="#059669" strokeWidth={3} dot />
            </LineChart>
          </ResponsiveContainer>
        </Card>
        <Card title="Distribución de rocas por clasificación">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={byClass} dataKey="value" nameKey="name" innerRadius={55} outerRadius={95} label>
                {byClass.map((d) => <Cell key={d.name} fill={COLORS[d.name]} />)}
              </Pie>
              <Tooltip /><Legend />
            </PieChart>
          </ResponsiveContainer>
        </Card>
      </div>
      <Card title="Rocas más descubiertas">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={top}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="name" interval={0} angle={-20} textAnchor="end" height={60} /><YAxis allowDecimals={false} /><Tooltip />
            <Bar dataKey="descubrimientos" name="Descubrimientos" fill="#0f766e" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </Card>
    </div>
  );
}
