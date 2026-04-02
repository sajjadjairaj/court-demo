"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import PillButton from "@/components/PillButton";

export default function CheckIn() {
  const router = useRouter();
  const [checkedIn, setCheckedIn] = useState(false);
  const [showReward, setShowReward] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setCheckedIn(true);
    }, 3000);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (checkedIn) {
      const rewardTimer = setTimeout(() => setShowReward(true), 400);
      const redirectTimer = setTimeout(() => router.push("/"), 4500);
      return () => {
        clearTimeout(rewardTimer);
        clearTimeout(redirectTimer);
      };
    }
  }, [checkedIn, router]);

  return (
    <div className="min-h-screen bg-ink flex flex-col items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-display text-4xl text-paper mb-2">
          {checkedIn ? "You're In." : "Tap to Check In"}
        </h1>
        <p className="font-mono text-[0.7rem] uppercase tracking-widest text-paper/60">
          {checkedIn ? "Court 04" : "Court 04 · Padel Haus"}
        </p>
      </div>

      {/* Animated rings */}
      <div className="relative flex items-center justify-center my-16">
        {!checkedIn ? (
          <>
            <div className="absolute w-56 h-56 rounded-full border-2 border-paper/10 animate-pulse-outer" />
            <div className="absolute w-44 h-44 rounded-full border-2 border-paper/20 animate-pulse-middle" />
            <div className="w-24 h-24 rounded-full bg-terracotta flex items-center justify-center animate-pulse-opacity">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#F2EDE4" strokeWidth="1.5">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2z" />
                <path d="M8 12h8M12 8v8" />
              </svg>
            </div>
          </>
        ) : (
          <>
            <div className="w-24 h-24 rounded-full bg-paper flex items-center justify-center transition-all duration-500">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#161413" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
          </>
        )}
      </div>

      {!checkedIn && (
        <>
          <p className="font-mono text-[0.7rem] tracking-[0.15em] text-paper/50 mb-6">
            ACCESS/C-84.992.1X
          </p>
          <p className="font-sans text-sm text-paper/60 mb-8">
            Tap device to NFC reader
          </p>
          <div className="flex flex-col items-center gap-3">
            <PillButton variant="ghost">Pay $FLY Instead</PillButton>
            <button className="font-sans text-sm text-paper/40 underline">
              Having trouble?
            </button>
          </div>
        </>
      )}

      {showReward && (
        <div className="animate-fade-in-up mt-4">
          <span className="inline-block bg-mustard/20 text-mustard font-mono text-sm font-medium rounded-full px-4 py-2">
            +25 $FLY
          </span>
        </div>
      )}
    </div>
  );
}
