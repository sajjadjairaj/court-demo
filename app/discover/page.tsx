"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Shell from "@/components/Shell";
import Header from "@/components/Header";
import PillButton from "@/components/PillButton";
import { courts } from "@/lib/mockData";

const tabs = ["Courts", "Clubs", "Events"];
const filters = ["All", "Padel", "Tennis", "Pickleball", "Members Only", "Available Now"];

export default function Discover() {
  const [activeTab, setActiveTab] = useState("Courts");
  const [activeFilter, setActiveFilter] = useState("All");
  const [selectedSlots, setSelectedSlots] = useState<Record<string, string>>({});
  const router = useRouter();

  const filtered = activeFilter === "All"
    ? courts
    : activeFilter === "Members Only"
    ? courts.filter((c) => c.memberOnly)
    : activeFilter === "Available Now"
    ? courts.filter((c) => c.availableSlots.length >= 3)
    : courts.filter((c) => c.sport === activeFilter);

  const toggleSlot = (courtId: string, slot: string) => {
    setSelectedSlots((prev) =>
      prev[courtId] === slot ? { ...prev, [courtId]: "" } : { ...prev, [courtId]: slot }
    );
  };

  return (
    <Shell>
      <Header />

      {/* Tabs */}
      <div className="flex gap-6 mt-2 border-b border-paper/10 mb-4">
        {tabs.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`pb-3 font-sans text-sm font-medium transition-all ${
              activeTab === tab
                ? "text-paper border-b-2 border-terracotta"
                : "text-paper/40"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Filters */}
      <div className="flex gap-2 overflow-x-auto pb-4 -mx-4 px-4">
        {filters.map((f) => (
          <button
            key={f}
            onClick={() => setActiveFilter(f)}
            className={`whitespace-nowrap rounded-full px-4 py-2 font-sans text-sm transition-all ${
              activeFilter === f
                ? "bg-paper text-ink"
                : "border border-paper/30 text-paper/70"
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Featured Club */}
      <div className="bg-terracotta rounded-[32px] p-6 mb-6 transition-shadow duration-200 hover:shadow-xl">
        <h2 className="font-display text-[2.5rem] leading-[0.95] text-paper">
          Padel Haus<br />Williamsburg
        </h2>
        <p className="font-mono text-[0.7rem] text-paper/70 mt-2">
          4 courts · Members + Guests · Open Now
        </p>
        <img
          src="https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&q=80"
          alt="Padel Haus"
          className="w-full h-40 object-cover vintage-filter rounded-[20px] mt-4"
        />
        <div className="mt-4">
          <PillButton variant="solid" onClick={() => router.push("/court/c1")}>
            Book a Court <span className="font-mono">→</span>
          </PillButton>
        </div>
      </div>

      {/* Available Courts */}
      <h3 className="font-mono text-[0.7rem] uppercase tracking-widest text-paper/60 mb-4">
        Available Courts
      </h3>

      <div className="flex flex-col gap-4">
        {filtered.map((court) => (
          <div
            key={court.id}
            onClick={() => router.push(`/court/${court.id}`)}
            className="bg-stone text-ink rounded-[24px] p-5 transition-shadow duration-200 hover:shadow-xl cursor-pointer"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <h4 className="font-display text-2xl">{court.name}</h4>
                <p className="font-mono text-xs opacity-60 mt-0.5">{court.club}</p>

                <div className="flex flex-wrap gap-1.5 mt-3">
                  {court.availableSlots.map((slot) => {
                    const isSelected = selectedSlots[court.id] === slot;
                    return (
                      <button
                        key={slot}
                        onClick={() => toggleSlot(court.id, slot)}
                        className={`rounded-full px-3 py-1 text-xs font-mono transition-all ${
                          isSelected
                            ? "bg-terracotta text-paper"
                            : "bg-ink text-paper"
                        }`}
                      >
                        {slot}
                      </button>
                    );
                  })}
                  {court.availableSlots.length < 4 && (
                    <span className="rounded-full px-3 py-1 text-xs font-mono bg-paper/30 text-ink/40">
                      Full
                    </span>
                  )}
                </div>
              </div>

              <div className="text-right ml-4">
                <span className="font-display text-2xl">{court.pricePerHour}</span>
                <span className="font-mono text-xs block opacity-60">$FLY/hr</span>
                <button className="mt-3 rounded-full bg-ink text-paper font-sans text-xs font-medium px-4 py-2 hover:bg-ink/80 transition-colors">
                  Book
                </button>
              </div>
            </div>

            {court.memberOnly && (
              <div className="mt-3 font-mono text-[0.65rem] uppercase tracking-wide text-terracotta">
                Members Only
              </div>
            )}
          </div>
        ))}
      </div>
    </Shell>
  );
}
