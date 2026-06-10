import { GraduationCap, Menu } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-primary text-white shadow-soft">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <GraduationCap size={34} />

          <div>
            <h1 className="font-bold text-2xl">Mekdela Amba University</h1>

            <p className="text-sm text-gray-200">Registrar Portal</p>
          </div>
        </div>

        <button className="md:hidden">
          <Menu />
        </button>

        <div className="hidden md:flex items-center gap-8">
          <a href="/" className="hover:text-blue-200">
            Home
          </a>

          <a href="/apply" className="hover:text-blue-200">
            Apply
          </a>

          <a href="/track" className="hover:text-blue-200">
            Track
          </a>

          <button className="bg-white text-primary px-5 py-2 rounded-xl font-semibold hover:scale-105 transition-all">
            Login
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
