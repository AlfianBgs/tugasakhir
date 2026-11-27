"use client";

import { createContext, useContext, useState, type ReactNode } from "react";

export interface Lobby {
  id: string;
  game: string;
  jam: string;
  judul: string;
  catatan: string;
  slot: number;
}

export interface Moment {
  id: string;
  imageUrl: string;
  game: string;
  judul: string;
  deskripsi: string;
  likes: number;
  liked: boolean;
  comments: string[];
}

interface Ctx {
  lobbies: Lobby[];
  moments: Moment[];
  addLobby: (lobby: Lobby) => void;
  removeLobby: (id: string) => void;
  joinLobby: (id: string) => void;
  closeLobby: (id: string) => void;
  addMoment: (moment: Moment) => void;
  removeMoment: (id: string) => void;
  setMomentImage: (id: string, url: string) => void;
  toggleLike: (id: string) => void;
  addComment: (momentId: string, text: string) => void;
}

const Ctx = createContext<Ctx | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [lobbies, setLobbies] = useState<Lobby[]>([]);
  const [moments, setMoments] = useState<Moment[]>([]);

  const addLobby = (lobby: Lobby) => setLobbies((prev) => [...prev, lobby]);

  const removeLobby = (id: string) =>
    setLobbies((prev) => prev.filter((x) => x.id !== id));

  const closeLobby = removeLobby;

  const joinLobby = (id: string) =>
    setLobbies((prev) => {
      const next = [...prev];
      for (let i = 0; i < next.length; i++) {
        if (next[i].id === id && next[i].slot < 5) {
          next[i] = { ...next[i], slot: next[i].slot + 1 };
        }
      }
      return next;
    });

  const addMoment = (moment: Moment) => setMoments((prev) => [moment, ...prev]);

  const removeMoment = (id: string) =>
    setMoments((prev) => prev.filter((x) => x.id !== id));

  const setMomentImage = (id: string, url: string) =>
    setMoments((prev) => {
      const next = [...prev];
      for (let i = 0; i < next.length; i++) {
        if (next[i].id === id) next[i] = { ...next[i], imageUrl: url };
      }
      return next;
    });

  const toggleLike = (id: string) =>
    setMoments((prev) => {
      const next = [...prev];
      for (let i = 0; i < next.length; i++) {
        if (next[i].id === id) {
          next[i] = {
            ...next[i],
            liked: !next[i].liked,
            likes: next[i].liked ? next[i].likes - 1 : next[i].likes + 1,
          };
        }
      }
      return next;
    });

  const addComment = (momentId: string, text: string) =>
    setMoments((prev) => {
      const next = [...prev];
      for (let i = 0; i < next.length; i++) {
        if (next[i].id === momentId) {
          next[i] = { ...next[i], comments: [...next[i].comments, text] };
        }
      }
      return next;
    });

  return (
    <Ctx.Provider
      value={{
        lobbies,
        moments,
        addLobby,
        removeLobby,
        joinLobby,
        closeLobby,
        addMoment,
        removeMoment,
        setMomentImage,
        toggleLike,
        addComment,
      }}
    >
      {children}
    </Ctx.Provider>
  );
}

export function useApp() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useApp harus digunakan di dalam AppProvider");
  return c;
}
