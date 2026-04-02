import { ReactNode } from "react";

export default function PillButton({
  children,
  variant = "ghost",
  className = "",
  onClick,
}: {
  children: ReactNode;
  variant?: "ghost" | "solid";
  className?: string;
  onClick?: () => void;
}) {
  const base = "rounded-full font-sans text-sm font-medium px-5 py-2.5 transition-all duration-200 inline-flex items-center gap-2";
  const styles =
    variant === "ghost"
      ? "border border-paper hover:bg-paper hover:text-ink"
      : "bg-paper text-ink shadow-lg hover:shadow-xl";

  return (
    <button className={`${base} ${styles} ${className}`} onClick={onClick}>
      {children}
    </button>
  );
}
