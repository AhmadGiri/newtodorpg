import { CheckCircle2 } from 'lucide-react';

interface Props {
  message: string;
}

export default function Toast({ message }: Props) {
  return (
    <div
      role="status"
      className="fixed right-4 top-4 z-[60] flex items-center gap-3 rounded-xl border border-[#4c5a39] bg-[#20271a] px-4 py-3 shadow-xl"
    >
      {/* Achievement Icon */}
      <CheckCircle2
        size={19}
        className="text-[#c4f06b]"
      />

      {/* Toast Message */}
      <div>
        <p className="text-[10px] font-bold uppercase tracking-wider text-[#a8b795]">
          Achievement unlocked
        </p>

        <p className="mt-0.5 text-sm font-semibold text-white">
          {message}
        </p>
      </div>
    </div>
  );
}
