import { ArrowUpRight, CheckCircle2, Flame, ListTodo, Zap, } from 'lucide-react'

import { Link } from 'react-router-dom'

import ProfileCard from '../components/profile/ProfileCard'
import ProgressBar from '../components/ui/ProgressBar'
import GlowCard from '../components/ui/GlowCard'

interface Props {
  level: number
  exp: number
  progress: number
  streak: number
  username: string
  rank: string
  hunterTitle: string
  completed: number
  total: number
}

export default function Dashboard({
  level,
  exp,
  progress,
  streak,
  username,
  hunterTitle,
  rank,
  completed,
  total,
}: Props) {
  return (
    <div className="space-y-7">
      {/* Header */}
      <header className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <p className="eyebrow mb-2">Your workspace</p>

          <h1 className="font-orbitron text-3xl font-bold tracking-tight sm:text-4xl">
            Overview
          </h1>

          <p className="mt-2 text-sm text-[#92978e]">
            A little progress, every day.
          </p>
        </div>

        <Link
          to="/quests"
          className="inline-flex items-center gap-2 rounded-lg bg-[#c4f06b] px-4 py-2.5 text-sm font-bold text-[#171a12] hover:bg-[#d2f58a]"
        >
          Open quest board
          <ArrowUpRight size={16} />
        </Link>
      </header>

      {/* Profile */}
      <ProfileCard
        username={username}
        title={hunterTitle}
        level={level}
        rank={rank}
      />

      {/* Statistics */}
      <div className="grid gap-4 sm:grid-cols-3">
        <GlowCard>
          <div className="flex items-center justify-between text-[#92978e]">
            <span className="text-sm">Quests cleared</span>
            <CheckCircle2 size={18} />
          </div>

          <p className="mt-3 text-3xl font-bold">
            {completed}
            <span className="ml-1 text-base font-medium text-[#777d72]">
              / {total}
            </span>
          </p>
        </GlowCard>

        <GlowCard>
          <div className="flex items-center justify-between text-[#92978e]">
            <span className="text-sm">Daily streak</span>
            <Flame size={18} />
          </div>

          <p className="mt-3 text-3xl font-bold">
            {streak}
            <span className="ml-2 text-sm font-medium text-[#92978e]">
              days
            </span>
          </p>
        </GlowCard>

        <GlowCard>
          <div className="flex items-center justify-between text-[#92978e]">
            <span className="text-sm">Current level</span>
            <Zap size={18} />
          </div>

          <p className="mt-3 text-3xl font-bold">
            {level}
          </p>
        </GlowCard>
      </div>

      {/* Experience Progress */}
      <GlowCard>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="font-semibold">Experience progress</p>

            <p className="mt-1 text-xs text-[#92978e]">
              Keep completing quests to level up.
            </p>
          </div>

          <span className="rounded-lg bg-[#292e22] px-3 py-1.5 text-sm font-bold text-[#c4f06b]">
            {exp} EXP
          </span>
        </div>

        <ProgressBar value={progress} />

        <p className="mt-2 text-right text-xs text-[#92978e]">
          {Math.round(progress)}% to next level
        </p>
      </GlowCard>

      {/* Next Quest Section */}
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Keep moving</p>

          <h2 className="mt-1 text-xl font-bold">
            Make today count
          </h2>
        </div>

        <ListTodo className="text-[#c4f06b]" />
      </div>

      {/* Quest Reminder */}
      <GlowCard className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold">
            Your next quest is waiting.
          </p>

          <p className="mt-1 text-sm text-[#92978e]">
            Break a big goal into one small action.
          </p>
        </div>

        <Link
          to="/quests"
          className="rounded-lg border border-[#414a35] px-4 py-2.5 text-sm font-semibold text-[#c4f06b] hover:bg-[#252b20]"
        >
          View quests
          <ArrowUpRight className="ml-1 inline" size={15} />
        </Link>
      </GlowCard>
    </div>
  )
}
