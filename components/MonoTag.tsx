export default function MonoTag({
  label,
  variant = "rounded",
  dark = false,
}: {
  label: string;
  variant?: "rounded" | "square";
  dark?: boolean;
}) {
  const border = dark ? "border-paper/20" : "border-ink/15";
  const shape = variant === "square" ? "rounded-[4px]" : "rounded-[20px]";
  return (
    <div
      className={`border ${border} ${shape} py-2 text-center font-mono text-[0.7rem] uppercase`}
    >
      {label}
    </div>
  );
}
