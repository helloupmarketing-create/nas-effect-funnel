import { useState } from 'react';
import { calculateMacros } from './utils/calculator';
import './index.css';
import CalculatorForm from './components/CalculatorForm';
import FoodSelector from './components/FoodSelector';
import MealPlanResults from './components/MealPlanResults';
import DashboardLayout from './components/DashboardLayout';
import PantrySidebar from './components/PantrySidebar';
import foodDb from './data/food_db.json';

function App() {
    const [step, setStep] = useState(1);
    const [macroResults, setMacroResults] = useState(null);
    const [selectedFoods, setSelectedFoods] = useState(null);

    const handleCalculate = (formData) => {
        // ... (logging removed for brevity in diff, keeping logic)
        try {
            const { weightLbs, heightInches, age, activityLevel, bodyFat, isSedentary } = formData;
            const results = calculateMacros(
                parseFloat(weightLbs),
                parseFloat(heightInches),
                parseFloat(age),
                isSedentary ? 'sedentary' : activityLevel,
                parseFloat(bodyFat)
            );
            setMacroResults(results);
            setStep(2);
        } catch (error) {
            console.error("Calculation Error:", error);
            alert("Error calculating macros. Please check your inputs.");
        }
    };

    const handleFoodSelection = (selection) => {
        setSelectedFoods(selection);
        setStep(3);
    };

    const handleReset = () => {
        setStep(1);
        setMacroResults(null);
        setSelectedFoods(null);
    };

    // Determine sidebar content based on step
    const sidebarContent = step === 3 ? <PantrySidebar foodDb={foodDb} /> : null;

    return (
        <DashboardLayout sidebar={sidebarContent} showSidebar={!!sidebarContent}>
            {step === 1 && (
                <CalculatorForm onCalculate={handleCalculate} />
            )}

            {step === 2 && (
                <FoodSelector
                    foodDb={foodDb}
                    onNext={handleFoodSelection}
                />
            )}

            {step === 3 && macroResults && (
                <MealPlanResults
                    macroResults={macroResults}
                    selectedFoods={selectedFoods}
                    onReset={handleReset}
                />
            )}
        </DashboardLayout>
    );
}

export default App;
