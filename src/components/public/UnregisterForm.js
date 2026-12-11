"use client";
import { useState } from "react";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function UnregisterForm() {
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");
  const [confirm, setConfirm] = useState(false);
  const [errors, setErrors] = useState({});
  const [done, setDone] = useState(false);

  function submit(e) {
    e.preventDefault();
    const er = {};
    if (!EMAIL_RE.test(email.trim())) er.email = "Ingresa un correo electrónico válido.";
    if (!confirm) er.confirm = "Debes confirmar que entiendes que esta acción es irreversible.";
    setErrors(er);
    if (Object.keys(er).length === 0) setDone(true);
  }

  if (done) {
    return (
      <div role="status" className="rounded-xl border border-malachite bg-white p-5">
        <h3 className="text-lg font-bold text-malachite-dark">Solicitud recibida</h3>
        <p className="mt-2">Registramos tu solicitud de eliminación para <strong>{email}</strong>. Te enviaremos un correo de confirmación y procesaremos el borrado en un máximo de 30 días. (Respuesta simulada con fines académicos.)</p>
      </div>
    );
  }

  return (
    <form onSubmit={submit} noValidate className="space-y-4 rounded-xl border border-line bg-white p-5">
      <div className="rounded-lg border border-danger/40 bg-red-50 p-3 text-sm text-danger" role="alert">
        <strong>Advertencia:</strong> esta acción es irreversible. Perderás tu colección, logros e historial.
      </div>
      <div>
        <label className="label" htmlFor="u-email">Correo de la cuenta</label>
        <input id="u-email" type="email" className="input" value={email} onChange={(e) => setEmail(e.target.value)} aria-invalid={!!errors.email} aria-describedby="u-email-e" />
        {errors.email && <p id="u-email-e" className="err">{errors.email}</p>}
      </div>
      <div>
        <label className="label" htmlFor="u-reason">Motivo (opcional)</label>
        <textarea id="u-reason" rows={3} className="input" value={reason} onChange={(e) => setReason(e.target.value)} />
      </div>
      <div>
        <label className="flex items-start gap-2 text-sm">
          <input type="checkbox" className="mt-1" checked={confirm} onChange={(e) => setConfirm(e.target.checked)} aria-invalid={!!errors.confirm} />
          <span>Confirmo que quiero eliminar mi cuenta y mis datos de forma permanente.</span>
        </label>
        {errors.confirm && <p className="err">{errors.confirm}</p>}
      </div>
      <button type="submit" className="btn bg-danger text-white hover:opacity-90">Solicitar eliminación</button>
    </form>
  );
}
