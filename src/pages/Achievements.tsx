import { Award, Lock, Check } from 'lucide-react';

type Props = {
  achievements: {
    firstQuest: boolean;
    levelFive: boolean;
    tenQuests: boolean;
    legendaryHunter: boolean;
  };
};

export default function AchievementsPage({
  achievements,
}: Props) {
  const data = [
    {
      title: 'First steps',
      desc: 'Complete your first quest.',
      unlocked: achievements.firstQuest,
    },
    {
      title: 'Getting stronger',
      desc: 'Reach hunter level 5.',
      unlocked: achievements.levelFive,
    },
    {
      title: 'Consistency',
      desc: 'Complete 10 quests.',
      unlocked: achievements.tenQuests,
    },
    {
      title: 'Legendary hunter',
      desc: 'Clear a Legendary quest.',
      unlocked: achievements.legendaryHunter,
    },
  ];

  const count = data.filter((x) => x.unlocked).length;

  return (
    <section className="space-y-6">
      {/* Page Header */}
      <header>
        <p className="eyebrow mb-2">
          Milestones
        </p>

        <h1 className="font-orbitron text-3xl font-bold sm:text-4xl">
          Achievements
        </h1>

        <p className="mt-2 text-sm text-[#92978e]">
          Progress worth recognizing.{' '}
          <span className="text-[#c4f06b]">
            {count} / {data.length} unlocked
          </span>
        </p>
      </header>

      {/* Achievement List */}
      <div className="grid gap-3 sm:grid-cols-2">
        {data.map((a) => (
          <div
            key={a.title}
            className={`surface flex items-start gap-4 p-5 ${
              a.unlocked
                ? 'border-[#53613e]'
                : 'opacity-75'
            }`}
          >
            {/* Achievement Icon */}
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${
                a.unlocked
                  ? 'bg-[#2b3422] text-[#c4f06b]'
                  : 'bg-[#242722] text-[#777d72]'
              }`}
            >
              {a.unlocked ? (
                <Award size={21} />
              ) : (
                <Lock size={19} />
              )}
            </div>

            {/* Achievement Information */}
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-semibold">
                  {a.title}
                </h3>

                {a.unlocked && (
                  <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-[#c4f06b]">
                    <Check size={12} />
                    Unlocked
                  </span>
                )}
              </div>

              <p className="mt-1 text-sm text-[#92978e]">
                {a.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
