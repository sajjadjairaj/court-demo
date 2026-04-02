"use client";

import { ReactNode } from "react";
import BottomNav from "./BottomNav";
import PageTransition from "./PageTransition";

export default function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <main className="max-w-md mx-auto px-4 pb-24 w-full">
        <PageTransition>{children}</PageTransition>
      </main>
      <BottomNav />
    </>
  );
}
