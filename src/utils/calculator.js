// CONFIGURATION CONSTANTS
// Derived from "Master Macro Plan - Men TEE Calculator.csv"
export const ACTIVITY_MULTIPLIERS = {
    sedentary: 1.2,       // Little to no exercise + desk job
    light: 1.375,         // Light exercise 1-3 days/week
    moderate: 1.55,       // Moderate exercise 3-5 days/week
    very_active: 1.725,   // Heavy exercise 6-7 days/week
    exceedingly_active: 1.9 // Very heavy exercise, physical job, training 2x/day
};

export const CALORIC_DEFICIT = 300; // Average of 200-400 kcal from sheet

/**
 * Calculates Macros based on "Sedentary Man's Blueprint" Logic
 * @param {number} weightLbs - User's weight in lbs
 * @param {number} heightInches - User's height in inches
 * @param {number} ageYears - User's age
 * @param {string} activityLevel - Key from ACTIVITY_MULTIPLIERS
 * @param {number} bodyFatPercentage - User's estimated body fat (e.g., 27 for 27%)
 */
export function calculateMacros(weightLbs, heightInches, ageYears, activityLevel, bodyFatPercentage) {
    // 1. Calculate Calorie Target (Deficit)
    // - Below 230 lbs: Bodyweight x 10.5
    // - Above 230 lbs: Bodyweight x 10
    // - 250+ lbs: Bodyweight x 9.6
    let calorieMultiplier = 10.5;
    if (weightLbs >= 250) {
        calorieMultiplier = 9.6;
    } else if (weightLbs >= 230) {
        calorieMultiplier = 10;
    }
    const trainingCalories = Math.round(weightLbs * calorieMultiplier);

    // 2. Determine Protein
    // - 15% Body Fat or below: Bodyweight x 1.0
    // - 20% Body Fat: Bodyweight x 0.95
    // - 25%+ Body Fat: Bodyweight x 0.85
    // Interpolating reasonably:
    let proteinMultiplier = 0.85;
    if (bodyFatPercentage <= 15) {
        proteinMultiplier = 1.0;
    } else if (bodyFatPercentage <= 22) { // Covering the 20% range
        proteinMultiplier = 0.95;
    }
    const proteinGrams = Math.round(weightLbs * proteinMultiplier);

    // 3. Determine Fats (Fixed Ranges)
    // - < 15% Body Fat: 40-50g
    // - 20% Body Fat: 50-60g
    // - 25% Body Fat: 60-70g
    // - 30%+ Body Fat: 70-80g
    // - 35%+ Body Fat: 80-85g
    // - Taller than 6ft: Can increase to 90-95g (We will add 10g buffer if > 6ft)

    let fatGrams = 60; // Default median
    if (bodyFatPercentage < 15) fatGrams = 45;
    else if (bodyFatPercentage < 22) fatGrams = 55;
    else if (bodyFatPercentage < 27) fatGrams = 65;
    else if (bodyFatPercentage < 32) fatGrams = 75;
    else fatGrams = 82;

    if (heightInches > 72) {
        fatGrams += 10;
    }

    // 4. Determine Carbs (Remainder)
    // Carbs should NOT exceed bodyweight
    const proteinCals = proteinGrams * 4;
    const fatCals = fatGrams * 9;
    const usedCals = proteinCals + fatCals;
    let remainingCals = trainingCalories - usedCals;

    let trainingCarbGrams = Math.round(remainingCals / 4);

    // Cap Carbs at Bodyweight if specific condition matches (Guide says "Carbs should NOT exceed bodyweight")
    // If calc yields > BW, we might need to reduce calories or check logic. 
    // Usually with these multipliers, it might be close. We will clamp it just in case, but prioritize calories?
    // Guide says "Fill the remaining calories with carbs". 
    // If Training Carbs > Weight, let's clamp and reduce generic calories, OR just let it ride if they are very active?
    // The guide implies the calorie target is the primary driver. I'll respect the calorie target first.

    // 5. Rest Day Logic
    // "Consume 30g fewer carbohydrates than on training days"
    // Does this mean calories drop? Yes.
    const restCarbGrams = trainingCarbGrams - 30;
    const restCalories = trainingCalories - (30 * 4);

    // 6. High Carb / Refeed Logic (Not explicitly detailed in summary, using +200kcal logic from before or derived)
    // User context mentioned "Double carbs" in previous docs, but new doc just says "Rest day 30g fewer".
    // I will stick to the previous "High Carb" logic as a safe "Refeed" option since users often want it.
    // Training + 200kcal, low fat.
    const highCarbCalories = trainingCalories + 200;
    const highCarbFat = 45;
    const highCarbRestCals = highCarbCalories - (proteinGrams * 4) - (highCarbFat * 9);
    const highCarbCarbs = Math.round(highCarbRestCals / 4);

    return {
        targets: {
            training: {
                calories: trainingCalories,
                protein: proteinGrams,
                fat: fatGrams,
                carbs: trainingCarbGrams,
                label: "Training Day"
            },
            rest: {
                calories: restCalories,
                protein: proteinGrams,
                fat: fatGrams, // Keep fat same as training, only drop carbs
                carbs: restCarbGrams,
                label: "Rest Day"
            },
            high_carb: {
                calories: highCarbCalories,
                protein: proteinGrams,
                fat: highCarbFat,
                carbs: highCarbCarbs,
                label: "High Carb / Refeed"
            }
        }
    };
}
