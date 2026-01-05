// components/WhatsAppButton.tsx
export default function WhatsAppButton() {
  const phone = "34699007442"; // ← cambia al número de Larán sin +
  const msg = encodeURIComponent("Hola, me gustaría información sobre un mueble a medida.");
  const href = `https://wa.me/${phone}?text=${msg}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-5 right-5 bg-[#25D366] text-white rounded-full shadow-lg px-5 py-3 hover:brightness-95 transition"
      aria-label="WhatsApp"
    >
      WhatsApp
    </a>
  );
}
