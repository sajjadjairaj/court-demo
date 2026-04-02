"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import Header from "@/components/Header";
import SectionTag from "@/components/SectionTag";
import MonoTag from "@/components/MonoTag";
import MatchRow from "@/components/MatchRow";
import PillButton from "@/components/PillButton";
import { matches } from "@/lib/mockData";

export default function Home() {
  const [favorited, setFavorited] = useState(false);
  const router = useRouter();

  return (
    <Shell>
      <Header />

      <div className="flex flex-col gap-6 mt-2">
        {/* Card 1 — Active Reservation */}
        <div className="bg-terracotta rounded-[32px] p-7 overflow-hidden relative transition-shadow duration-200 hover:shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <SectionTag label="Reservation" dotColor="bg-paper" />
            <button
              onClick={() => setFavorited(!favorited)}
              className="transition-transform duration-200 active:scale-125"
            >
              {favorited ? (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="#F2EDE4" stroke="#F2EDE4" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              ) : (
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#F2EDE4" strokeWidth="1.5">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                </svg>
              )}
            </button>
          </div>

          <h2 className="font-display text-[3.5rem] leading-[0.9] text-paper">
            Court 04 &amp;<br />Clubhouse
          </h2>

          <hr className="border-paper/30 my-5" />

          <div className="relative rounded-t-[100px] overflow-hidden">
            <div className="absolute inset-0 border-2 border-paper/50 rounded-full scale-110 rotate-6 pointer-events-none z-10" />
            <img
              src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80"
              alt="Court 04"
              className="w-full h-48 object-cover vintage-filter rounded-t-[100px]"
            />
          </div>

          <h3 className="font-display text-5xl text-paper mt-5">Today, 14:00</h3>
          <p className="font-mono uppercase tracking-widest text-[0.7rem] opacity-70 mt-2 text-paper">
            Check-in Sequence
          </p>

          <div className="flex gap-3 mt-5">
            <PillButton variant="ghost">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="12" y1="1" x2="12" y2="23" />
                <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
              </svg>
              Pay $FLY
            </PillButton>
            <PillButton variant="solid" onClick={() => router.push("/checkin")}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
              </svg>
              Tap to Unlock
            </PillButton>
          </div>

          <span className="absolute right-[-1.5rem] top-[45%] rotate-[-90deg] font-mono text-[0.65rem] tracking-[0.1em] opacity-60 text-paper whitespace-nowrap">
            ACCESS/C-84.992.1X
          </span>
        </div>

        {/* Card 2 — Open Matches */}
        <div className="perforated bg-stone text-ink rounded-[32px] p-7 relative overflow-hidden transition-shadow duration-200 hover:shadow-xl">
          <SectionTag label="Flynet Orbit" dotColor="bg-ink" />

          <h2 className="font-display text-[4rem] leading-none mt-3">
            Open<br />Matches
          </h2>

          <div className="grid grid-cols-3 gap-2 mt-5">
            <MonoTag label="Lvl. II" />
            <MonoTag label="Synced" variant="square" />
            <MonoTag label="1.2km" />
          </div>

          <div className="mt-4">
            {matches.map((m) => (
              <MatchRow
                key={m.id}
                title={m.name}
                subtitle={m.description}
                href={`/match/${m.id}`}
              />
            ))}
          </div>

          <div className="absolute bottom-4 right-4 opacity-[0.04] rotate-12 pointer-events-none">
            <svg width="160" height="160" viewBox="0 0 160 160">
              <circle cx="80" cy="80" r="70" fill="none" stroke="currentColor" strokeWidth="1" strokeDasharray="4 4" />
              <path id="orbitPathHome" d="M80,10 a70,70 0 1,1 0,140 a70,70 0 1,1 0,-140" fill="none" />
              <text fontSize="6" fill="currentColor">
                <textPath href="#orbitPathHome">
                  FLYNET ORBIT • MATCHMAKING • FLYNET ORBIT • MATCHMAKING •
                </textPath>
              </text>
            </svg>
          </div>

          <div className="flex justify-end mt-4">
            <button
              onClick={() => router.push("/discover")}
              className="font-sans text-sm font-medium text-ink opacity-70 hover:opacity-100 transition-opacity inline-flex items-center gap-1"
            >
              Discover More <span className="font-mono">→</span>
            </button>
          </div>
        </div>

        {/* Card 3 — Identity */}
        <div className="bg-mustard rounded-[32px] overflow-hidden transition-shadow duration-200 hover:shadow-xl">
          <div className="p-7 pb-0">
            <SectionTag label="Identity" dotColor="bg-paper" />

            <div className="flex justify-center my-8">
              <svg width="140" height="140" viewBox="0 0 140 140">
                <defs>
                  <mask id="stripeMask">
                    <rect width="140" height="140" fill="white" />
                    {Array.from({ length: 35 }).map((_, i) => (
                      <rect key={i} x="0" y={i * 4 + 2} width="140" height="2" fill="black" />
                    ))}
                  </mask>
                </defs>
                <g mask="url(#stripeMask)">
                  <circle cx="70" cy="70" r="60" fill="none" stroke="#161413" strokeWidth="8" />
                  <circle cx="70" cy="70" r="45" fill="none" stroke="#161413" strokeWidth="6" />
                  <polygon points="70,25 108,47.5 108,92.5 70,115 32,92.5 32,47.5" fill="none" stroke="#161413" strokeWidth="4" />
                  <circle cx="70" cy="70" r="15" fill="#161413" />
                </g>
              </svg>
            </div>
          </div>

          <div className="w-full bg-ink h-10" />

          <div className="p-7 pt-5">
            <div className="space-y-3">
              {[
                ["Network Status", "Connected"],
                ["Orbit Tier", "Insider"],
                ["NFC Profile", "88-B.49"],
              ].map(([label, value]) => (
                <div key={label} className="flex items-center justify-between">
                  <span className="font-mono text-[0.7rem] uppercase tracking-wide text-ink/60">{label}</span>
                  <span className="font-display text-xl text-ink">{value}</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between mt-6">
              <PillButton variant="ghost" className="border-ink text-ink hover:bg-ink hover:text-mustard">
                View History
              </PillButton>
              <button
                onClick={() => router.push("/profile")}
                className="w-10 h-10 rounded-full border border-ink/30 flex items-center justify-center font-mono text-xl text-ink opacity-60 hover:opacity-100 hover:translate-x-1 transition-all duration-200"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </Shell>
  );
}
