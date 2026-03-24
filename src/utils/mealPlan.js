import foodDb from '../data/food_db.json';

/**
 * Generates a structured meal plan based on "NAS Effect" templates.
 */
export function generateMealPlan(targets, preferences) {
    const { protein_grams, fat_grams, carb_grams } = targets;
    const { meals_per_day = 4, foods_to_exclude = [], selectedFoods } = preferences;

    // Helper to identify liquids
    const isLiquid = (name) => /milk|juice|oil|vinegar|syrup|honey/i.test(name);

    // Helper to identify "Sweet" items (fruit, sweeteners, dairy alternatives for shakes)
    const isSweet = (name) => /fruit|berry|strawberry|banana|apple|mango|pineapple|grape|peach|honey|syrup|sugar|sweetener/i.test(name);

    // Filter DB based on Selection
    const filterBySelection = (list, categoryKey) => {
        if (!selectedFoods || !selectedFoods[categoryKey]) return list;
        return list.filter(item => selectedFoods[categoryKey].includes(item.name));
    };

    const exclusionList = foods_to_exclude.map(x => x.toLowerCase());

    const isValidFood = (f) => {
        if (f.p_per_100g > 100 || f.c_per_100g > 100 || f.f_per_100g > 100) return false;
        if (f.kcal_per_100g > 950) return false;
        return true;
    };

    const filterFood = (list) => (list || []).filter(f =>
        !exclusionList.some(e => f.name.toLowerCase().includes(e)) && isValidFood(f)
    );

    const Proteins = filterBySelection(filterFood(foodDb.protein_sources), 'proteins');
    const Carbs = filterBySelection(filterFood(foodDb.carb_sources), 'carbs');
    const Fats = filterBySelection(filterFood(foodDb.fat_sources), 'fats');
    const Fruits = filterBySelection(filterFood(foodDb.fruits || []), 'fruits');

    if (Proteins.length === 0) Proteins.push(...filterFood(foodDb.protein_sources));
    if (Carbs.length === 0) Carbs.push(...filterFood(foodDb.carb_sources));
    if (Fats.length === 0) Fats.push(...filterFood(foodDb.fat_sources));

    const FruitSources = Fruits.length ? Fruits : Carbs.filter(c => isSweet(c.name));

    // CULINARY LOGIC: Decide if we can even make a shake meal
    const ShakeProteins = Proteins.filter(p => p.name.match(/Whey|Casein|Isolate|Yogurt|Greek/i));
    const canMakeShake = ShakeProteins.length > 0;

    // One meal is always the snack/shake (the last one)
    const shakeMealNumber = Math.max(1, meals_per_day);
    const mainMealCount = Math.max(1, meals_per_day - 1);

    let shakeProtein = canMakeShake ? 35 : 0;
    let shakeFat = 5;
    let shakeCarb = 30;

    const remainingP = Math.max(0, protein_grams - shakeProtein);
    const remainingF = Math.max(0, fat_grams - shakeFat);
    const remainingC = Math.max(0, carb_grams - shakeCarb);

    const pPerMain = mainMealCount > 0 ? remainingP / mainMealCount : 0;
    const fPerMain = mainMealCount > 0 ? remainingF / mainMealCount : 0;
    const cPerMain = mainMealCount > 0 ? remainingC / mainMealCount : 0;

    const plan = {
        daily_target: targets,
        daily_actual: { protein: 0, fat: 0, carbs: 0, calories: 0 },
        meals: []
    };

    // Helper to add item with logic for caps
    const addItem = (meal, foodItem, targetMacro, type, isMainMeal = true) => {
        if (!foodItem) return;
        let amount = 0;

        if (type === 'P' && foodItem.p_per_100g > 0) amount = (targetMacro / foodItem.p_per_100g) * 100;
        else if (type === 'C' && foodItem.c_per_100g > 0) amount = (targetMacro / foodItem.c_per_100g) * 100;
        else if (type === 'F' && foodItem.f_per_100g > 0) amount = (targetMacro / foodItem.f_per_100g) * 100;

        if (amount <= 0) return;

        let cap = 500;
        if (isMainMeal) {
            if (isLiquid(foodItem.name)) {
                if (type === 'F' || type === 'C') cap = 30;
                else cap = 250;
            } else {
                if (type === 'F') cap = 100;
                else cap = 400;
            }
        }

        amount = Math.min(amount, cap);

        meal.items.push({
            name: foodItem.name,
            amount_g: Math.round(amount),
            macros: {
                p: Math.round((amount / 100) * foodItem.p_per_100g),
                f: Math.round((amount / 100) * foodItem.f_per_100g),
                c: Math.round((amount / 100) * foodItem.c_per_100g),
                kcal: Math.round((amount / 100) * foodItem.kcal_per_100g)
            }
        });
    };

    for (let i = 1; i <= meals_per_day; i++) {
        const meal = { meal_number: i, items: [], macros: { protein: 0, fat: 0, carbs: 0, calories: 0 } };
        let pTarget, fTarget, cTarget;

        if (i === shakeMealNumber) {
            pTarget = shakeProtein;
            fTarget = shakeFat;
            cTarget = shakeCarb;

            // Only use specific Shake Proteins (Whey, etc)
            const whey = ShakeProteins[0]; // If it exists
            const liquid = Fats.find(f => f.name.includes('Almond Milk')) || Carbs.find(c => c.name.includes('Milk')) || Fats[0];
            const fruit = FruitSources[Math.floor(Math.random() * FruitSources.length)];

            if (whey) {
                addItem(meal, whey, pTarget, 'P', false);
            }

            if (liquid && (canMakeShake || isSweet(fruit?.name))) {
                const amt = 250;
                meal.items.push({
                    name: liquid.name,
                    amount_g: amt,
                    macros: {
                        p: Math.round((amt / 100) * liquid.p_per_100g),
                        f: Math.round((amt / 100) * liquid.f_per_100g),
                        c: Math.round((amt / 100) * liquid.c_per_100g),
                        kcal: Math.round((amt / 100) * liquid.kcal_per_100g)
                    }
                });
            }
            if (fruit) addItem(meal, fruit, cTarget, 'C', false);

        } else {
            pTarget = pPerMain;
            fTarget = fPerMain;
            cTarget = cPerMain;

            let pSource, cSource, fSource;

            if (i === 1) {
                pSource = Proteins.find(p => p.name.match(/Egg/i) && !p.name.includes('White')) || Proteins[0];
                cSource = Carbs.find(c => c.name.match(/Oat|Bread/i)) || Carbs.find(c => isSweet(c.name)) || Carbs[0];
                const solidFats = Fats.filter(f => !isLiquid(f.name));
                fSource = solidFats.find(f => f.name.match(/Butter|Yolk/i)) || solidFats[0] || Fats[0];
            } else {
                const meats = Proteins.filter(p => !p.name.match(/Egg|Whey|Yogurt|Greek/i));
                pSource = meats[Math.floor(Math.random() * meats.length)];

                const savoryStarches = Carbs.filter(c => !isSweet(c.name) && !c.name.match(/Oat/i));
                cSource = savoryStarches[Math.floor(Math.random() * savoryStarches.length)] || Carbs[0];

                const spray = Fats.find(f => f.name.includes("Avocado Oil Spray"));
                if (spray) {
                    fSource = spray;
                } else {
                    const savoryFats = Fats.filter(f => !isLiquid(f.name) && !isSweet(f.name));
                    fSource = savoryFats[Math.floor(Math.random() * savoryFats.length)] || Fats[0];
                }
            }

            addItem(meal, pSource, pTarget, 'P');

            const curP = meal.items.reduce((s, x) => s + x.macros.p, 0);
            const curF = meal.items.reduce((s, x) => s + x.macros.f, 0);
            const remF = Math.max(0, fTarget - curF);

            if (remF > 5) {
                // intermediate meals (not breakfast, not shake)
                if (i > 1 && i < shakeMealNumber && isLiquid(fSource.name) && !fSource.name.includes("Spray")) {
                    // Skip
                } else {
                    addItem(meal, fSource, remF, 'F');
                }
            }

            const curC = meal.items.reduce((s, x) => s + x.macros.c, 0);
            const remC = Math.max(0, cTarget - curC);

            if (remC > 5) {
                if (i > 1 && i < shakeMealNumber && isSweet(cSource.name)) {
                    // Skip
                } else {
                    addItem(meal, cSource, remC, 'C');
                }
            }
        }

        meal.items.forEach(item => {
            meal.macros.protein += item.macros.p;
            meal.macros.fat += item.macros.f;
            meal.macros.carbs += item.macros.c;
            meal.macros.calories += item.macros.kcal;
        });

        plan.meals.push(meal);
        plan.daily_actual.protein += meal.macros.protein;
        plan.daily_actual.fat += meal.macros.fat;
        plan.daily_actual.carbs += meal.macros.carbs;
        plan.daily_actual.calories += meal.macros.calories;
    }

    return plan;
}
