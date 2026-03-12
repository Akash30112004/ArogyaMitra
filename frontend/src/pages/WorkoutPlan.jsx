import { useEffect, useState } from "react";
import api from "../services/api";
import WorkoutCard from "../components/WorkoutCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { sampleWorkoutPlan } from "../data/sampleData";

function WorkoutPlan() {
  const [plan, setPlan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchWorkoutPlan = async () => {
      try {
        const response = await api.get("/generate-workout");
        setPlan(response.data?.plan || response.data || sampleWorkoutPlan);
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
