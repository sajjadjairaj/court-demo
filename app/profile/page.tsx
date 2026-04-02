"use client";

import { useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import SectionTag from "@/components/SectionTag";
import PillButton from "@/components/PillButton";
import { user, activityFeed } from "@/lib/mockData";

export default function Profile() {
  const router = useRouter();

  return (
    <Shell>
      {/* Back header */}
      <header className="flex items-center gap-3 py-4">
        <button onClick={() => router.back()} className="font-mono text-xl text-paper">
          ←
        </button>
        <span className="font-sans text-sm font-medium text-paper/70">Your Identity</span>
      </header>

      {/* Identity Card */}
      <div className="bg-mustard rounded-[32px] overflow-hidden transition-shadow duration-200 hover:shadow-xl">
        <div className="p-7 pb-0">
          <SectionTag label="Identity" dotColor="bg-paper" />

          <div className="flex justify-center my-8">
            <svg width="140" height="140" viewBox="0 0 140 140">
              <defs>
                <mask id="stripeMaskProfile">
                  <rect width="140" height="140" fill="white" />
                  {Array.from({ length: 35 }).map((_, i) => (
                    <rect key={i} x="0" y={i * 4 + 2} width="140" height="2" fill="black" />
                  ))}
                </mask>
              </defs>
              <g mask="url(#stripeMaskProfile)">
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
              ["Orbit Tier", user.orbitTier],
              ["NFC Profile", user.nfcCode],
              ["Matches Played", String(user.matchesPlayed)],
              ["Clubs Visited", String(user.clubsVisited)],
              ["$FLY Spent", user.flySpent.toLocaleString()],
            ].map(([label, value]) => (
              <div key={label} className="flex items-center justify-between">
                <span className="font-mono text-[0.7rem] uppercase tracking-wide text-ink/60">{label}</span>
                <span className="font-display text-xl text-ink">{value}</span>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <PillButton variant="ghost" className="border-ink text-ink hover:bg-ink hover:text-mustard">
              Edit Profile
            </PillButton>
          </div>
        </div>
      </div>

      {/* Activity Feed */}
      <div className="mt-8">
        <p className="font-mono uppercase tracking-widest text-[0.7rem] opacity-60 mb-4">
          Recent Activity
        </p>

        <div className="space-y-0">
          {activityFeed.map((item, i) => (
            <div key={i} className="flex items-center gap-3 py-3 border-b border-paper/10">
              <div className="w-9 h-9 rounded-full bg-terracotta/20 flex items-center justify-center shrink-0">
                {item.iconType === "court" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B44C33" strokeWidth="1.5">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <line x1="12" y1="3" x2="12" y2="21" />
                    <line x1="3" y1="12" x2="21" y2="12" />
                  </svg>
                )}
                {item.iconType === "match" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B44C33" strokeWidth="1.5">
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 3c2 3 2 6 0 9s-2 6 0 9" />
                    <path d="M3 12h18" />
                  </svg>
                )}
                {item.iconType === "checkin" && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#B44C33" strokeWidth="1.5">
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                )}
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-display text-xl leading-tight truncate">{item.title}</p>
                <p className="font-mono text-xs opacity-60">{item.date}</p>
              </div>

              <span
                className={`font-mono text-sm shrink-0 ${
                  item.flyAmount > 0 ? "text-mustard" : "text-paper/60"
                }`}
              >
                {item.flyAmount > 0 ? "+" : ""}
                {item.flyAmount} $FLY
              </span>
            </div>
          ))}
        </div>
      </div>
    </Shell>
  );
}
