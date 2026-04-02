"use client";

import { useState, useEffect } from "react";

export default function FlyBalance({ amount }: { amount: number }) {
  const [flash, setFlash] = useState(false);

  useEffect(() => {
    setFlash(true);
    const t = setTimeout(() => setFlash(false), 400);
    return () => clearTimeout(t);
  }, [amount]);

  return (
    <div className="inline-flex items-center gap-1.5 border border-paper/30 rounded-full px-3 py-1.5">
      <span className="w-2 h-2 rounded-full bg-mustard" />
      <span
        className={`font-mono text-xs transition-colors duration-400 ${
          flash ? "text-mustard" : "text-paper"
        }`}
      >
        {amount.toLocaleString()} $FLY
      </span>
    </div>
  );
}
