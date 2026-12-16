import { Shield } from 'lucide-react';

import GlowCard from '../ui/GlowCard';
import RankBadge from './RankBadge';

interface Props {
  username: string;
  title: string;
  level: number;
  rank: string;
}

export default function ProfileCard({
  username,
  title,
  level,
  rank,
}: Props) {
  return (
    <GlowCard className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
      {/* Profile Information */}
      <div className="flex items-center gap-4">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-[#292e22] text-2xl font-bold text-[#c4f06b]">
          {username.trim().charAt(0).toUpperCase() || 'H'}
        </div>

        <div>
          <p className="eyebrow mb-1">
            Hunter profile
          </p>

          <h2 className="font-orbitron text-2xl font-bold tracking-tight text-white">
            {username || 'Hunter'}
          </h2>

          <p className="mt-1 text-sm text-[#a8ada3]">
            {title}
          </p>
        </div>
      </div>

      {/* Rank and Level Information */}
      <div className="flex items-center gap-3">
        <RankBadge rank={rank} />

        <span className="inline-flex items-center gap-2 rounded-lg bg-[#262a23] px-3 py-2 text-sm font-semibold text-[#d8e8b7]">
          <Shield size={15} />
          LEVEL {level}
        </span>
      </div>
    </GlowCard>
  );
}
