import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 bg-[color:var(--panel)]/85 backdrop-blur border-b border-white/10 z-50">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo-buzz-barrel.png" alt="Buzz & Barrel Logo" className="h-10 w-10 object-contain" />
          <span className="text-xl font-bold tracking-wide text-white">Buzz & Barrel</span>
        </Link>
        <div className="flex gap-6 text-sm font-medium">
          <Link to="/" className="hover:text-red-500">Home</Link>
          <Link to="/menu" className="hover:text-red-500">Menu</Link>
          <Link to="/about" className="hover:text-red-500">About</Link>
          <Link to="/contact" className="hover:text-red-500">Contact</Link>
        </div>
      </div>
    </nav>
  );
}
