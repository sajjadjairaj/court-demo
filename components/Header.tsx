"use client";

import FlyBalance from "./FlyBalance";
import Avatar from "./Avatar";
import { user } from "@/lib/mockData";

export default function Header() {
  return (
    <header className="flex items-center justify-between py-4">
      <h1 className="font-display text-4xl tracking-tight text-paper">COURT</h1>
      <div className="flex items-center gap-3">
        <FlyBalance amount={user.flyBalance} />
        <Avatar initial={user.initial} />
      </div>
    </header>
  );
}
