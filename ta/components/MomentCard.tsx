"use client";

import { useState } from "react";
import { useApp } from "@/components/AppContext";
import type { Moment } from "@/components/AppContext";

interface MomentCardProps {
  moment: Moment;
}

export default function MomentCard({ moment }: MomentCardProps) {
  const { toggleLike, addComment, removeMoment, setMomentImage } = useApp();
  const [newComment, setNewComment] = useState("");
  const [replaceMode, setReplaceMode] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);

  const c1 = moment.comments[0];
  const c2 = moment.comments[1];
  const c3 = moment.comments[2];

  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) setPreview(URL.createObjectURL(f));
  };

  const saveImage = () => {
    if (file && preview) {
      setMomentImage(moment.id, preview);
      setReplaceMode(false);
      setPreview(null);
      setFile(null);
    }
  };

  const handleComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment.trim()) return;
    addComment(moment.id, newComment.trim());
    setNewComment("");
  };

  return (
    <div className="bg-white border border-[#E2E8F0] rounded-2xl p-4">
      {replaceMode ? (
        <>
          {preview && (
            <img
              src={preview}
              alt="preview"
              className="w-full h-48 object-cover rounded-xl mb-2"
            />
          )}
          <label className="block text-sm text-[#64748B] mb-1">
            Pilih gambar baru
          </label>
          <input
            type="file"
            accept="image/*"
            onChange={handleFile}
            className="mb-3 block w-full text-sm text-[#64748B] file:mr-3 file:py-2 file:px-4 file:rounded file:border-0 file:text-xs file:font-semibold file:bg-[#4F46E5] file:text-white"
          />
          <button
            onClick={saveImage}
            className="text-xs bg-[#4F46E5] text-white px-2 py-1 rounded"
          >
            Simpan
          </button>
          <button
            onClick={() => {
              setReplaceMode(false);
              setPreview(null);
              setFile(null);
            }}
            className="text-xs text-[#64748B] ml-2 hover:underline"
          >
            Batal
          </button>
        </>
      ) : (
        <img
          src={moment.imageUrl}
          alt={moment.judul}
          className="w-full h-48 object-cover rounded-xl mb-3"
        />
      )}
      <div className="flex justify-between items-start mb-2">
        <span className="text-xs font-semibold bg-[#4F46E5]/10 text-[#4F46E5] px-2 py-1 rounded">
          {moment.game}
        </span>
        <button
          onClick={() => removeMoment(moment.id)}
          className="text-xs text-[#64748B] hover:text-[#0F172A] underline"
        >
          Hapus
        </button>
      </div>
      <h3 className="font-bold text-[#0F172A] text-base mb-1">{moment.judul}</h3>
      <p className="text-[#64748B] text-sm mb-3">{moment.deskripsi}</p>
      <button
        onClick={() => setReplaceMode(true)}
        className="text-xs text-[#64748B] underline hover:text-[#0F172A] mb-3 block"
      >
        Ganti Gambar
      </button>
      <div className="flex items-center gap-2 mb-3">
        <button
          onClick={() => toggleLike(moment.id)}
          className="flex items-center gap-1.5 text-xs font-medium text-[#64748B] hover:text-[#4F46E5]"
        >
          <span className={moment.liked ? "text-[#4F46E5]" : "text-[#64748B]"}>
            ★
          </span>
          <span>{moment.likes}</span> Suka
        </button>
      </div>
      <div className="border-t border-[#E2E8F0] pt-3">
        {c1 && <p className="text-xs text-[#64748B] mb-1">{c1}</p>}
        {c2 && <p className="text-xs text-[#64748B] mb-1">{c2}</p>}
        {c3 && <p className="text-xs text-[#64748B] mb-2">{c3}</p>}
        <form onSubmit={handleComment} className="flex gap-2">
          <input
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            placeholder="Komentar..."
            className="flex-1 border border-[#E2E8F0] rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#4F46E5]"
          />
          <button
            className="bg-[#4F46E5] text-white px-3 py-2 rounded-lg text-xs font-semibold hover:bg-[#4338ca] transition"
          >
            Kirim
          </button>
        </form>
      </div>
    </div>
  );
}
