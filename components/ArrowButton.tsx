export default function ArrowButton({ onClick }: { onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      className="font-mono text-xl opacity-60 hover:opacity-100 hover:translate-x-1 transition-all duration-200"
    >
      →
    </button>
  );
}
