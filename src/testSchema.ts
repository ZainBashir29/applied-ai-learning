import { z } from "zod";

const workoutSchema = z.object({
  name: z.string(),
  difficulty: z.enum(["beginner", "intermediate", "advanced"]),
  durationInMinutes: z.number(),
});

type Workout = z.infer<typeof workoutSchema>;

const testWorkout = {
  name: "Push-up Workout",
  difficulty: "beginner",
  durationInMinutes: "20",
};

// const result = workoutSchema.safeParse(testWorkout);

// if (result.success) {
//   const workout: Workout = result.data;
//   console.log("Valid workout:", workout);
// } else {
//   console.log("Validation failed:", result.error?.issues);
// }

const aiResponse = `{
    "name": "Push-up Workout",
    "difficulty": "beginner",
    "durationInMinutes": "20",
}`;

try {
  const parsedData = JSON.parse(aiResponse);

  const result = workoutSchema.safeParse(parsedData);

  if (result.success) {
    const workout: Workout = result.data;
    console.log("Valid workout:", workout);
  } else {
    console.log("Validation failed:", result.error?.issues);
  }
} catch (error) {
  console.error("Failed to process AI response:", error);
}
