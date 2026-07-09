"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { GAMES } from "@/games/catalog";
import { makeRoomCode } from "@/lib/code";

export default function Home() {
  const router = useRouter();
  const [joinCode, setJoinCode] = useState("");
  const [light, setLight] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem("theme") === "light";
    setLight(stored);
  }, []);

  function toggleTheme() {
    const next = !light;
    setLight(next);
    const theme = next ? "light" : "dark";
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("theme", theme);
  }

  function startGame(gameId: string) {
    const code = makeRoomCode();
    router.push(`/room/${code}?game=${gameId}`);
  }

  function joinRoom(e: React.FormEvent) {
    e.preventDefault();
    const code = joinCode.trim().toUpperCase();
    if (code.length >= 3) router.push(`/room/${code}`);
  }

  return (
    <main className="mx-auto max-w-5xl px-6 py-14">
      {/* Light/dark toggle — top left */}
      <button
        onClick={toggleTheme}
        aria-label={light ? "Switch to dark mode" : "Switch to light mode"}
        className="fixed left-4 top-4 z-50 rounded-lg border border-[color:var(--border)] bg-[color:var(--surface)] px-3 py-1.5 text-sm font-medium transition hover:bg-[color:var(--surface-hover)]"
      >
        {light ? "🌙 Dark" : "☀️ Light"}
      </button>

      <header className="mb-12 text-center">
        <div className="mb-3 inline-flex animate-float items-center gap-2 rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-1.5 text-sm text-[color:var(--fg-muted)]">
          🎲 play together, instantly
        </div>
        <h1
          style={{ backgroundImage: "var(--heading-gradient)" }}
          className="bg-clip-text pb-1 text-5xl font-black leading-tight tracking-tight text-transparent sm:text-6xl"
        >
          Party Games
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-balance text-lg text-[color:var(--fg-muted)]">
          Quick, real-time multiplayer mini-games. Start a room, share the link,
          play in seconds.
        </p>
      </header>

      <form onSubmit={joinRoom} className="mx-auto mb-12 flex max-w-md gap-2">
        <input
          value={joinCode}
          onChange={(e) => setJoinCode(e.target.value.toUpperCase())}
          placeholder="Got a room code?"
          maxLength={6}
          className="flex-1 rounded-xl border border-[color:var(--border)] bg-[color:var(--surface)] px-4 py-3 text-center font-mono text-lg tracking-widest outline-none ring-1 ring-transparent transition focus:border-violet-400/50 focus:bg-[color:var(--surface-hover)] focus:ring-violet-500/20"
        />
        <button
          type="submit"
          className="rounded-xl bg-violet-600 px-5 py-3 font-semibold transition hover:bg-violet-500 active:scale-95"
        >
          Join
        </button>
      </form>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {GAMES.map((game) => {
          const live = game.status === "live";
          return (
            <button
              key={game.id}
              disabled={!live}
              onClick={() => live && startGame(game.id)}
              className="group relative overflow-hidden rounded-2xl border border-[color:var(--border)] bg-[color:var(--surface)] p-6 text-left transition enabled:hover:-translate-y-1 enabled:hover:border-[color:var(--border-hover)] enabled:hover:bg-[color:var(--surface-hover)] enabled:hover:shadow-xl enabled:hover:shadow-violet-900/20 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div
                className="absolute -right-8 -top-8 h-24 w-24 rounded-full opacity-20 blur-2xl transition-all group-enabled:group-hover:scale-125 group-enabled:group-hover:opacity-50"
                style={{ background: game.accent }}
              />
              <div className="mb-4 text-4xl">{game.emoji}</div>
              <h2 className="mb-1 text-xl font-bold">{game.name}</h2>
              <p className="mb-4 text-sm text-[color:var(--fg-muted)]">{game.blurb}</p>
              <div className="flex items-center justify-between text-sm">
                <span className="text-[color:var(--fg-dim)]">
                  {game.minPlayers}+ players
                </span>
                {live ? (
                  <span className="start-arrow font-semibold">Start →</span>
                ) : (
                  <span className="rounded-full border border-[color:var(--border)] bg-[color:var(--surface)] px-2.5 py-0.5 text-xs text-[color:var(--fg-dim)]">
                    Coming soon
                  </span>
                )}
              </div>
            </button>
          );
        })}
      </div>

      <footer className="mt-20 text-center text-sm text-[color:var(--fg-faint)]">
        An open-source real-time multiplayer games starter
      </footer>

      <div className="fixed top-4 right-4 flex gap-2 z-50">
        <button
          onClick={() => console.error("Demo error", new Error("This is a demo console error"))}
          className="rounded-lg bg-red-500/20 border border-red-400/30 px-3 py-1.5 text-sm font-medium text-red-300 hover:bg-red-500/30 transition"
        >
          Demo error
        </button>
        <button
          onClick={() => fetch("/demo-network-error")}
          className="rounded-lg bg-red-500/20 border border-red-400/30 px-3 py-1.5 text-sm font-medium text-red-300 hover:bg-red-500/30 transition"
        >
          Demo network error
        </button>
      </div>
    </main>
  );
}
