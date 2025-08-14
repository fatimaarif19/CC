import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="bg-gray-900 fixed top-0 left-0 w-full px-6 py-4 flex items-center justify-between z-50 shadow-lg">
      {/* Logo */}
      <div className="flex items-center space-x-2">
        <img
          src="./logo.png"
          alt="Logo"
          className="h-8 w-auto"
        />
        <span className="text-[#c1ff72] font-bold text-sm">
          CODECHEF <span className="text-white">&lt;ZHCET&gt; Chapter</span>
        </span>
      </div>

      {/* Links */}
      <div className="space-x-6">
        <Link to="/" className="text-[#c1ff72] font-semibold hover:text-green-100 neon-glow">HOME</Link>
        <Link to="/events" className="text-[#c1ff72] font-semibold hover:text-green-100 neon-glow">EVENTS</Link>
        <Link to="/resources" className="text-[#c1ff72] font-semibold hover:text-green-100 neon-glow">RESOURCES</Link>
        <Link to="/about" className="text-[#c1ff72] font-semibold hover:text-green-100 neon-glow">ABOUT US</Link>
        <Link to="/join" className="bg-[#c1ff72] text-black font-semibold px-3 py-1 rounded hover:bg-green-100 neon-border">JOIN US</Link>
      </div>
    </nav>
  );
}
