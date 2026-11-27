"use client";

import { useState } from "react";
import Link from "next/link";

export default function Login() {
  const [mode, setMode] = useState<"login" | "daftar">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      alert("Email dan kata sandi wajib diisi.");
      return;
    }
    if (mode === "daftar" && password !== confirmPassword) {
      alert("Konfirmasi kata sandi tidak cocok.");
      return;
    }
    alert(
      mode === "login" ? "Login berhasil (demo)." : "Pendaftaran berhasil (demo)."
    );
  };

  return (
    <div className="login-bg flex min-h-[100vh] items-center justify-center px-4 overflow-x-hidden">
      <div className="max-w-md w-full bg-white border border-[#E2E8F0] rounded-2xl p-6 md:p-8 shadow-xl">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center gap-2 mb-2">
            <span className="font-[var(--font-inter)] font-bold text-[#0F172A] text-2xl">
              ShowCase
            </span>
            <span className="font-[var(--font-inter)] font-bold text-[#4F46E5] text-2xl">
              Mabar
            </span>
          </div>
          <h2 className="font-[var(--font-inter)] font-bold text-xl text-[#0F172A]">
            {mode === "login" ? "Masuk" : "Daftar"}
          </h2>
          <p className="text-[#64748B] text-sm">
            Selamat datang kembali ke komunitas mabar.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-[#0F172A] mb-1"
            >
              Email / Username
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="contoh@email.com"
              required
              className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="block text-sm font-medium text-[#0F172A] mb-1"
            >
              Kata Sandi
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
              className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
            />
          </div>

          {mode === "daftar" && (
            <div>
              <label
                htmlFor="confirmPassword"
                className="block text-sm font-medium text-[#0F172A] mb-1"
              >
                Konfirmasi Kata Sandi
              </label>
              <input
                id="confirmPassword"
                type="password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                required
                className="w-full border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
              />
            </div>
          )}

          <button
            type="submit"
            className="w-full bg-[#4F46E5] text-white py-3 rounded-xl font-semibold text-sm sm:text-base hover:bg-[#4338ca] transition"
          >
            {mode === "login" ? "Masuk" : "Daftar"}
          </button>
        </form>

        <p className="text-center text-sm text-[#64748B] mt-5">
          {mode === "login" ? "Belum punya akun? " : "Sudah punya akun? "}
          <button
            onClick={() =>
              setMode(mode === "login" ? "daftar" : "login")
            }
            className="text-[#4F46E5] font-semibold underline hover:text-[#4338ca]"
          >
            {mode === "login" ? "Daftar sekarang" : "Masuk"}
          </button>
        </p>

        <p className="text-center text-xs text-[#94A3B8] mt-6">
          Setelah masuk, Anda dapat membuat lobby dan mengunggah momen.
        </p>

        <p className="text-center text-xs text-[#64748B] mt-4">
          Latar belakang gambar halaman login diatur melalui class{" "}
          <code className="bg-[#F1F5F9] px-1 py-0.5 rounded">.login-bg</code> di{" "}
          <code className="bg-[#F1F5F9] px-1 py-0.5 rounded">app/globals.css</code>.
        </p>
      </div>
    </div>
  );
}
