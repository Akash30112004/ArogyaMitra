function MacroChip({ label, value }) {
  return (
    <div className="rounded-2xl bg-slate-100/80 px-3 py-2 text-center dark:bg-slate-800/60">
      <p className="text-xs uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400">{label}</p>
      <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-white">{value}g</p>
    </div>
  );
}

function MealCard({ meal }) {
  return (
    <article className="glass-panel rounded-3xl p-5">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.24em] text-accent-600">{meal.day}</p>
          <h3 className="mt-2 text-xl font-semibold text-slate-900 dark:text-white">{meal.calories} kcal</h3>
        </div>
        <div className="rounded-full bg-accent-500/10 px-3 py-1 text-xs font-semibold text-accent-600">
          Balanced fuel
        </div>
      </div>

      <div className="space-y-3 text-sm text-slate-700 dark:text-slate-300">
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Breakfast</p>
          <p>{meal.breakfast}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Lunch</p>
          <p>{meal.lunch}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Dinner</p>
          <p>{meal.dinner}</p>
        </div>
        <div>
          <p className="font-semibold text-slate-900 dark:text-white">Snacks</p>
          <p>{meal.snacks}</p>
        </div>
      </div>

      <div className="mt-5 grid grid-cols-3 gap-3">
        <MacroChip label="Protein" value={meal.macros.protein} />
        <MacroChip label="Carbs" value={meal.macros.carbs} />
        <MacroChip label="Fat" value={meal.macros.fat} />
      </div>
    </article>
  );
}

export default MealCard;
