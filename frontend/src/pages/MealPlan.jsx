import { useEffect, useState } from "react";
import api from "../services/api";
import MealCard from "../components/MealCard";
import LoadingSkeleton from "../components/LoadingSkeleton";
import { sampleMealPlan } from "../data/sampleData";

function MealPlan() {
  const [plan, setPlan] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const normalizeMealPlan = (items) => {
      if (!Array.isArray(items)) {
        return sampleMealPlan;
      }

      return items.map((meal, index) => ({
        day: meal.day || `Day ${index + 1}`,
        breakfast: meal.breakfast || "-",
        lunch: meal.lunch || "-",
        dinner: meal.dinner || "-",
        snacks: meal.snacks || "-",
        calories: Number(meal.calories || 0),
        macros: {
          protein: Number(meal.macros?.protein || 0),
          carbs: Number(meal.macros?.carbs || 0),
          fat: Number(meal.macros?.fat || 0)
        }
      }));
    };

    const fetchMealPlan = async () => {
      try {
        const response = await api.post("/generate-meal-plan", {
          calories: 2200,
          diet: "balanced",
          allergies: []
        });
        setPlan(normalizeMealPlan(response.data?.plan || response.data));
      } catch {
        setPlan(sampleMealPlan);
      } finally {
        setLoading(false);
      }
    };

    fetchMealPlan();
  }, []);

  return (
    <div className="space-y-6">
      <div>
        <p className="text-sm uppercase tracking-[0.28em] text-accent-600">7-day nutrition map</p>
        <h2 className="mt-2 text-3xl font-semibold text-slate-900 dark:text-white">Meal Plan</h2>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        {loading
          ? Array.from({ length: 6 }).map((_, index) => <LoadingSkeleton key={index} className="h-[340px]" />)
          : plan.map((meal) => <MealCard key={meal.day} meal={meal} />)}
      </div>
    </div>
  );
}

export default MealPlan;
