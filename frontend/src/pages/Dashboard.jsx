import { Activity, Flame, Footprints, Sparkles } from "lucide-react";
import WorkoutCard from "../components/WorkoutCard";
import MealCard from "../components/MealCard";
import { sampleMealPlan, sampleProgress, sampleWorkoutPlan } from "../data/sampleData";

function StatCard({ icon: Icon, label, value, accent }) {
  return (
    <div className="glass-panel rounded-3xl p-5">
      <div className="flex items-center justify-between">
        <p className="text-sm text-slate-500 dark:text-slate-400">{label}</p>
        <div className={`rounded-2xl p-3 ${accent}`}>
          <Icon size={18} />
        </div>
      </div>
      <p className="mt-4 text-3xl font-semibold text-slate-900 dark:text-white">{value}</p>
    </div>
  );
}

function Dashboard() {
  const todayWorkout = sampleWorkoutPlan[0];
  const todayMeal = sampleMealPlan[0];

  return (
    <div className="space-y-6">
      <section className="glass-panel rounded-[2rem] p-6 sm:p-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.28em] text-brand-500">Today&apos;s pulse</p>
            <h2 className="mt-3 max-w-2xl text-3xl font-semibold text-slate-900 dark:text-white sm:text-4xl">
              Build momentum with personalized training, meal balance, and recovery insights.
            </h2>
          </div>
          <div className="rounded-3xl bg-slate-950 px-5 py-4 text-white shadow-glow dark:bg-white dark:text-slate-950">
            <p className="text-sm text-slate-300 dark:text-slate-600">Weekly progress summary</p>
            <p className="mt-2 max-w-sm text-sm">{sampleProgress.weeklySummary}</p>
          </div>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard icon={Flame} label="Calories burned" value={sampleProgress.caloriesBurned} accent="bg-brand-500/10 text-brand-600" />
        <StatCard icon={Footprints} label="Steps" value={sampleProgress.steps.toLocaleString()} accent="bg-accent-500/10 text-accent-600" />
        <StatCard icon={Sparkles} label="Workout streak" value={`${sampleProgress.streak} days`} accent="bg-sky-500/10 text-sky-600" />
        <StatCard icon={Activity} label="Activity score" value="89%" accent="bg-violet-500/10 text-violet-600" />
      </section>

      <section className="grid gap-6 xl:grid-cols-[1.15fr_0.85fr]">
        <WorkoutCard workout={todayWorkout} />
        <MealCard meal={todayMeal} />
      </section>
    </div>
  );
}

export default Dashboard;
