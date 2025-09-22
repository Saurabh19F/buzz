export default function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-6 py-8 text-sm text-gray-400">
        <div>© {new Date().getFullYear()} Buzz & Barrel — Eat. Sip. Celebrate.</div>
        <div className="mt-1">2nd Floor, Crescent Galleria, MG Road, Gurugram, Haryana 122002</div>
        <div>+91 98xx-xx-xxxx • hello@buzzbarrel.example • Wi-Fi: BuzzBarrel-Guest / barrel@2025</div>
      </div>
    </footer>
  );
}
