"use client";

import { useParams, useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import PillButton from "@/components/PillButton";
import Avatar from "@/components/Avatar";
import { matches } from "@/lib/mockData";

export default function MatchDetail() {
  const params = useParams();
  const router = useRouter();
  const match = matches.find((m) => m.id === params.id) || matches[0];

  const emptySpots = match.spotsTotal - match.spotsFilled;
  const fillPct = (match.spotsFilled / match.spotsTotal) * 100;

  return (
    <Shell>
      {/* Back header */}
      <header className="flex items-center gap-3 py-4">
        <button onClick={() => router.back()} className="font-mono text-xl text-paper">
          ←
        </button>
        <span className="font-sans text-sm font-medium text-paper/70">Open Match</span>
      </header>

      {/* Hero */}
      <div className="bg-terracotta rounded-[32px] p-7 transition-shadow duration-200 hover:shadow-xl">
        <h1 className="font-display text-[3rem] leading-[0.95] text-paper">{match.name}</h1>

        <span className="inline-block mt-3 border border-paper/40 rounded-full px-3 py-1 font-mono text-[0.7rem] uppercase text-paper/80">
          {match.sport} · {match.orbitMatchScore >= 90 ? "Competitive" : "Social"}
        </span>

        <div className="flex items-center gap-4 mt-5 text-paper/80">
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <circle cx="12" cy="12" r="10" />
              <path d="M12 6v6l4 2" />
            </svg>
            <span className="font-sans text-sm">{match.time}</span>
          </div>
          <div className="flex items-center gap-2">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
              <circle cx="12" cy="10" r="3" />
            </svg>
            <span className="font-sans text-sm">{match.court}</span>
          </div>
        </div>

        <p className="font-sans text-sm text-paper/70 mt-4">
          {match.spotsFilled} of {match.spotsTotal} spots filled
        </p>
        <div className="w-full h-1 bg-paper/30 rounded-full mt-2">
          <div className="h-1 bg-paper rounded-full transition-all" style={{ width: `${fillPct}%` }} />
        </div>
      </div>

      {/* Players */}
      <div className="bg-stone text-ink rounded-[32px] p-6 mt-4 transition-shadow duration-200 hover:shadow-xl">
        <h2 className="font-display text-3xl mb-4">In This Match</h2>

        <div className="space-y-4">
          {match.players.map((player) => (
            <div key={player.name} className="flex items-center gap-3">
              <Avatar initial={player.initial} size={40} />
              <div className="flex-1">
                <span className="font-sans text-sm font-medium">{player.name}</span>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="font-mono text-[0.65rem] uppercase border border-ink/15 rounded-full px-2 py-0.5">
                    Lvl. {player.level}
                  </span>
                  <span className="font-mono text-[0.65rem] text-green-700">
                    Orbit Match: {player.orbitScore}%
                  </span>
                </div>
              </div>
            </div>
          ))}

          {Array.from({ length: emptySpots }).map((_, i) => (
            <div key={`empty-${i}`} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full border-2 border-dashed border-ink/30 flex items-center justify-center">
                <span className="text-ink/40 text-lg">+</span>
              </div>
              <span className="font-sans text-sm text-ink/40">Open</span>
            </div>
          ))}
        </div>
      </div>

      {/* Flynet Match Score */}
      <div className="bg-ink border border-paper/10 rounded-[32px] p-6 mt-4 transition-shadow duration-200 hover:shadow-xl">
        <h2 className="font-display text-2xl text-paper">Your Orbit Match</h2>

        <div className="font-display text-[5rem] leading-none text-mustard mt-2">
          {match.orbitMatchScore}%
        </div>

        <div className="space-y-3 mt-6">
          {[
            ["Playing Style", match.orbitMatchScore >= 90 ? "Aggressive Baseline" : "All-Court"],
            ["Level", `Level ${match.players[0]?.level || "II"}`],
            ["Network Overlap", `${Math.floor(match.orbitMatchScore * 0.7)}%`],
          ].map(([label, value]) => (
            <div key={label} className="flex items-center justify-between">
              <span className="font-mono text-[0.7rem] uppercase tracking-wide text-paper/50">{label}</span>
              <span className="font-mono text-sm text-paper">{value}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 space-y-3">
        <button className="w-full rounded-full bg-paper text-ink font-sans text-sm font-medium py-3.5 shadow-lg hover:shadow-xl transition-all">
          Join Match — {match.costToJoin} $FLY
        </button>
        <button className="w-full rounded-full border border-paper font-sans text-sm font-medium py-3 text-paper hover:bg-paper hover:text-ink transition-all">
          View Court
        </button>
      </div>
    </Shell>
  );
}
