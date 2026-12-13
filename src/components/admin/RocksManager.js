"use client";
import { useMemo, useState } from "react";
import { useRocks } from "@/lib/RocksContext";
import { CLASSIFICATIONS } from "@/data/rocks";
import { formatDate } from "@/lib/format";
import RockForm from "./RockForm";

const PAGE_SIZE = 8;

function Modal({ title, onClose, children }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="max-h-[90vh] w-full max-w-2xl overflow-auto rounded-xl bg-white p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-xl font-bold">{title}</h2>
          <button className="btn btn-ghost" onClick={onClose} aria-label="Cerrar">✕</button>
        </div>
        {children}
      </div>
    </div>
  );
}

export default function RocksManager() {
  const { rocks, addRock, updateRock, deleteRock, resetRocks } = useRocks();
  const [q, setQ] = useState("");
  const [cls, setCls] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);
  const [modal, setModal] = useState(null); // {type: 'new'|'edit'|'delete', rock}

  const filtered = useMemo(() => {
    const t = q.trim().toLowerCase();
    return rocks.filter((r) =>
      (!t || r.name.toLowerCase().includes(t) || r.color.toLowerCase().includes(t)) &&
      (!cls || r.classification === cls) && (!status || r.status === status));
  }, [rocks, q, cls, status]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const cur = Math.min(page, pages);
  const rows = filtered.slice((cur - 1) * PAGE_SIZE, cur * PAGE_SIZE);
  const onFilter = (fn) => (e) => { fn(e.target.value); setPage(1); };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-end gap-3 rounded-xl bg-white p-4 shadow-sm">
        <div className="min-w-48 flex-1">
          <label className="label" htmlFor="q">Buscar</label>
          <input id="q" className="input" placeholder="Nombre o color" value={q} onChange={onFilter(setQ)} />
        </div>
        <div>
          <label className="label" htmlFor="cls">Clasificación</label>
          <select id="cls" className="input" value={cls} onChange={onFilter(setCls)}>
            <option value="">Todas</option>{CLASSIFICATIONS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="st">Estado</label>
          <select id="st" className="input" value={status} onChange={onFilter(setStatus)}>
            <option value="">Todos</option><option value="active">Activa</option><option value="inactive">Inactiva</option>
          </select>
        </div>
        <button className="btn btn-primary" onClick={() => setModal({ type: "new" })}>+ Nueva roca</button>
      </div>

      <div className="overflow-x-auto rounded-xl bg-white shadow-sm">
        <table className="w-full text-left text-sm">
          <caption className="sr-only">Listado de rocas</caption>
          <thead className="bg-slate-50 text-slate-600">
            <tr>{["ID", "Imagen", "Nombre", "Clasificación", "Color", "Estado", "Registro", "Acciones"].map((h) => <th key={h} scope="col" className="px-3 py-2">{h}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id} className="border-t border-slate-100">
                <td className="px-3 py-2">{r.id}</td>
                <td className="px-3 py-2"><img src={r.image} alt={`Muestra de ${r.name}`} width={48} height={36} loading="lazy" className="h-9 w-12 rounded object-cover" /></td>
                <td className="px-3 py-2 font-semibold">{r.name}</td>
                <td className="px-3 py-2">{r.classification}</td>
                <td className="px-3 py-2">{r.color}</td>
                <td className="px-3 py-2"><span className={`rounded-full px-2 py-0.5 text-xs font-semibold ${r.status === "active" ? "bg-emerald-100 text-emerald-800" : "bg-slate-200 text-slate-600"}`}>{r.status === "active" ? "Activa" : "Inactiva"}</span></td>
                <td className="px-3 py-2">{formatDate(r.registeredAt)}</td>
                <td className="px-3 py-2 whitespace-nowrap">
                  <button className="mr-2 text-emerald-700 underline" onClick={() => setModal({ type: "edit", rock: r })}>Editar</button>
                  <button className="text-red-700 underline" onClick={() => setModal({ type: "delete", rock: r })}>Eliminar</button>
                </td>
              </tr>
            ))}
            {rows.length === 0 && <tr><td colSpan={8} className="px-3 py-8 text-center text-slate-500">No hay rocas que coincidan con la búsqueda.</td></tr>}
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
        <p>{filtered.length} resultado(s) · Página {cur} de {pages}</p>
        <div className="flex gap-2">
          <button className="btn btn-ghost" disabled={cur === 1} onClick={() => setPage(cur - 1)}>Anterior</button>
          <button className="btn btn-ghost" disabled={cur === pages} onClick={() => setPage(cur + 1)}>Siguiente</button>
          <button className="btn btn-ghost" onClick={resetRocks}>Restablecer catálogo</button>
        </div>
      </div>

      {modal?.type === "new" && (
        <Modal title="Nueva roca" onClose={() => setModal(null)}>
          <RockForm onCancel={() => setModal(null)} onSave={(d) => { addRock(d); setModal(null); }} />
        </Modal>
      )}
      {modal?.type === "edit" && (
        <Modal title={`Editar ${modal.rock.name}`} onClose={() => setModal(null)}>
          <RockForm rock={modal.rock} onCancel={() => setModal(null)} onSave={(d) => { updateRock(modal.rock.id, d); setModal(null); }} />
        </Modal>
      )}
      {modal?.type === "delete" && (
        <Modal title="Eliminar roca" onClose={() => setModal(null)}>
          <p>¿Seguro que deseas eliminar <strong>{modal.rock.name}</strong>? Esta acción no se puede deshacer.</p>
          <div className="mt-4 flex justify-end gap-2">
            <button className="btn btn-ghost" onClick={() => setModal(null)}>Cancelar</button>
            <button className="btn bg-danger text-white" onClick={() => { deleteRock(modal.rock.id); setModal(null); }}>Eliminar</button>
          </div>
        </Modal>
      )}
    </div>
  );
}
