// components/Footer.tsx
export default function Footer() {
  return (
    <footer className="border-t border-base-dark mt-16">
      <div className="container-page py-8 text-sm text-brand-600">
        © {new Date().getFullYear()} Larán — Muebles a medida
      </div>
    </footer>
  );
}
