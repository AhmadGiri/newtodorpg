interface Props { value: number; }

export default function ProgressBar({ value }: Props) {
  const safeValue = Math.min(100, Math.max(0, value));

  return (
    <div
      role="progressbar"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={100}
      className="h-2.5 overflow-hidden rounded-full bg-[#30342c]"
    >
      <div
        style={{ width: `${safeValue}%` }}
        className="h-full rounded-full bg-[#c4f06b] transition-[width] duration-500"
      />
    </div>
  );
}
