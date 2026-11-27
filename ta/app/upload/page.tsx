"use client";

import { useState } from "react";
import Link from "next/link";
import { useApp } from "@/components/AppContext";

export default function Upload() {
  const { addMoment } = useApp();

  const [preview, setPreview] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [game, setGame] = useState("");
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [sent, setSent] = useState(false);

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) {
      setPreview(URL.createObjectURL(f));
    } else {
      setPreview("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!file || !judul) return;
    addMoment({
      id: "moment-" + Date.now(),
      imageUrl: preview,
      game,
      judul,
      deskripsi,
      likes: 0,
      liked: false,
      comments: [],
    });
    setSent(true);
    setFile(null);
    setPreview("");
    setGame("");
    setJudul("");
    setDeskripsi("");
  };

  return (
    <div className="min-h-full flex flex-col overflow-x-hidden">
      <section className="px-4 py-10 md:px-6 lg:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="mb-8">
            <h1 className="font-[var(--font-inter)] font-bold text-3xl text-[#0F172A] mb-2">
              Upload Momen
            </h1>
            <p className="text-[#64748B]">
              Unggah foto momen gaming terbaikmu dan bagikan ke komunitas.
            </p>
          </div>

          {sent ? (
            <div className="bg-[#4F46E5]/10 border border-[#4F46E5]/20 rounded-2xl p-6 text-center">
              <p className="text-[#4F46E5] font-semibold mb-2">
                Momen berhasil diunggah!
              </p>
              <button
                onClick={() => setSent(false)}
                className="text-xs text-[#4F46E5] underline hover:text-[#4338ca]"
              >
                Unggah lagi
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="bg-white border border-[#E2E8F0] rounded-2xl p-6">
              <div className="mb-5">
                <label className="block text-sm font-medium text-[#0F172A] mb-2">
                  Pilih Gambar
                </label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleFile}
                  className="block w-full text-sm text-[#64748B] file:mr-3 file:py-2 file:px-4 file:rounded-lg file:border-0 file:text-sm file:font-semibold file:bg-[#4F46E5] file:text-white hover:file:bg-[#4338ca] cursor-pointer"
                />
              </div>

              {preview && (
                <div className="mb-5">
                  <img
                    src={preview}
                    alt="preview"
                    className="w-full h-48 object-cover rounded-xl border border-[#E2E8F0]"
                  />
                </div>
              )}

              <div className="mb-5">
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

              <div className="mb-5">
                <label className="block text-sm font-medium text-[#0F172A] mb-1">
                  Judul Momen
                </label>
                <input
                  type="text"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                  placeholder="Contoh: Clip epik clutch terakhir"
                  className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>

              <div className="mb-6">
                <label className="block text-sm font-medium text-[#0F172A] mb-1">
                  Deskripsi Singkat
                </label>
                <textarea
                  value={deskripsi}
                  onChange={(e) => setDeskripsi(e.target.value)}
                  placeholder="Ceritakan momen ini secara singkat..."
                  rows={3}
                  className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#4F46E5] text-white py-3 rounded-2xl font-semibold text-sm sm:text-base hover:bg-[#4338ca] transition"
              >
                Posting Momen
              </button>
            </form>
          )}
        </div>
      </section>
    </div>
  );
}
