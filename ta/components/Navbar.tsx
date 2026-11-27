"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-[#E2E8F0]">
      <div className="flex items-center justify-between px-4 py-3 md:px-6 lg:px-8">
        {/* Logo dua warna: ShowCase (hitam) + Mabar (indigo) */}
        <Link href="/" className="flex items-center gap-2">
          <span className="font-[var(--font-inter)] font-bold text-[#0F172A] text-xl tracking-tight">
            ShowCase
          </span>
          <span className="font-[var(--font-inter)] font-bold text-[#4F46E5] text-xl tracking-tight">
            Mabar
          </span>
        </Link>

        {/* Menu navigasi desktop */}
        <div className="hidden md:flex items-center gap-6">
          <Link href="/" className="text-sm font-medium text-[#0F172A] hover:text-[#4F46E5] transition">
            Beranda
          </Link>
          <Link href="/mabar" className="text-sm font-medium text-[#0F172A] hover:text-[#4F46E5] transition">
            Mabar
          </Link>
          <Link href="/upload" className="text-sm font-medium text-[#0F172A] hover:text-[#4F46E5] transition">
            Upload Momen
          </Link>
          <Link href="/panduan" className="text-sm font-medium text-[#0F172A] hover:text-[#4F46E5] transition">
            Panduan
          </Link>
          <Link href="/login" className="text-sm font-medium text-[#0F172A] hover:text-[#4F46E5] transition">
            Masuk
          </Link>
        </div>

        {/* Tombol menu mobile (hamburger) */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen((prev) => !prev)}
            className="p-2 rounded-lg text-[#0F172A] hover:bg-[#F1F5F9]"
            aria-label={open ? "Tutup menu navigasi" : "Buka menu navigasi"}
            aria-expanded={open}
          >
            {open ? (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Dropdown menu mobile (hanya tampil saat hamburger dibuka) */}
      {open && (
        <div className="md:hidden bg-white border-b border-[#E2E8F0] px-4 pb-4">
          <div className="space-y-2">
            <Link
              href="/"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9] hover:text-[#4F46E5]"
            >
              Beranda
            </Link>
            <Link
              href="/mabar"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9] hover:text-[#4F46E5]"
            >
              Mabar
            </Link>
            <Link
              href="/upload"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9] hover:text-[#4F46E5]"
            >
              Upload Momen
            </Link>
            <Link
              href="/panduan"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9] hover:text-[#4F46E5]"
            >
              Panduan
            </Link>
            <Link
              href="/login"
              onClick={() => setOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F1F5F9] hover:text-[#4F46E5]"
            >
              Masuk
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
}
