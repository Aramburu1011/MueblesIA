"use client";
import { useState } from "react";

export default function ContactoPage() {
  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [mensaje, setMensaje] = useState("");

  function buildMailto() {
    const to = "hola@laran.com"; // tu correo
    const subject = encodeURIComponent(`Consulta de ${nombre || "cliente"}`);
    const body = encodeURIComponent(
      `Nombre: ${nombre}\nEmail: ${email}\n\nMensaje:\n${mensaje}\n\n— Enviado desde laran-web`
    );
    return `mailto:${to}?subject=${subject}&body=${body}`;
  }

  return (
    <section className="grid gap-6 max-w-2xl">
      <h1 className="text-3xl font-semibold">Contacto</h1>
      <div className="card p-6 grid gap-4">
        <label className="grid gap-1">
          <span>Nombre</span>
          <input className="border rounded-xl px-3 py-2" value={nombre} onChange={e=>setNombre(e.target.value)} />
        </label>
        <label className="grid gap-1">
          <span>Email</span>
          <input type="email" className="border rounded-xl px-3 py-2" value={email} onChange={e=>setEmail(e.target.value)} />
        </label>
        <label className="grid gap-1">
          <span>Mensaje</span>
          <textarea rows={5} className="border rounded-xl px-3 py-2" value={mensaje} onChange={e=>setMensaje(e.target.value)} />
        </label>

        <a href={buildMailto()} className="btn-primary justify-center text-center">
          Enviar por email
        </a>
        <p className="text-xs text-gray-500">Abrirá tu cliente de correo con el mensaje preparado.</p>
      </div>
    </section>
  );
}
