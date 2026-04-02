"use client";

import { useRouter } from "next/navigation";

export default function MatchRow({
  title,
  subtitle,
  href,
  dark = false,
}: {
  title: string;
  subtitle: string;
  href: string;
  dark?: boolean;
}) {
  const router = useRouter();
  const borderColor = dark ? "border-paper/10" : "border-ink/15";

  return (
    <button
      onClick={() => router.push(href)}
      className={`w-full flex items-center justify-between border-b ${borderColor} py-5 text-left group`}
    >
      <div className="flex-1 pr-4">
        <h3 className="font-display text-[2rem] leading-tight group-hover:italic transition-all duration-200">
          {title}
        </h3>
        <p className="text-[0.8rem] opacity-70 mt-1">{subtitle}</p>
      </div>
      <span className="font-mono text-xl opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-200">
        →
      </span>
    </button>
  );
}
