"use client";

import { useState } from "react";
import Link from "next/link";

export default function Panduan() {
  const [open1, setOpen1] = useState(false);
  const [open2, setOpen2] = useState(false);
  const [open3, setOpen3] = useState(false);
  const [open4, setOpen4] = useState(false);

  return (
    <div className="min-h-full flex flex-col overflow-x-hidden">
      <section className="px-4 py-10 md:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto">
          {/* Kartu header panduan */}
          <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 mb-10">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-8 h-8 rounded-xl bg-[#4F46E5]/10 flex items-center justify-center">
                <svg
                  className="w-5 h-5 text-[#4F46E5]"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h1 className="font-[var(--font-inter)] font-bold text-2xl text-[#0F172A]">
                Panduan Komunitas
              </h1>
            </div>
            <p className="text-[#64748B] text-sm leading-relaxed">
              Selamat datang di ShowCaseMabar! Inilah komunitas tempat para
              gamer bertemu, membuat lobby mabar, dan berbagi momen seru.
              Baca panduan di bawah ini untuk memulai dengan nyaman.
            </p>
          </div>

          <h2 className="font-[var(--font-inter)] font-bold text-2xl text-[#0F172A] mb-6">
            Pertanyaan Umum (FAQ)
          </h2>

          {/* FAQ accordion - tiap item diklik buka-tutup */}
          <div className="space-y-3">
            {/* FAQ 1 */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen1(!open1)}
                className="w-full flex justify-between items-center px-4 py-3 text-left bg-[#4F46E5]/5 hover:bg-[#4F46E5]/10 transition"
                aria-expanded={open1}
              >
                <span className="font-medium text-[#0F172A] text-sm">
                  Bagaimana cara membuat lobby mabar?
                </span>
                <svg
                  className={`w-4 h-4 text-[#64748B] transition-transform ${open1 ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {open1 && (
                <div className="px-4 pb-4 text-[#64748B] text-sm">
                  Masuk ke halaman <strong>Mabar</strong>, klik tombol <strong>+
                  Buat Lobby Mabar</strong>, isi formulir (game, jam mulai,
                  judul, dan kode room), lalu klik <strong>Buat Lobby</strong>.
                  Lobby akan muncul di jadwal mabar malam ini.
                </div>
              )}
            </div>

            {/* FAQ 2 */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen2(!open2)}
                className="w-full flex justify-between items-center px-4 py-3 text-left bg-[#4F46E5]/5 hover:bg-[#4F46E5]/10 transition"
                aria-expanded={open2}
              >
                <span className="font-medium text-[#0F172A] text-sm">
                  Bagaimana cara mengunggah momen?
                </span>
                <svg
                  className={`w-4 h-4 text-[#64748B] transition-transform ${open2 ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {open2 && (
                <div className="px-4 pb-4 text-[#64748B] text-sm">
                  Masuk ke halaman <strong>Upload Momen</strong>, pilih gambar
                  dari perangkat (akan muncul pratinjau sebelum posting),
                  pilih game, isi judul dan deskripsi, lalu klik <strong>Posting
                  Momen</strong>. Momen akan muncul di halaman Beranda.
                </div>
              )}
            </div>

            {/* FAQ 3 */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen3(!open3)}
                className="w-full flex justify-between items-center px-4 py-3 text-left bg-[#4F46E5]/5 hover:bg-[#4F46E5]/10 transition"
                aria-expanded={open3}
              >
                <span className="font-medium text-[#0F172A] text-sm">
                  Apakah slot lobby terbatas?
                </span>
                <svg
                  className={`w-4 h-4 text-[#64748B] transition-transform ${open3 ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {open3 && (
                <div className="px-4 pb-4 text-[#64748B] text-sm">
                  Ya. Setiap lobby memiliki kapasitas <strong>5 orang</strong>.
                  Saat slot penuh, tombol <strong>Ikut Lobby</strong> akan
                  menjadi tidak aktif dan menampilkan <strong>Penuh</strong>.
                </div>
              )}
            </div>

            {/* FAQ 4 */}
            <div className="bg-white border border-[#E2E8F0] rounded-xl overflow-hidden">
              <button
                onClick={() => setOpen4(!open4)}
                className="w-full flex justify-between items-center px-4 py-3 text-left bg-[#4F46E5]/5 hover:bg-[#4F46E5]/10 transition"
                aria-expanded={open4}
              >
                <span className="font-medium text-[#0F172A] text-sm">
                  Saya perlu login terlebih dahulu?
                </span>
                <svg
                  className={`w-4 h-4 text-[#64748B] transition-transform ${open4 ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>
              {open4 && (
                <div className="px-4 pb-4 text-[#64748B] text-sm">
                  Login diperlukan untuk membuat lobby dan mengunggah momen.
                  Silakan buka halaman <strong>Masuk</strong> untuk login atau
                  mendaftar akun baru.
                </div>
              )}
            </div>
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/mabar"
              className="inline-flex items-center gap-2 text-[#4F46E5] font-semibold text-sm underline hover:text-[#4338ca]"
            >
              Mulai Mabar &rarr;
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
