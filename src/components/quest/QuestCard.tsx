import { Trash2, Check, Sword } from 'lucide-react';

import GlowCard from '../ui/GlowCard';
import type { Difficulty, Quest } from '../../types/quest';

interface Props {
  quest: Quest;
  onComplete: () => void;
  onDelete: () => void;
}

const difficultyStyle: Record<Difficulty, string> = {
  Easy: 'bg-[#243126] text-[#a8d7a5]',
  Medium: 'bg-[#332f20] text-[#e5c77d]',
  Hard: 'bg-[#382724] text-[#e59b8e]',
  Legendary: 'bg-[#30283b] text-[#c5a8e8]',
};

export default function QuestCard({
  quest,
  onComplete,
  onDelete,
}: Props) {
  return (
    <GlowCard
      className={quest.completed ? 'opacity-65' : ''}
    >
      <div className="flex items-start justify-between gap-4">
        <div className="min-w-0">
          <span
            className={`inline-flex rounded-md px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide ${difficultyStyle[quest.difficulty]}`}
          >
            {quest.difficulty}
          </span>

          <h3
            className={`mt-3 break-words text-base font-semibold ${
              quest.completed
                ? 'text-[#92978e] line-through'
                : 'text-[#f0f1ed]'
            }`}
          >
            {quest.title}
          </h3>

          <p className="mt-2 flex items-center gap-2 text-xs text-[#92978e]">
            {quest.completed ? (
              <>
                <Check
                  size={14}
                  className="text-[#c4f06b]"
                />
                Quest cleared
              </>
            ) : (
              <>
                <Sword size={14} />
                Active quest
              </>
            )}
          </p>
        </div>

        {/* Quest Actions */}
        <div className="flex shrink-0 gap-2">
          <button
            type="button"
            onClick={onComplete}
            disabled={quest.completed}
            aria-label={
              quest.completed
                ? 'Quest completed'
                : 'Complete quest'
            }
            title="Complete quest"
            className="rounded-lg border border-[#414a35] p-2.5 text-[#c4f06b] transition-colors hover:bg-[#2a3322] disabled:cursor-default disabled:opacity-40"
          >
            <Check size={17} />
          </button>

          <button
            type="button"
            onClick={onDelete}
            aria-label="Delete quest"
            title="Delete quest"
            className="rounded-lg border border-[#49312e] p-2.5 text-[#d78e82] transition-colors hover:bg-[#382724]"
          >
            <Trash2 size={17} />
          </button>
        </div>
      </div>
    </GlowCard>
  );
}
