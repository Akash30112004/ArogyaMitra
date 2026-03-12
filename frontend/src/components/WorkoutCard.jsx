import { ExternalLink, Flame, TimerReset } from "lucide-react";

function WorkoutCard({ workout, compact = false }) {
  return (
    <article className="glass-panel rounded-3xl p-5">
      <div className="mb-4 flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-brand-500">{workout.day}</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{workout.warmup}</h3>
        </div>
        <span className="rounded-full bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-600 dark:text-brand-300">
          {workout.progress}% done
        </span>
      </div>

      <div className="mb-4 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-brand-500 to-accent-500 transition-all duration-700"
          style={{ width: `${workout.progress}%` }}
        />
      </div>

      <div className="mb-4 flex flex-wrap gap-3 text-sm text-slate-600 dark:text-slate-300">
        <span className="flex items-center gap-2">
          <TimerReset size={16} />
          Rest {workout.restTime}
        </span>
        <span className="flex items-center gap-2">
          <Flame size={16} />
          Focus session
        </span>
      </div>

      {!compact && (
        <ul className="mb-4 space-y-2 text-sm text-slate-700 dark:text-slate-300">
          {workout.exercises.map((exercise) => (
            <li key={exercise} className="rounded-2xl bg-slate-100/70 px-3 py-2 dark:bg-slate-800/60">
              {exercise}
            </li>
          ))}
        </ul>
      )}

      <p className="mb-4 text-sm text-slate-600 dark:text-slate-400">{workout.fitnessTips}</p>
      <a
        href={workout.videoUrl}
        target="_blank"
        rel="noreferrer"
        className="inline-flex items-center gap-2 text-sm font-medium text-brand-600 transition hover:text-brand-500 dark:text-brand-300"
      >
        Watch guided session
        <ExternalLink size={16} />
      </a>
    </article>
  );
}

export default WorkoutCard;
