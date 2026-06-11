import { NavLink } from "react-router-dom";
import { Stamp, Plus, BarChart3 } from "lucide-react";

export default function NavBar() {
  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `font-display font-semibold px-4 py-2 rounded-md transition-all duration-200 flex items-center gap-2 ${
      isActive
        ? "bg-sepia-500 text-parchment-50 shadow-md"
        : "text-ink-700 hover:bg-sepia-100 hover:text-sepia-700"
    }`;

  return (
    <nav className="sticky top-0 z-50 border-b border-sepia-200 bg-parchment-100/95 backdrop-blur-sm shadow-sm">
      <div className="container flex items-center justify-between py-3">
        <NavLink to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-full bg-sepia-500 flex items-center justify-center shadow-md group-hover:bg-sepia-600 transition-colors">
            <Stamp className="w-5 h-5 text-parchment-50" />
          </div>
          <div className="flex flex-col leading-tight">
            <span className="font-display font-bold text-xl text-ink-800 tracking-wide">
              邮票图鉴
            </span>
            <span className="font-serif text-xs text-sepia-500">
              Stamp Album
            </span>
          </div>
        </NavLink>

        <div className="flex items-center gap-2">
          <NavLink to="/" end className={linkClass}>
            <Stamp className="w-4 h-4" />
            <span>图鉴</span>
          </NavLink>
          <NavLink to="/add" className={linkClass}>
            <Plus className="w-4 h-4" />
            <span>添加</span>
          </NavLink>
          <NavLink to="/stats" className={linkClass}>
            <BarChart3 className="w-4 h-4" />
            <span>统计</span>
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
