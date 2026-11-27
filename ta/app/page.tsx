"use client";

import Link from "next/link";
import { useApp } from "@/components/AppContext";
import LobbyCard from "@/components/LobbyCard";
import MomentCard from "@/components/MomentCard";

export default function Home() {
  const { lobbies, moments } = useApp();

  const l1 = lobbies[0];
  const l2 = lobbies[1];
  const l3 = lobbies[2];
  const l4 = lobbies[3];
  const l5 = lobbies[4];

  const m1 = moments[0];
  const m2 = moments[1];
  const m3 = moments[2];
  const m4 = moments[3];
  const m5 = moments[4];

  return (
    <div className="min-h-full flex flex-col overflow-x-hidden">
      <section className="px-4 py-10 md:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Hero */}
          <div className="text-center md:text-left mb-14 md:mb-20">
            <h1 className="font-[var(--font-inter)] font-bold text-4xl md:text-6xl text-[#0F172A] leading-tight mb-6">
              Bareng mabar,<br className="hidden md:block" />seru bareng.
            </h1>
            <p className="text-[#64748B] text-lg md:text-xl max-w-2xl mx-auto md:mx-0 mb-10">
              Temukan teman main, buat lobby gaming, dan bagikan momen
              terbaikmu bersama komunitas ShowCaseMabar.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center md:justify-start">
              <Link
                href="/mabar"
                className="flex-1 sm:flex-none px-7 py-4 bg-[#4F46E5] text-white rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#4338ca] transition shadow-lg shadow-[#4F46E5]/25"
              >
                Buat Lobby Mabar
              </Link>
              <Link
                href="/upload"
                className="flex-1 sm:flex-none px-7 py-4 border border-[#E2E8F0] text-[#0F172A] rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#F1F5F9] transition"
              >
                Upload Momen
              </Link>
            </div>
          </div>

          {/* Statistik komunitas */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-14 md:mb-20">
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
              <p className="text-[#64748B] text-sm font-medium uppercase tracking-wide">
                Lobby Mabar Aktif
              </p>
              <p className="font-[var(--font-inter)] font-bold text-4xl text-[#0F172A] mt-1">
                {lobbies.length}
              </p>
            </div>
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
              <p className="text-[#64748B] text-sm font-medium uppercase tracking-wide">
                Momen Dibagikan
              </p>
              <p className="font-[var(--font-inter)] font-bold text-4xl text-[#0F172A] mt-1">
                {moments.length}
              </p>
            </div>
          </div>

          {/* Jadwal Mabar Malam Ini */}
          <div className="mb-14 md:mb-20">
            <h2 className="font-[var(--font-inter)] font-bold text-3xl text-[#0F172A] mb-7">
              Jadwal Mabar Malam Ini
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {l1 && <LobbyCard lobby={l1} />}
              {l2 && <LobbyCard lobby={l2} />}
              {l3 && <LobbyCard lobby={l3} />}
              {l4 && <LobbyCard lobby={l4} />}
              {l5 && <LobbyCard lobby={l5} />}
              {!lobbies.length && (
                <div className="lg:col-span-3 flex flex-col items-center justify-center py-16 text-center rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-[#F1F5F9]">
                  <p className="text-[#64748B] mb-4">
                    Belum ada lobby mabar malam ini.
                  </p>
                  <p className="text-sm text-[#94A3B8] mb-5">
                    Jadilah yang pertama membuat lobby agar komunitas semakin
                    seru.
                  </p>
                  <Link
                    href="/mabar"
                    className="text-[#4F46E5] font-semibold text-sm underline hover:text-[#4338ca]"
                  >
                    Buat Lobby Sekarang &rarr;
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Postingan momen hasil unggahan user */}
          <div>
            <h2 className="font-[var(--font-inter)] font-bold text-3xl text-[#0F172A] mb-7">
              Postingan Momen Komunitas
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {m1 && <MomentCard moment={m1} />}
              {m2 && <MomentCard moment={m2} />}
              {m3 && <MomentCard moment={m3} />}
              {m4 && <MomentCard moment={m4} />}
              {m5 && <MomentCard moment={m5} />}
              {!moments.length && (
                <div className="lg:col-span-3 flex flex-col items-center justify-center py-16 text-center rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-[#F1F5F9]">
                  <p className="text-[#64748B] mb-4">
                    Belum ada momen yang dibagikan.
                  </p>
                  <p className="text-sm text-[#94A3B8] mb-5">
                    Unggah momen gaming terbaikmu dan bagikan ke komunitas.
                  </p>
                  <Link
                    href="/upload"
                    className="text-[#4F46E5] font-semibold text-sm underline hover:text-[#4338ca]"
                  >
                    Upload Momen Sekarang &rarr;
                  </Link>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
