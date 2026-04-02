export default function Avatar({ initial, size = 40 }: { initial: string; size?: number }) {
  return (
    <div
      className="rounded-full bg-terracotta text-paper font-display flex items-center justify-center border border-paper/20"
      style={{ width: size, height: size, fontSize: size * 0.45 }}
    >
      {initial}
    </div>
  );
}
