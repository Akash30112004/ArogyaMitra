import { useEffect, useState } from "react";
import api from "../services/api";
import ProgressChart from "../components/ProgressChart";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { sampleProgress } from "../data/sampleData";

function ProgressTracker() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProgress = async () => {
      try {
        const response = await api.get("/progress");
        setProgress(response.data || sampleProgress);
      } catch {
        setProgress(sampleProgress);
      } finally {
        setLoading(false);
      }
    };

    fetchProgress();
  }, []);

  if (loading) {
    return (
      <div className="grid gap-5 xl:grid-cols-2">
        <LoadingSkeleton className="h-[360px]" />
        <LoadingSkeleton className="h-[360px]" />
        <LoadingSkeleton className="h-[360px]" />
        <LoadingSkeleton className="h-[360px]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-3">
        <div className="glass-panel rounded-3xl p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Current streak</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{progress.streak} days</p>
        </div>
        <div className="glass-panel rounded-3xl p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Calories burned</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{progress.caloriesBurned}</p>
        </div>
        <div className="glass-panel rounded-3xl p-5">
          <p className="text-sm text-slate-500 dark:text-slate-400">Weekly steps</p>
          <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">{progress.steps.toLocaleString()}</p>
        </div>
      </div>

      <div className="grid gap-5 xl:grid-cols-2">
        <ProgressChart title="Weight Progress" type="line" data={progress.weightProgress} dataKey="value" xKey="week" />
        <ProgressChart title="Calories Burned" type="bar" data={progress.caloriesTrend} dataKey="value" xKey="day" color="#ff7a18" />
        <ProgressChart title="Weekly Activity Split" type="pie" data={progress.weeklyActivity} dataKey="value" xKey="name" color="#20a365" />
        <ProgressChart title="Workout Completion" type="area" data={progress.workoutStreak} dataKey="completed" xKey="day" color="#7c3aed" />
      </div>
    </div>
  );
}

export default ProgressTracker;
