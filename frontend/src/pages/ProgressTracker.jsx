import { useEffect, useState } from "react";
import api from "../services/api";
import ProgressChart from "../components/ProgressChart";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { sampleProgress } from "../data/sampleData";

function ProgressTracker() {
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const buildProgressModel = (entries) => {
      if (!Array.isArray(entries) || entries.length === 0) {
        return sampleProgress;
      }

      const latest = entries[entries.length - 1];
      const caloriesTrend = entries.map((item, index) => ({
        day: `D${index + 1}`,
        value: Number(item.calories_burned || 0)
      }));
      const workoutStreak = entries.map((item, index) => ({
        day: `D${index + 1}`,
        completed: item.workout_completed ? 1 : 0
      }));
      const weightProgress = entries
        .filter((item) => item.weight !== null && item.weight !== undefined)
        .map((item, index) => ({
          week: `W${index + 1}`,
          value: Number(item.weight)
        }));
      const completedCount = entries.filter((item) => item.workout_completed).length;

      return {
        streak: Number(latest.streaks || 0),
        caloriesBurned: Number(latest.calories_burned || 0),
        steps: sampleProgress.steps,
        weeklySummary: `${completedCount} workouts completed across ${entries.length} tracked days`,
        weightProgress: weightProgress.length > 0 ? weightProgress : sampleProgress.weightProgress,
        caloriesTrend,
        weeklyActivity: [
          { name: "Completed", value: completedCount },
          { name: "Pending", value: Math.max(entries.length - completedCount, 0) }
        ],
        workoutStreak
      };
    };

    const fetchProgress = async () => {
      try {
        const response = await api.get("/progress");
        setProgress(buildProgressModel(response.data));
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
