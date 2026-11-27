"use client";

import { useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/AppContext";
import LobbyCard from "@/components/LobbyCard";

export default function Mabar() {
  const { addLobby, lobbies, joinLobby, closeLobby } = useApp();

  const [showForm, setShowForm] = useState(false);
  const [game, setGame] = useState("");
  const [jam, setJam] = useState("");
  const [judul, setJudul] = useState("");
  const [catatan, setCatatan] = useState("");

  const l1 = lobbies[0];
  const l2 = lobbies[1];
  const l3 = lobbies[2];
  const l4 = lobbies[3];
  const l5 = lobbies[4];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!game || !jam || !judul) return;
    addLobby({
      id: "lobby-" + Date.now(),
      game,
      jam,
      judul,
      catatan,
      slot: 1,
    });
    setGame("");
    setJam("");
    setJudul("");
    setCatatan("");
    setShowForm(false);
  };

  return (
    <div className="min-h-full flex flex-col overflow-x-hidden">
      <section className="px-4 py-10 md:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8">
            <h1 className="font-[var(--font-inter)] font-bold text-3xl text-[#0F172A] mb-2">
              Mabar
            </h1>
            <p className="text-[#64748B]">
              Buat lobby gaming dan undang teman untuk bermain bareng.
            </p>
          </div>

          {/* Tombol + buat lobby */}
          <div className="mb-8">
            <button
              onClick={() => setShowForm(!showForm)}
              className="flex w-full items-center gap-2 px-5 py-3 bg-[#4F46E5] text-white rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#4338ca] transition"
            >
              <span>+</span> Buat Lobby Mabar
            </button>
          </div>

          {/* Formulir buat lobby */}
          {showForm && (
            <div className="bg-white border border-[#E2E8F0] rounded-2xl p-6 mb-8">
              <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#0F172A] mb-1">
                    Judul Lobby
                  </label>
                  <input
                    type="text"
                    value={judul}
                    onChange={(e) => setJudul(e.target.value)}
                    placeholder="Contoh: MLBB Rank Push Malam Ini"
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] mb-1">
                    Pilih Game
                  </label>
                  <select
                    value={game}
                    onChange={(e) => setGame(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  >
                    <option value="">Pilih game</option>
                    <option value="Mobile Legends">Mobile Legends</option>
                    <option value="PUBG Mobile">PUBG Mobile</option>
                    <option value="Free Fire">Free Fire</option>
                    <option value="Valorant">Valorant</option>
                    <option value="Genshin Impact">Genshin Impact</option>
                    <option value="Lainnya">Lainnya</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#0F172A] mb-1">
                    Jam Mulai
                  </label>
                  <input
                    type="time"
                    value={jam}
                    onChange={(e) => setJam(e.target.value)}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-[#0F172A] mb-1">
                    Catatan / Kode Room
                  </label>
                  <textarea
                    value={catatan}
                    onChange={(e) => setCatatan(e.target.value)}
                    placeholder="Contoh: Kode room 1234, pakai vc"
                    rows={2}
                    className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                  />
                </div>
                <div className="md:col-span-2 flex gap-3">
                  <button
                    type="submit"
                    className="flex-1 bg-[#4F46E5] text-white py-3 rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#4338ca] transition"
                  >
                    Buat Lobby
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="flex-1 border border-[#E2E8F0] text-[#0F172A] py-3 rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#F1F5F9] transition"
                  >
                    Batal
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Daftar room aktif */}
          <h2 className="font-[var(--font-inter)] font-bold text-2xl text-[#0F172A] mb-6">
            Room Aktif
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {l1 && <LobbyCard lobby={l1} />}
            {l2 && <LobbyCard lobby={l2} />}
            {l3 && <LobbyCard lobby={l3} />}
            {l4 && <LobbyCard lobby={l4} />}
            {l5 && <LobbyCard lobby={l5} />}
            {!lobbies.length && (
              <div className="lg:col-span-3 flex flex-col items-center justify-center py-14 text-center rounded-2xl border-2 border-dashed border-[#E2E8F0] bg-[#F1F5F9]">
                <p className="text-[#64748B] mb-3">Belum ada room aktif.</p>
                <p className="text-sm text-[#94A3B8] mb-4">
                  Buat lobby pertama melalui tombol di atas.
                </p>
                <button
                  onClick={() => setShowForm(true)}
                  className="text-[#4F46E5] font-semibold text-sm underline hover:text-[#4338ca]"
                >
                  Buat Lobby Sekarang
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
