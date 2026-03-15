from typing import Any


class AdaptivePlanService:
    @staticmethod
    def apply_travel_mode(plan: list[dict[str, Any]]) -> list[dict[str, Any]]:
        for day in plan:
            day["exercises"] = [
                "30-45 min brisk walking",
                "10 min mobility and stretching",
                "Bodyweight squats 3x12",
                "Push-ups 3x10",
                "Plank 3x30s",
            ]
            day["warmup"] = ["5 min dynamic stretching"]
            day["rest_time"] = "45-60 seconds"
            day["tips"] = "Travel-friendly routine: hydrate and maintain sleep schedule."
        return plan

    @staticmethod
    def apply_injury_mode(plan: list[dict[str, Any]], injured_parts: list[str]) -> list[dict[str, Any]]:
        injured_parts_lower = {p.lower() for p in injured_parts}
        for day in plan:
            filtered = []
            for ex in day.get("exercises", []):
                if not any(part in ex.lower() for part in injured_parts_lower):
                    filtered.append(ex)
            day["exercises"] = filtered
            day["tips"] = "Avoid exercises that strain injured areas and consult a professional."
        return plan

    @staticmethod
    def apply_low_time_mode(plan: list[dict[str, Any]]) -> list[dict[str, Any]]:
        for day in plan:
            day["warmup"] = ["2 min jumping jacks", "2 min dynamic stretching"]
            day["exercises"] = [
                "HIIT: 30s burpees / 30s rest x 6",
                "HIIT: 30s mountain climbers / 30s rest x 6",
                "HIIT: 30s squats / 30s rest x 6",
            ]
            day["rest_time"] = "30 seconds"
            day["tips"] = "Low-time mode: keep intensity high and form strict."
        return plan
