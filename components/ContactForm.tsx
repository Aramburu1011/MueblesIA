// components/ContactForm.tsx
"use client";

import { useState } from "react";

export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    if (!name.trim() || !email.trim() || !message.trim()) {
      setError("Por favor, completa todos los campos.");
      return;
    }

    // Aquí luego conectaremos con backend / EmailJS.
    setSuccess("¡Gracias por contactarnos! Nos pondremos en contacto pronto.");
  };

  return (
    <section className="bg-base-light">
      <div className="container-page py-16">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-serif text-brand-800">Contáctanos</h2>
          <p className="text-gray-500 max-w-xl mx-auto">
            Si tienes alguna pregunta o quieres saber más sobre nuestros muebles,
            estamos aquí para ayudarte.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="space-y-6 max-w-xl mx-auto bg-white p-8 rounded-2xl shadow-lg border border-base-dark/40"
        >
          <div>
            <label className="block text-sm font-medium text-brand-800">
              Nombre
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full mt-2 p-3 border border-base-dark rounded-xl"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-800">
              Correo electrónico
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full mt-2 p-3 border border-base-dark rounded-xl"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-brand-800">
              Mensaje
            </label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full mt-2 p-3 border border-base-dark rounded-xl"
              required
            />
          </div>

          {error && <p className="text-sm text-red-600">{error}</p>}
          {success && <p className="text-sm text-green-600">{success}</p>}

          <div className="flex justify-center">
            <button
              type="submit"
              className="bg-brand-800 text-white px-6 py-3 rounded-xl hover:bg-brand-600 transition"
            >
              Enviar mensaje
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
