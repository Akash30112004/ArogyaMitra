import { BarChart3, Bot, Dumbbell, Home, Salad, ShieldCheck, X } from "lucide-react";
import { NavLink } from "react-router-dom";

const links = [
  { to: "/", label: "Dashboard", icon: Home },
  { to: "/workouts", label: "Workout Plan", icon: Dumbbell },
  { to: "/meals", label: "Meal Plan", icon: Salad },
  { to: "/progress", label: "Progress", icon: BarChart3 },
  { to: "/coach", label: "AROMI Chat", icon: Bot }
];

function Sidebar({ open, onClose }) {
  return (
    <>
      <div
        className={`fixed inset-0 z-30 bg-slate-950/45 transition lg:hidden ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
        onClick={onClose}
      />
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/10 bg-slate-950/90 p-5 text-white backdrop-blur-xl transition-transform lg:static lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-8 flex items-center justify-between">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-brand-400">Fitness OS</p>
            <h2 className="text-2xl font-semibold">ArogyaMitra</h2>
          </div>
          <button type="button" onClick={onClose} className="rounded-xl border border-white/10 p-2 lg:hidden">
            <X size={18} />
          </button>
        </div>

        <nav className="space-y-2">
          {links.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition ${
                  isActive
                    ? "bg-white text-slate-950 shadow-lg"
                    : "text-slate-300 hover:bg-white/10 hover:text-white"
                }`
              }
            >
              <Icon size={18} />
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-auto rounded-3xl border border-white/10 bg-white/5 p-5">
          <div className="mb-3 flex items-center gap-2 text-brand-300">
            <ShieldCheck size={16} />
            <span className="text-sm font-semibold">Adaptive AI coaching</span>
          </div>
          <p className="text-sm text-slate-300">
            Your workouts, meals, and streaks adapt daily based on energy, travel, and recovery.
          </p>
        </div>
      </aside>
    </>
  );
}

export default Sidebar;
