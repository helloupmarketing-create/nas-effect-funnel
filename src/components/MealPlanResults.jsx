import React, { useState } from 'react';
import { generateMealPlan } from '../utils/mealPlan';

// SVG Donut Ring Chart — 128px, editorial style
const DonutRing = ({ label, value, percentage }) => {
    const radius = 56;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (percentage / 100) * circumference;

    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            position: 'relative',
            width: '128px',
            height: '128px'
        }}>
            <svg style={{ width: '100%', height: '100%', transform: 'rotate(-90deg)' }}>
                <circle
                    cx="64" cy="64" r={radius}
                    fill="transparent"
                    stroke="var(--border)"
                    strokeWidth="8"
                />
                <circle
                    cx="64" cy="64" r={radius}
                    fill="transparent"
                    stroke="var(--text)"
                    strokeWidth="8"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="butt"
                />
            </svg>
            <div style={{
                position: 'absolute',
                inset: 0,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                textAlign: 'center'
            }}>
                <span style={{
                    fontSize: '0.625rem',
                    textTransform: 'uppercase',
                    fontWeight: 600,
                    color: 'var(--text-muted)',
                    letterSpacing: '0.05em'
                }}>{label}</span>
                <span style={{
                    fontSize: '1.25rem',
                    fontWeight: 700,
                    fontFamily: 'var(--font-display)',
                    lineHeight: 1,
                    color: 'var(--text)'
                }}>{value}g</span>
                <span style={{
                    fontSize: '0.625rem',
                    fontWeight: 700,
                    color: 'var(--text-faint)'
                }}>{percentage}%</span>
            </div>
        </div>
    );
};

// Food icon helper
const getFoodIcon = (item) => {
    if (item.macros.p > 20) return 'kebab_dining';
    if (item.macros.c > 20) return 'rice_bowl';
    return 'grain';
};

const MealPlanResults = ({ macroResults, selectedFoods, onReset }) => {
    const [preferences, setPreferences] = useState({
        mealsPerDay: 4,
        exclusions: ''
    });
    const [mealPlan, setMealPlan] = useState(null);
    const [loading, setLoading] = useState(false);
    const [selectedDay, setSelectedDay] = useState('training');

    const currentMacros = macroResults.targets[selectedDay];

    const handleGenerate = () => {
        setLoading(true);
        setTimeout(() => {
            const plan = generateMealPlan({
                protein_grams: currentMacros.protein,
                fat_grams: currentMacros.fat,
                carb_grams: currentMacros.carbs
            }, {
                meals_per_day: parseInt(preferences.mealsPerDay),
                foods_to_exclude: preferences.exclusions.split(',').map(s => s.trim()).filter(Boolean),
                selectedFoods: selectedFoods
            });
            setMealPlan(plan);
            setLoading(false);
        }, 800);
    };

    const handleEmail = () => {
        alert("Integration Point: Sending payload to GHL Webhook...");
        console.log("PAYLOAD_TO_GHL", { user_macros: macroResults, meal_plan: mealPlan });
    };

    return (
        <div className="animate-fade-in" style={{ width: '100%' }}>
            {/* Section Header */}
            <div style={{ marginBottom: '2rem' }}>
                <h1 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(2rem, 5vw, 3rem)',
                    color: 'var(--text)',
                    letterSpacing: '-0.025em',
                    margin: '0 0 0.5rem 0'
                }}>
                    Macro Blueprint
                </h1>
                <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '1rem',
                    margin: 0
                }}>
                    Protocol: Hypertrophy Phase 3 // Week 4
                </p>
            </div>

            {/* Day Type Selector */}
            <div style={{ marginBottom: '2rem' }}>
                <div style={{
                    display: 'flex',
                    border: '1px solid var(--border)',
                    width: 'fit-content'
                }}>
                    {['training', 'rest', 'high_carb'].map(type => (
                        <button
                            key={type}
                            onClick={() => { setSelectedDay(type); setMealPlan(null); }}
                            style={{
                                padding: '0.5rem 1.25rem',
                                fontFamily: 'var(--font-body)',
                                fontWeight: selectedDay === type ? 700 : 400,
                                fontSize: '0.75rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                background: selectedDay === type ? 'var(--text)' : 'transparent',
                                color: selectedDay === type ? 'var(--background)' : 'var(--text-muted)',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.2s'
                            }}
                        >
                            {macroResults.targets[type].label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Content: Two columns on desktop */}
            <div style={{ display: 'flex', gap: '2rem', flexWrap: 'wrap' }}>
                {/* Left Column: Blueprint */}
                <div style={{ flex: 1, minWidth: '320px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                    {/* Daily Energy + Donut Rings Card */}
                    <div style={{
                        backgroundColor: 'var(--card)',
                        border: '1px solid var(--border)',
                        borderRadius: '0.5rem',
                        padding: '2rem'
                    }}>
                        <div style={{
                            display: 'flex',
                            flexDirection: 'row',
                            justifyContent: 'space-between',
                            alignItems: 'flex-start',
                            gap: '2rem',
                            flexWrap: 'wrap'
                        }}>
                            {/* Left: Calorie Display */}
                            <div style={{ flex: 1, minWidth: '180px' }}>
                                <h3 style={{
                                    fontSize: '0.75rem',
                                    fontWeight: 600,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    color: 'var(--text-muted)',
                                    marginBottom: '0.5rem'
                                }}>Daily Energy</h3>
                                <div style={{
                                    fontFamily: 'var(--font-display)',
                                    lineHeight: 1,
                                    marginBottom: '0.5rem'
                                }}>
                                    <span style={{ fontSize: '4rem', color: 'var(--text)' }}>
                                        {currentMacros.calories}
                                    </span>
                                    <span style={{ fontSize: '2rem', color: 'var(--text)', marginLeft: '0.25rem' }}>
                                        KCAL
                                    </span>
                                </div>
                                <p style={{
                                    color: 'var(--text-muted)',
                                    fontWeight: 500,
                                    fontSize: '0.875rem',
                                    margin: 0
                                }}>Target: {currentMacros.calories}</p>
                            </div>

                            {/* Right: Donut Rings */}
                            <div style={{
                                display: 'flex',
                                flexWrap: 'wrap',
                                gap: '1.5rem',
                                justifyContent: 'center'
                            }}>
                                <DonutRing label="Protein" value={currentMacros.protein} percentage={100} />
                                <DonutRing label="Carbs" value={currentMacros.carbs} percentage={100} />
                                <DonutRing label="Fats" value={currentMacros.fat} percentage={100} />
                            </div>
                        </div>
                    </div>

                    {/* Meal Configuration Card */}
                    <div style={{
                        backgroundColor: 'var(--card)',
                        border: '1px solid var(--border)',
                        borderRadius: '0.5rem',
                        padding: '1.5rem'
                    }}>
                        <div style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            marginBottom: '1rem'
                        }}>
                            <h3 style={{
                                fontFamily: 'var(--font-display)',
                                fontSize: '1rem',
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                color: 'var(--text)'
                            }}>Meal Configuration</h3>
                            <span className="material-icons-outlined" style={{ color: 'var(--text-faint)' }}>restaurant_menu</span>
                        </div>
                        <div>
                            <label style={{
                                display: 'block',
                                fontSize: '0.875rem',
                                fontWeight: 500,
                                color: 'var(--text-muted)',
                                marginBottom: '0.5rem'
                            }}>Meals per Day</label>
                            <div style={{ position: 'relative' }}>
                                <select
                                    value={preferences.mealsPerDay}
                                    onChange={(e) => {
                                        const newCount = e.target.value;
                                        setPreferences(prev => ({ ...prev, mealsPerDay: newCount }));
                                        setMealPlan(null);
                                    }}
                                    style={{
                                        width: '100%',
                                        padding: '0.75rem',
                                        border: '1px solid var(--border)',
                                        borderRadius: '0.375rem',
                                        backgroundColor: 'transparent',
                                        color: 'var(--text)',
                                        fontFamily: 'var(--font-body)',
                                        fontSize: '0.875rem',
                                        appearance: 'none',
                                        cursor: 'pointer'
                                    }}
                                >
                                    <option value="3">3 Meals</option>
                                    <option value="4">4 Meals</option>
                                    <option value="5">5 Meals</option>
                                    <option value="6">6 Meals</option>
                                </select>
                                <div style={{
                                    position: 'absolute',
                                    right: '0.75rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    pointerEvents: 'none',
                                    color: 'var(--text-muted)'
                                }}>
                                    <span className="material-icons-outlined">expand_more</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Generate Button — Brutalist */}
                    {!mealPlan && (
                        <button
                            onClick={handleGenerate}
                            disabled={loading}
                            style={{
                                width: '100%',
                                backgroundColor: 'var(--card)',
                                color: 'var(--text)',
                                fontFamily: 'var(--font-display)',
                                fontSize: '1.125rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                padding: '1.25rem',
                                border: '2px solid var(--text)',
                                borderRadius: 0,
                                boxShadow: 'var(--shadow-hard)',
                                cursor: loading ? 'wait' : 'pointer',
                                transition: 'all 0.2s',
                                opacity: loading ? 0.6 : 1
                            }}
                            onMouseEnter={e => {
                                if (!loading) {
                                    e.target.style.transform = 'translate(2px, 2px)';
                                    e.target.style.boxShadow = '2px 2px 0px 0px var(--text)';
                                }
                            }}
                            onMouseLeave={e => {
                                e.target.style.transform = 'translate(0, 0)';
                                e.target.style.boxShadow = 'var(--shadow-hard)';
                            }}
                        >
                            {loading ? 'Calculating Optimal Fuel...' : 'Generate Meal Plan'}
                        </button>
                    )}
                </div>

                {/* Right Column: Pantry sidebar is handled by parent */}
            </div>

            {/* ============================================================
                MEAL PLAN OUTPUT (vertical list)
               ============================================================ */}
            {mealPlan && !mealPlan.error && (
                <div style={{ marginTop: '3rem' }}>
                    {/* Section Title */}
                    <div style={{ marginBottom: '1.5rem' }}>
                        <h2 style={{
                            fontFamily: 'var(--font-body)',
                            fontSize: '1.875rem',
                            fontWeight: 300,
                            textTransform: 'uppercase',
                            letterSpacing: '0.05em',
                            color: 'var(--text)',
                            marginBottom: '0.5rem'
                        }}>Daily Meal Plan</h2>
                        <div style={{
                            height: '4px',
                            width: '4rem',
                            backgroundColor: 'var(--text)',
                            borderRadius: '2px'
                        }} />
                    </div>

                    {/* Meal List */}
                    <div style={{
                        borderTop: '1px solid var(--border)',
                        borderBottom: '1px solid var(--border)'
                    }}>
                        {mealPlan.meals.map((meal, idx) => (
                            <div
                                key={meal.meal_number}
                                style={{
                                    padding: '1.5rem 0',
                                    borderBottom: idx < mealPlan.meals.length - 1 ? '1px solid var(--border)' : 'none',
                                    transition: 'background-color 0.15s'
                                }}
                            >
                                {/* Meal Header Row */}
                                <div style={{
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'baseline',
                                    marginBottom: '1rem'
                                }}>
                                    <h3 style={{
                                        fontSize: '1.125rem',
                                        fontWeight: 700,
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        color: 'var(--text)',
                                        margin: 0,
                                        fontFamily: 'var(--font-body)'
                                    }}>
                                        Meal {meal.meal_number}
                                    </h3>
                                    <div style={{
                                        fontSize: '0.875rem',
                                        fontWeight: 500,
                                        color: 'var(--text)',
                                        fontVariantNumeric: 'tabular-nums',
                                        letterSpacing: '-0.025em'
                                    }}>
                                        <span style={{ fontWeight: 700 }}>{meal.macros.calories} kcal</span>
                                        <span style={{ margin: '0 0.25rem', color: 'var(--text-muted)' }}>·</span>
                                        {meal.macros.protein}P
                                        <span style={{ margin: '0 0.25rem', color: 'var(--text-muted)' }}>·</span>
                                        {meal.macros.carbs}C
                                        <span style={{ margin: '0 0.25rem', color: 'var(--text-muted)' }}>·</span>
                                        {meal.macros.fat}F
                                    </div>
                                </div>

                                {/* Food Items */}
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', paddingLeft: '0.25rem' }}>
                                    {meal.items.map((item, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '1rem' }}>
                                            <div style={{ marginTop: '2px', color: 'var(--text-muted)' }}>
                                                <span className="material-icons-outlined" style={{ fontSize: '1.5rem' }}>
                                                    {getFoodIcon(item)}
                                                </span>
                                            </div>
                                            <div>
                                                <p style={{
                                                    fontWeight: 500,
                                                    fontSize: '1rem',
                                                    color: 'var(--text)',
                                                    margin: 0
                                                }}>{item.name}</p>
                                                <p style={{
                                                    fontSize: '0.75rem',
                                                    color: 'var(--text-muted)',
                                                    marginTop: '0.125rem',
                                                    margin: '0.125rem 0 0 0',
                                                    fontVariantNumeric: 'tabular-nums'
                                                }}>
                                                    {item.amount_g}g · {item.macros.p}P · {item.macros.c}C · {item.macros.f}F
                                                </p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>

                    {/* Daily Totals */}
                    <div style={{
                        marginTop: '2rem',
                        borderTop: '2px solid var(--text)',
                        paddingTop: '1.5rem',
                        paddingBottom: '3rem'
                    }}>
                        <div style={{
                            display: 'flex',
                            flexWrap: 'wrap',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: '1rem'
                        }}>
                            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.5rem' }}>
                                <h3 style={{
                                    fontSize: '1.125rem',
                                    fontWeight: 700,
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.05em',
                                    color: 'var(--text)',
                                    margin: 0
                                }}>Daily Totals:</h3>
                                <p style={{
                                    fontSize: '1.125rem',
                                    fontWeight: 500,
                                    fontVariantNumeric: 'tabular-nums',
                                    color: 'var(--text)',
                                    margin: 0
                                }}>
                                    {mealPlan.daily_actual.calories} kcal
                                </p>
                            </div>
                            <div style={{
                                display: 'flex',
                                gap: '2rem',
                                fontVariantNumeric: 'tabular-nums',
                                fontWeight: 500,
                                color: 'var(--text-muted)'
                            }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
                                    <span style={{
                                        fontSize: '0.625rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        fontWeight: 700,
                                        color: 'var(--text)'
                                    }}>Protein</span>
                                    <span style={{ fontSize: '1.125rem', color: 'var(--text)' }}>
                                        {mealPlan.daily_actual.protein}g
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
                                    <span style={{
                                        fontSize: '0.625rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        fontWeight: 700,
                                        color: 'var(--text)'
                                    }}>Carbs</span>
                                    <span style={{ fontSize: '1.125rem', color: 'var(--text)' }}>
                                        {mealPlan.daily_actual.carbs}g
                                    </span>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.125rem' }}>
                                    <span style={{
                                        fontSize: '0.625rem',
                                        textTransform: 'uppercase',
                                        letterSpacing: '0.1em',
                                        fontWeight: 700,
                                        color: 'var(--text)'
                                    }}>Fat</span>
                                    <span style={{ fontSize: '1.125rem', color: 'var(--text)' }}>
                                        {mealPlan.daily_actual.fat}g
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Action Buttons */}
                    <div style={{
                        display: 'flex',
                        justifyContent: 'flex-end',
                        gap: '1rem',
                        flexWrap: 'wrap',
                        paddingBottom: '3rem'
                    }}>
                        <button
                            onClick={onReset}
                            style={{
                                padding: '1rem 2rem',
                                backgroundColor: 'var(--surface)',
                                color: 'var(--text)',
                                border: '1px solid var(--border)',
                                borderRadius: 0,
                                fontFamily: 'var(--font-body)',
                                fontWeight: 700,
                                fontSize: '0.875rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                cursor: 'pointer',
                                transition: 'background-color 0.2s'
                            }}
                            className="w-full-mobile"
                            onMouseEnter={e => e.target.style.backgroundColor = 'var(--border)'}
                            onMouseLeave={e => e.target.style.backgroundColor = 'var(--surface)'}
                        >
                            Start Over
                        </button>
                        <button
                            onClick={handleEmail}
                            style={{
                                padding: '1rem 2.5rem',
                                backgroundColor: 'var(--text)',
                                color: 'var(--background)',
                                border: 'none',
                                borderRadius: 0,
                                fontFamily: 'var(--font-display)',
                                fontWeight: 700,
                                fontSize: '1rem',
                                textTransform: 'uppercase',
                                letterSpacing: '0.05em',
                                cursor: 'pointer',
                                display: 'flex',
                                alignItems: 'center',
                                gap: '0.75rem',
                                transition: 'opacity 0.2s'
                            }}
                            className="w-full-mobile"
                            onMouseEnter={e => e.target.style.opacity = '0.85'}
                            onMouseLeave={e => e.target.style.opacity = '1'}
                        >
                            <span className="material-icons-outlined">save_alt</span>
                            Save & Email Plan
                        </button>
                    </div>
                </div>
            )}

            {mealPlan && mealPlan.error && (
                <p style={{ color: '#dc2626', marginTop: '1rem' }}>{mealPlan.error}</p>
            )}
        </div>
    );
};

export default MealPlanResults;
