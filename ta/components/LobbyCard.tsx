"use client";

import { useApp } from "@/components/AppContext";
import type { Lobby } from "@/components/AppContext";

interface LobbyCardProps {
  lobby: Lobby;
}

export default function LobbyCard({ lobby }: LobbyCardProps) {
  const { joinLobby, closeLobby } = useApp();
  const isFull = lobby.slot >= 5;

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-5">
      <div className="flex justify-between items-start mb-3">
        <span className="text-xs font-semibold bg-[#4F46E5]/10 text-[#4F46E5] px-2 py-1 rounded">
          {lobby.game}
        </span>
        <button
          onClick={() => closeLobby(lobby.id)}
          className="text-xs text-[#64748B] hover:text-[#0F172A] underline"
        >
          Tutup Room
        </button>
      </div>
      <h3 className="font-bold text-[#0F172A] text-base mb-1">{lobby.judul}</h3>
      <p className="text-[#64748B] text-sm mb-3">
        🕒 {lobby.jam} &middot; {lobby.catatan}
      </p>
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xs text-[#0F172A]">{lobby.slot}/5 slot</span>
      </div>
      <button
        onClick={() => joinLobby(lobby.id)}
        disabled={isFull}
        className={`w-full py-2 rounded-xl font-semibold text-sm border transition ${
          isFull
            ? "border-[#E2E8F0] text-[#94A3B8] bg-[#F8FAFC]"
            : "bg-[#4F46E5] border-[#4F46E5] text-white hover:bg-[#4338ca]"
        }`}
      >
        {isFull ? "Penuh" : "Ikut Lobby"}
      </button>
    </div>
  );
}
