import { Bell, LogOut, Menu, MoonStar, SunMedium } from "lucide-react";
import { useAuth } from "../context/AuthContext";

function Navbar({ onMenuClick }) {
  const { logout, theme, toggleTheme, user } = useAuth();

  return (
    <header className="sticky top-0 z-30 flex items-center justify-between gap-4 border-b border-white/20 bg-white/45 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/45 lg:px-8">
      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          className="rounded-xl border border-slate-200/70 p-2 text-slate-700 transition hover:bg-white/60 dark:border-slate-800 dark:text-slate-100 dark:hover:bg-slate-900/70 lg:hidden"
        >
          <Menu size={18} />
        </button>
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-brand-500">ArogyaMitra</p>
          <h1 className="text-lg font-semibold text-slate-900 dark:text-white">AI Fitness Command Center</h1>
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-xl border border-white/30 bg-white/60 p-2 text-slate-700 shadow-sm transition hover:scale-105 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200"
        >
          {theme === "dark" ? <SunMedium size={18} /> : <MoonStar size={18} />}
        </button>
        <button
          type="button"
          className="hidden rounded-xl border border-white/30 bg-white/60 p-2 text-slate-700 dark:border-white/10 dark:bg-slate-900/70 dark:text-slate-200 sm:block"
        >
          <Bell size={18} />
        </button>
        <div className="hidden text-right sm:block">
          <p className="text-sm font-semibold text-slate-900 dark:text-white">{user?.name}</p>
          <p className="text-xs text-slate-500 dark:text-slate-400">{user?.goal || "Performance mode"}</p>
        </div>
        <button
          type="button"
          onClick={logout}
          className="rounded-xl bg-brand-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-brand-600"
        >
          <span className="hidden sm:inline">Logout</span>
          <LogOut className="sm:hidden" size={16} />
        </button>
      </div>
    </header>
  );
}

export default Navbar;
