"use client";
import { useState } from "react";

// Botones simulados de tienda: muestran un aviso en vez de descargar
export default function StoreButtons() {
  const [msg, setMsg] = useState("");
  const show = (store) => setMsg(`La versión para ${store} estará disponible próximamente.`);
  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <button type="button" className="btn bg-basalt text-white hover:bg-black" onClick={() => show("Android")}>
          <span aria-hidden="true">▶</span> Disponible en Google Play
        </button>
        <button type="button" className="btn bg-basalt text-white hover:bg-black" onClick={() => show("iOS")}>
          <span aria-hidden="true">●</span> Descargar en App Store
        </button>
      </div>
      <p role="status" className="mt-3 min-h-6 text-sm font-medium text-malachite-dark">{msg}</p>
    </div>
  );
}
