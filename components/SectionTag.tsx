export default function SectionTag({
  label,
  dotColor = "bg-paper",
}: {
  label: string;
  dotColor?: string;
}) {
  return (
    <div className="flex items-center gap-2">
      <span className={`w-2 h-2 rounded-full ${dotColor}`} />
      <span className="font-sans text-sm font-medium tracking-wide">{label}</span>
    </div>
  );
}
