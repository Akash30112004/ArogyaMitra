export const sampleUser = {
  id: "demo-user",
  name: "Arjun Sharma",
  email: "arjun@arogyamitra.app",
  goal: "Lean muscle gain"
};

export const sampleWorkoutPlan = [
  {
    day: "Monday",
    warmup: "8 min mobility flow and brisk walk",
    exercises: ["Goblet squats x 12", "Push-ups x 15", "Bent-over rows x 12", "Plank x 45 sec"],
    restTime: "45 sec",
    fitnessTips: "Keep your breathing controlled and focus on full range of motion.",
    videoUrl: "https://www.youtube.com/watch?v=ml6cT4AZdqI",
    progress: 78
  },
  {
    day: "Tuesday",
    warmup: "5 min jump rope and hip openers",
    exercises: ["Deadlifts x 10", "Walking lunges x 20", "Mountain climbers x 30 sec", "Side plank x 30 sec"],
    restTime: "60 sec",
    fitnessTips: "Brace your core before every hinge movement.",
    videoUrl: "https://www.youtube.com/watch?v=2pLT-olgUJs",
    progress: 64
  },
  {
    day: "Wednesday",
    warmup: "10 min yoga mobility sequence",
    exercises: ["Active recovery walk 30 min", "Band pull-aparts x 20", "Bird dog x 12"],
    restTime: "30 sec",
    fitnessTips: "Recovery days still count. Keep the body moving gently.",
    videoUrl: "https://www.youtube.com/watch?v=v7AYKMP6rOE",
    progress: 52
  },
  {
    day: "Thursday",
    warmup: "6 min dynamic mobility",
    exercises: ["Bench press x 10", "Dumbbell shoulder press x 12", "Tricep dips x 15", "Russian twists x 20"],
    restTime: "45 sec",
    fitnessTips: "Lead every rep with posture and shoulder stability.",
    videoUrl: "https://www.youtube.com/watch?v=IODxDxX7oi4",
    progress: 83
  },
  {
    day: "Friday",
    warmup: "Light jog 7 min and ankle mobility",
    exercises: ["Kettlebell swings x 15", "Box step-ups x 12", "Burpees x 10", "Hollow hold x 30 sec"],
    restTime: "50 sec",
    fitnessTips: "Explode through the hips, not the lower back.",
    videoUrl: "https://www.youtube.com/watch?v=YSxHifyI1Kw",
    progress: 70
  },
  {
    day: "Saturday",
    warmup: "Cycling 8 min",
    exercises: ["HIIT sprints 10 rounds", "Skater jumps x 16", "Push press x 12", "Leg raises x 15"],
    restTime: "40 sec",
    fitnessTips: "Stay sharp on pacing so you can finish strong.",
    videoUrl: "https://www.youtube.com/watch?v=1f8yoFFdkcY",
    progress: 88
  },
  {
    day: "Sunday",
    warmup: "Gentle stretch and breathwork",
    exercises: ["Long walk 40 min", "Foam rolling", "Child's pose hold"],
    restTime: "As needed",
    fitnessTips: "Use the day to reset joints, sleep, and hydration.",
    videoUrl: "https://www.youtube.com/watch?v=4BOTvaRaDjI",
    progress: 40
  }
];

export const sampleMealPlan = [
  {
    day: "Monday",
    breakfast: "Oats bowl with banana, chia, and almond butter",
    lunch: "Grilled chicken quinoa salad",
    dinner: "Paneer stir fry with brown rice",
    snacks: "Greek yogurt and berries",
    calories: 2120,
    macros: { protein: 142, carbs: 215, fat: 68 }
  },
  {
    day: "Tuesday",
    breakfast: "Spinach omelette and sourdough toast",
    lunch: "Rajma bowl with millet",
    dinner: "Salmon, roasted veggies, and mashed sweet potato",
    snacks: "Mixed nuts and coconut water",
    calories: 2240,
    macros: { protein: 150, carbs: 228, fat: 71 }
  },
  {
    day: "Wednesday",
    breakfast: "Protein smoothie with oats and peanut butter",
    lunch: "Tofu wrap with hummus and greens",
    dinner: "Lentil soup and avocado toast",
    snacks: "Apple slices with peanut butter",
    calories: 2010,
    macros: { protein: 129, carbs: 208, fat: 64 }
  },
  {
    day: "Thursday",
    breakfast: "Poha with sprouts and boiled eggs",
    lunch: "Chicken rice bowl with veggies",
    dinner: "Dal makhani with chapati and cucumber salad",
    snacks: "Protein bar and orange",
    calories: 2180,
    macros: { protein: 146, carbs: 221, fat: 69 }
  },
  {
    day: "Friday",
    breakfast: "Yogurt parfait with granola and kiwi",
    lunch: "Chickpea pasta with pesto chicken",
    dinner: "Grilled tofu, soba noodles, and greens",
    snacks: "Trail mix",
    calories: 2090,
    macros: { protein: 138, carbs: 210, fat: 66 }
  },
  {
    day: "Saturday",
    breakfast: "Besan chilla with mint chutney",
    lunch: "Turkey sandwich and fruit bowl",
    dinner: "Burrito bowl with beans and lean beef",
    snacks: "Cottage cheese and pineapple",
    calories: 2300,
    macros: { protein: 152, carbs: 236, fat: 74 }
  },
  {
    day: "Sunday",
    breakfast: "Whole wheat pancakes with berries",
    lunch: "Mediterranean buddha bowl",
    dinner: "Light khichdi with roasted vegetables",
    snacks: "Dark chocolate and walnuts",
    calories: 1960,
    macros: { protein: 120, carbs: 201, fat: 60 }
  }
];

export const sampleProgress = {
  streak: 16,
  caloriesBurned: 3480,
  steps: 58214,
  weeklySummary: "4 strength sessions, 2 cardio sessions, average sleep 7.3h",
  weightProgress: [
    { week: "W1", value: 82.5 },
    { week: "W2", value: 81.8 },
    { week: "W3", value: 81.2 },
    { week: "W4", value: 80.7 }
  ],
  caloriesTrend: [
    { day: "Mon", value: 420 },
    { day: "Tue", value: 530 },
    { day: "Wed", value: 300 },
    { day: "Thu", value: 610 },
    { day: "Fri", value: 540 },
    { day: "Sat", value: 710 },
    { day: "Sun", value: 370 }
  ],
  weeklyActivity: [
    { name: "Strength", value: 4 },
    { name: "Cardio", value: 2 },
    { name: "Recovery", value: 1 }
  ],
  workoutStreak: [
    { day: "Mon", completed: 1 },
    { day: "Tue", completed: 1 },
    { day: "Wed", completed: 1 },
    { day: "Thu", completed: 1 },
    { day: "Fri", completed: 1 },
    { day: "Sat", completed: 0 },
    { day: "Sun", completed: 1 }
  ]
};

export const sampleChatHistory = [
  {
    id: "msg-1",
    role: "assistant",
    content: "I am AROMI. I can adapt workouts, meals, and recovery plans around travel, injuries, and schedule changes."
  }
];
