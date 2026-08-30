export default function Footer() {
  return (
    <footer className="w-full border-t border-borderColor bg-cardBg py-10 transition-colors">
      <div className="view-container px-6 flex flex-col sm:flex-row items-center justify-between gap-6 text-center sm:text-left">
        <div className="space-y-1">
          <p className="text-sm font-bold text-headerColor">INNOCTIX TECHNOLOGIES</p>
          <p className="text-xs text-mutedText">© {new Date().getFullYear()} Innoctix. Enterprise developer platforms and sandboxed code execution infrastructure.</p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-mutedText">
          <a href="#products" className="hover:text-primary transition">CodeOctix</a>
          <a href="#products" className="hover:text-primary transition">CodeAPI</a>
          <a href="#why-innoctix" className="hover:text-primary transition">Architecture</a>
          <a href="#contact" className="hover:text-primary transition">Sales & Inquiries</a>
        </div>
      </div>
    </footer>
  );
}
