"use client";
import { useState } from "react";
import { CLASSIFICATIONS, DEFAULT_IMAGE } from "@/data/rocks";

const EMPTY = { name: "", classification: "Ígnea", description: "", composition: "", color: "", texture: "", formation: "", image: "", status: "active" };
const TEXTS = [
  ["name", "Nombre", 3], ["color", "Color", 3], ["texture", "Textura", 3],
  ["composition", "Composición", 3], ["formation", "Formación", 3],
];

// Formulario de alta y edicion con validacion
export default function RockForm({ rock, onSave, onCancel }) {
  const [f, setF] = useState(rock ? { ...EMPTY, ...rock } : EMPTY);
  const [errors, setErrors] = useState({});
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const er = {};
    TEXTS.forEach(([k, label, min]) => { if (f[k].trim().length < min) er[k] = `${label}: mínimo ${min} caracteres.`; });
    if (f.description.trim().length < 10) er.description = "Descripción: mínimo 10 caracteres.";
    const img = f.image.trim();
    if (img && !/^(\/|https?:\/\/)/.test(img)) er.image = "La imagen debe ser una URL (http...) o una ruta que empiece con /.";
    setErrors(er);
    if (Object.keys(er).length) return;
    const clean = Object.fromEntries(Object.entries(f).map(([k, v]) => [k, typeof v === "string" ? v.trim() : v]));
    onSave({ ...clean, image: img || DEFAULT_IMAGE[f.classification] });
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-3">
      <div className="grid gap-3 sm:grid-cols-2">
        {TEXTS.map(([k, label]) => (
          <div key={k}>
            <label className="label" htmlFor={`f-${k}`}>{label}</label>
            <input id={`f-${k}`} className="input" value={f[k]} onChange={set(k)} aria-invalid={!!errors[k]} />
            {errors[k] && <p className="err">{errors[k]}</p>}
          </div>
        ))}
        <div>
          <label className="label" htmlFor="f-classification">Clasificación</label>
          <select id="f-classification" className="input" value={f.classification} onChange={set("classification")}>
            {CLASSIFICATIONS.map((c) => <option key={c}>{c}</option>)}
          </select>
        </div>
        <div>
          <label className="label" htmlFor="f-status">Estado</label>
          <select id="f-status" className="input" value={f.status} onChange={set("status")}>
            <option value="active">Activa</option><option value="inactive">Inactiva</option>
          </select>
        </div>
        <div>
          <label className="label" htmlFor="f-image">Imagen (URL, opcional)</label>
          <input id="f-image" className="input" value={f.image} onChange={set("image")} aria-invalid={!!errors.image} />
          {errors.image && <p className="err">{errors.image}</p>}
        </div>
      </div>
      <div>
        <label className="label" htmlFor="f-description">Descripción</label>
        <textarea id="f-description" rows={3} className="input" value={f.description} onChange={set("description")} aria-invalid={!!errors.description} />
        {errors.description && <p className="err">{errors.description}</p>}
      </div>
      <div className="flex justify-end gap-2 pt-2">
        <button type="button" className="btn btn-ghost" onClick={onCancel}>Cancelar</button>
        <button type="submit" className="btn btn-primary">{rock ? "Guardar cambios" : "Crear roca"}</button>
      </div>
    </form>
  );
}
