"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import { courts } from "@/lib/mockData";

interface CourtSlot {
  code: string;
  surface: string;
  price: number;
  status: "available" | "selected" | "booked";
}

export default function CourtDetail() {
  const params = useParams();
  const router = useRouter();
  const court = courts.find((c) => c.id === params.id) || courts[0];

  const [selectedTime, setSelectedTime] = useState(court.availableSlots[1] || court.availableSlots[0]);

  const surfaces = ["Clay", "Hard", "Grass", "Clay"];
  const courtSlots: CourtSlot[] = [
    { code: "C.01", surface: surfaces[0], price: 800, status: "available" },
    { code: "C.02", surface: surfaces[1], price: 650, status: "available" },
    { code: "C.03", surface: surfaces[2], price: 0, status: "booked" },
    { code: "C.04", surface: surfaces[3], price: 1200, status: "available" },
  ];

  const [selected, setSelected] = useState<string>("C.02");

  const selectedCourt = courtSlots.find((c) => c.code === selected);
  const displayName = selected ? `Court ${selected.split(".")[1]}` : "";

  const allTimes = ["08:00", "09:00", "10:00", "11:00", "12:00", "14:00", "16:00", "18:00"];
  const displayTimes = allTimes.filter(
    (t) => court.availableSlots.includes(t) || ["08:00", "09:00", "10:00", "11:00"].includes(t)
  );
  const uniqueTimes = Array.from(new Set([...displayTimes])).sort();

  return (
    <Shell>
      {/* Header */}
      <header className="flex justify-between items-center py-4 px-2">
        <button
          onClick={() => router.back()}
          className="w-10 h-10 rounded-full border border-paper/30 flex justify-center items-center hover:bg-paper/10 transition-colors"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M19 12H5M12 19l-7-7 7-7" />
          </svg>
        </button>
        <div className="font-display text-2xl tracking-tight leading-none">Select Court</div>
        <div className="w-10 h-10" />
      </header>

      {/* Main Card */}
      <section className="bg-terracotta rounded-[32px] p-7 flex flex-col relative overflow-hidden min-h-[680px]">
        {/* Top row */}
        <div className="flex justify-between items-center mb-6 text-sm font-medium tracking-wide">
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-paper" />
            Available
          </div>
          <div className="font-mono text-xs border border-paper/30 rounded-full px-3 py-1">
            {court.club.split(" ").slice(-1)[0]}
          </div>
        </div>

        {/* Time slots */}
        <div className="flex gap-4 mb-8 overflow-x-auto pb-2" style={{ scrollbarWidth: "none" }}>
          {uniqueTimes.map((time) => {
            const isAvailable = court.availableSlots.includes(time);
            const isSelected = selectedTime === time;
            return (
              <button
                key={time}
                onClick={() => isAvailable && setSelectedTime(time)}
                disabled={!isAvailable}
                className={`font-display text-4xl whitespace-nowrap transition-opacity ${
                  isSelected
                    ? "border-b-2 border-paper pb-1 opacity-100"
                    : isAvailable
                    ? "opacity-50 hover:opacity-100"
                    : "opacity-20 cursor-not-allowed"
                }`}
              >
                {time}
              </button>
            );
          })}
        </div>

        {/* Court Grid */}
        <div
          className="w-full aspect-square border border-paper/30 rounded-2xl relative mb-6 overflow-hidden"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(242,237,228,0.1) 1px, transparent 1px), linear-gradient(to bottom, rgba(242,237,228,0.1) 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        >
          <div className="absolute inset-0 flex flex-wrap p-4 gap-4">
            {courtSlots.map((slot) => {
              const isSelected = selected === slot.code;
              const isBooked = slot.status === "booked";

              if (isBooked) {
                return (
                  <button
                    key={slot.code}
                    disabled
                    className="w-[calc(50%-0.5rem)] h-[calc(50%-0.5rem)] border border-paper/20 rounded-xl relative flex flex-col justify-between p-3 opacity-50 cursor-not-allowed"
                  >
                    <div className="flex justify-between w-full">
                      <span className="font-mono text-[0.65rem] uppercase tracking-widest opacity-70">
                        {slot.surface}
                      </span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M18 6L6 18M6 6l12 12" />
                      </svg>
                    </div>
                    <div className="text-left w-full">
                      <div className="font-display text-3xl leading-none mb-1">{slot.code}</div>
                      <div className="font-mono text-[0.65rem] uppercase opacity-70">Booked</div>
                    </div>
                  </button>
                );
              }

              if (isSelected) {
                return (
                  <button
                    key={slot.code}
                    className="w-[calc(50%-0.5rem)] h-[calc(50%-0.5rem)] border border-paper rounded-xl relative group bg-paper text-terracotta flex flex-col justify-between p-3 transition-all"
                  >
                    <div className="flex justify-between w-full">
                      <span className="font-mono text-[0.65rem] uppercase tracking-widest opacity-70">
                        {slot.surface}
                      </span>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                        <path d="M20 6L9 17l-5-5" />
                      </svg>
                    </div>
                    <div className="text-left w-full">
                      <div className="font-display text-3xl leading-none mb-1">{slot.code}</div>
                      <div className="font-mono text-[0.65rem] uppercase opacity-70">
                        {slot.price.toLocaleString()} $FLY
                      </div>
                    </div>
                  </button>
                );
              }

              return (
                <button
                  key={slot.code}
                  onClick={() => setSelected(slot.code)}
                  className="w-[calc(50%-0.5rem)] h-[calc(50%-0.5rem)] border border-paper/50 rounded-xl relative group hover:border-paper transition-colors flex flex-col justify-between p-3 bg-paper/5"
                >
                  <div className="flex justify-between w-full">
                    <span className="font-mono text-[0.65rem] uppercase tracking-widest opacity-70">
                      {slot.surface}
                    </span>
                    <div className="w-2 h-2 rounded-full bg-paper" />
                  </div>
                  <div className="text-left w-full">
                    <div className="font-display text-3xl leading-none mb-1">{slot.code}</div>
                    <div className="font-mono text-[0.65rem] uppercase opacity-70">
                      {slot.price.toLocaleString()} $FLY
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-auto pt-4 border-t border-paper/20 flex justify-between items-center">
          <div>
            <div className="font-mono text-[0.65rem] uppercase tracking-widest opacity-70 mb-1">
              Selected
            </div>
            <div className="font-display text-2xl leading-none">{displayName}</div>
          </div>
          <button
            onClick={() => router.push("/checkin")}
            className="px-6 py-3 rounded-full bg-paper text-terracotta font-sans text-sm font-medium flex items-center gap-2 shadow-lg hover:scale-105 transition-transform"
          >
            Continue <span className="font-mono text-lg leading-none">→</span>
          </button>
        </div>

        {/* Rotated code */}
        <div className="absolute right-[-1.5rem] top-[20%] -rotate-90 font-mono text-[0.65rem] tracking-[0.1em] opacity-60 pointer-events-none whitespace-nowrap">
          GRID/MAP.V2
        </div>
      </section>
    </Shell>
  );
}
