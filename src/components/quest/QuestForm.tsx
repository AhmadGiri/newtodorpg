import { useState } from 'react';
import { Plus } from 'lucide-react';

import type { Difficulty } from '../../types/quest';

interface Props {
  onAdd: (title: string, difficulty: Difficulty) => void;
}

export default function QuestForm({ onAdd }: Props) {
  const [title, setTitle] = useState('');
  const [difficulty, setDifficulty] = useState<Difficulty>('Easy');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) return;

    onAdd(title.trim(), difficulty);
    setTitle('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="surface p-4 sm:p-5"
    >
      {/* Form Header */}
      <div className="mb-3">
        <p className="text-sm font-semibold">
          Create a quest
        </p>

        <p className="mt-1 text-xs text-[#92978e]">
          Turn your next task into a clear objective.
        </p>
      </div>

      {/* Form Fields */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="What do you want to get done?"
          aria-label="Quest title"
          className="min-w-0 flex-1 rounded-lg border border-[#363a33] bg-[#11130f] px-4 py-3 text-sm text-white outline-none placeholder:text-[#72786e] focus:border-[#9cbd58]"
        />

        <select
          value={difficulty}
          onChange={(e) =>
            setDifficulty(e.target.value as Difficulty)
          }
          aria-label="Quest difficulty"
          className="rounded-lg border border-[#363a33] bg-[#11130f] px-3 py-3 text-sm text-[#d9ddd3] outline-none focus:border-[#9cbd58]"
        >
          <option>Easy</option>
          <option>Medium</option>
          <option>Hard</option>
          <option>Legendary</option>
        </select>

        <button
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#c4f06b] px-5 py-3 text-sm font-bold text-[#171a12] transition-colors hover:bg-[#d2f58a]"
        >
          <Plus size={17} />
          Add quest
        </button>
      </div>
    </form>
  );
}
