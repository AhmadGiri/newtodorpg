import { LayoutDashboard, ScrollText, Trophy, Backpack, BarChart3, Settings, Swords, } from 'lucide-react';

import { NavLink } from 'react-router-dom';

const menus = [
  {
    name: 'Overview',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    name: 'Quest board',
    icon: ScrollText,
    path: '/quests',
  },
  {
    name: 'Achievements',
    icon: Trophy,
    path: '/achievements',
  },
  {
    name: 'Inventory',
    icon: Backpack,
    path: '/inventory',
  },
  {
    name: 'Statistics',
    icon: BarChart3,
    path: '/stats',
  },
  {
    name: 'Settings',
    icon: Settings,
    path: '/settings',
  },
];

export default function Sidebar() {
  return (
    <aside className="hidden md:flex md:w-64 md:shrink-0 md:flex-col md:border-r md:border-[#292c27] md:bg-[#151713] md:px-5 md:py-7">
      {/* Brand Identity */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#c4f06b] text-[#171a12]">
          <Swords size={21} />
        </div>

        <div>
          <p className="font-orbitron text-lg font-bold tracking-tight">
            SOLO QUEST
          </p>

          <p className="eyebrow">
            Personal progression
          </p>
        </div>
      </div>

      {/* Navigation Menu */}
      <p className="eyebrow mb-3 px-3">
        Workspace
      </p>

      <nav className="space-y-1">
        {menus.map(({ name, icon: Icon, path }) => (
          <NavLink
            key={path}
            to={path}
            end={path === '/'}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-colors ${
                isActive
                  ? 'bg-[#292e22] text-[#c4f06b]'
                  : 'text-[#a4a99f] hover:bg-[#20231e] hover:text-white'
              }`
            }
          >
            <Icon size={18} />
            {name}
          </NavLink>
        ))}
      </nav>

      {/* Motivation Card */}
      <div className="mt-auto rounded-xl border border-[#30352a] bg-[#1c2018] p-4">
        <p className="text-sm font-semibold text-[#dce8c7]">
          Small steps count.
        </p>

        <p className="mt-1 text-xs leading-relaxed text-[#92978e]">
          Show up, clear a quest, build your streak.
        </p>
      </div>
    </aside>
  );
}
