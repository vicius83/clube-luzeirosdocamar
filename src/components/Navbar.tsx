import { useState } from "react";
import { HiMenu, HiX } from "react-icons/hi";

export default function Navbar() {
    const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full bg-blue-900 text-white px-6 py-4 flex justify-between items-center shadow-md z-50">
      <h1 className="text-xl font-bold">Sócio TW</h1>
      <ul className="hidden md:flex gap-6">
        <li><a href="#hero" className="hover:text-yellow-400">Home</a></li>
        <li><a href="#plans" className="hover:text-yellow-400">Planos</a></li>
        <li><a href="#contact" className="hover:text-yellow-400">Contato</a></li>
      </ul>

      <button className="md:hidden" onClick={() => setOpen(!open)}>
        {open ? <HiX size={28} /> : <HiMenu size={28} />}
      </button>
    
        {open && (
        <ul className="absolute top-16 left-0 w-full bg-blue-800 flex flex-col items-center gap-4 py-6 md:hidden">
          <li><a href="#hero" onClick={() => setOpen(false)}>Home</a></li>
          <li><a href="#plans" onClick={() => setOpen(false)}>Planos</a></li>
          <li><a href="#contact" onClick={() => setOpen(false)}>Contato</a></li>
        </ul>
      )}

    </nav>
  );
}