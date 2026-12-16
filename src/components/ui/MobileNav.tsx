import { LayoutDashboard, ScrollText, Trophy, Backpack, BarChart3, Settings } from 'lucide-react';
import { NavLink } from 'react-router-dom';

const menus = [
  {
    name: 'Home',
    icon: LayoutDashboard,
    path: '/',
  },
  {
    name: 'Quests',
    icon: ScrollText,
    path: '/quests',
  },
  {
    name: 'Stats',
    icon: BarChart3,
    path: '/stats',
  },
  {
    name: 'Awards',
    icon: Trophy,
    path: '/achievements',
  },
  {
    name: 'Items',
    icon: Backpack,
    path: '/inventory',
  },
  {
    name: 'Settings',
    icon: Settings,
    path: '/settings',
  },
];

export default function MobileNav() {
  return (
    <nav
      aria-label="Main navigation"
      className="fixed bottom-0 left-0 right-0 z-50 grid grid-cols-6 border-t border-[#30332d] bg-[#171915]/95 px-1 py-2 backdrop-blur md:hidden"
    >
      {menus.map(({ name, icon: Icon, path }) => (
        <NavLink
          key={path}
          to={path}
          end={path === '/'}
          className={({ isActive }) =>
            `flex flex-col items-center gap-1 rounded-lg py-1 text-[10px] ${
              isActive
                ? 'text-[#c4f06b]'
                : 'text-[#858b80]'
            }`
          }
        >
          <Icon size={19} />
          {name}
        </NavLink>
      ))}
    </nav>
  );
}
