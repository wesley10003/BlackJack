"use client";
import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { supabase } from "@/lib/supabaseClient";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <nav className="hidden sm:flex items-center gap-6">
        <Link href="/" className="hover:text-gray-300">Home</Link>
        <Link href="/history" className="hover:text-gray-300">History</Link>
        <button className="font-semibold hover:text-gray-300" onClick={async () => { await supabase.auth.signOut(); window.location.href="/login"; } }>Logout</button>
      </nav>

      {/* Mobile */}
      <button
        className="sm:hidden p-2 rounded hover:bg-white/10"
        onClick={() => setMenuOpen((v) => !v)}
        aria-label="Menu"
      >
        {menuOpen ? <X /> : <Menu />}
      </button>

      {/* Dropdown menu for mobile only */}
      {menuOpen && (
        <div className="absolute top-14 right-4 bg-neutral-900 border border-white/10 rounded-xl p-4 flex flex-col gap-3 sm:hidden z-50">
          <Link href="/" className="hover:text-gray-300">Home</Link>
          <Link href="/history" className="hover:text-gray-300">History</Link>
          <button className="font-semibold hover:text-gray-300" onClick={async () => { await supabase.auth.signOut(); window.location.href="/login"; } }>Logout</button>
        </div>
      )}
    </>
  );
}
