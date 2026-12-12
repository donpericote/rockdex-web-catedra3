"use client";
import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMPTY = { name: "", email: "", subject: "", message: "" };

export default function SupportForm() {
  const [f, setF] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });

  function submit(e) {
    e.preventDefault();
    const er = {};
    if (f.name.trim().length < 3) er.name = "Ingresa tu nombre (mínimo 3 caracteres).";
    if (!EMAIL_RE.test(f.email.trim())) er.email = "Ingresa un correo electrónico válido.";
    if (f.subject.trim().length < 5) er.subject = "El asunto debe tener al menos 5 caracteres.";
    if (f.message.trim().length < 20) er.message = "Describe tu consulta con al menos 20 caracteres.";
    setErrors(er);
    if (Object.keys(er).length === 0) setSent(true);
  }

  if (sent) {
    return (
      <div role="status" className="rounded-xl border border-malachite bg-white p-5">
        <h3 className="text-lg font-bold text-malachite-dark">Mensaje enviado</h3>
        <p className="mt-2">Gracias, {f.name}. Respondimos a <strong>{f.email}</strong> en un plazo de 48 horas hábiles. (Respuesta simulada con fines académicos.)</p>
        <button className="btn btn-ghost mt-4" onClick={() => { setF(EMPTY); setSent(false); }}>Enviar otro mensaje</button>
      </div>
    );
  }

  const field = (id, label, type = "text") => (
    <div>
      <label className="label" htmlFor={id}>{label}</label>
      <input id={id} type={type} className="input" value={f[id === "s-name" ? "name" : id === "s-email" ? "email" : "subject"]} onChange={set(id === "s-name" ? "name" : id === "s-email" ? "email" : "subject")} aria-invalid={!!errors[id === "s-name" ? "name" : id === "s-email" ? "email" : "subject"]} />
      {errors[id === "s-name" ? "name" : id === "s-email" ? "email" : "subject"] && <p className="err">{errors[id === "s-name" ? "name" : id === "s-email" ? "email" : "subject"]}</p>}
    </div>
  );

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-xl border border-line bg-white p-5">
      {field("s-name", "Nombre")}
      {field("s-email", "Correo electrónico", "email")}
      {field("s-subject", "Asunto")}
      <div>
        <label className="label" htmlFor="s-message">Descripción</label>
        <textarea id="s-message" rows={5} className="input" value={f.message} onChange={set("message")} aria-invalid={!!errors.message} />
        {errors.message && <p className="err">{errors.message}</p>}
      </div>
      <button type="submit" className="btn btn-primary">Enviar mensaje</button>
    </form>
  );
}
