import { useEffect, useState } from "react";
import api from "../services/api";
import WorkoutCard from "../components/WorkoutCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { sampleWorkoutPlan } from "../data/sampleData";

function WorkoutPlan() {
  const [plan, setPlan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const normalizeWorkoutPlan = (items) => {
      if (!Array.isArray(items)) {
        return sampleWorkoutPlan;
      }

      return items.map((workout, index) => ({
        day: workout.day || `Day ${index + 1}`,
        warmup: Array.isArray(workout.warmup) ? workout.warmup.join(", ") : workout.warmup || "General mobility",
        exercises: Array.isArray(workout.exercises) ? workout.exercises : [],
        restTime: workout.restTime || workout.rest_time || "45 sec",
        fitnessTips: workout.fitnessTips || workout.tips || "Focus on controlled movement and form.",
        videoUrl: Array.isArray(workout.youtube_links) && workout.youtube_links.length > 0 ? workout.youtube_links[0] : workout.videoUrl || "#",
        progress: Number(workout.progress || 0)
      }));
    };

    const fetchWorkoutPlan = async () => {
      try {
        const response = await api.post("/generate-workout", {
          goal: "general fitness",
          location: "home",
          available_time: "30 minutes"
        });
        setPlan(normalizeWorkoutPlan(response.data?.plan || response.data));
      } catch {
        setPlan(sampleWorkoutPlan);
      } finally {
        setLoading(false);
      }
    };

    fetchWorkoutPlan();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-brand-500">7-day training split</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Workout Plan</h2>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => <LoadingSkeleton key={index} className="h-[360px]" />)
          : plan.map((workout) => <WorkoutCard key={workout.day} workout={workout} />)}
      </div>
    </div>
  );
}

export default WorkoutPlan;
