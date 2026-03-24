import React, { useState } from 'react';

const CategorySection = ({ category, selectedFoods, toggleFood, defaultOpen }) => {
    const [isOpen, setIsOpen] = useState(defaultOpen);

    return (
        <div style={{ marginBottom: '1rem', backgroundColor: 'var(--surface)', border: '1px solid var(--border)' }}>
            <button
                onClick={() => setIsOpen(!isOpen)}
                style={{
                    width: '100%',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    background: 'transparent',
                    border: 'none',
                    padding: '1.25rem 1.5rem',
                    cursor: 'pointer',
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.25rem',
                    fontWeight: 800,
                    textTransform: 'uppercase',
                    color: 'var(--text)',
                    textAlign: 'left'
                }}
            >
                {category.label}
                <span 
                    className="material-icons-outlined"
                    style={{ 
                        transform: isOpen ? 'rotate(180deg)' : 'none',
                        transition: 'transform 0.2s ease',
                        color: 'var(--text-faint)'
                    }}
                >
                    expand_more
                </span>
            </button>
            
            {isOpen && (
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fill, minmax(240px, 1fr))',
                    gap: '1rem',
                    padding: '0 1.5rem 1.5rem 1.5rem',
                    animation: 'fadeIn 0.2s ease-out'
                }}>
                    {category.items.map(item => {
                        const isSelected = selectedFoods[category.id] && selectedFoods[category.id].includes(item.name);
                        return (
                            <button
                                key={item.name}
                                onClick={() => toggleFood(category.id, item.name)}
                                style={{
                                    display: 'flex',
                                    alignItems: 'flex-start',
                                    gap: '0.75rem',
                                    padding: '1rem',
                                    backgroundColor: 'var(--card)',
                                    border: isSelected ? '2px solid #2e7d32' : '1px solid var(--border)',
                                    borderRadius: 0,
                                    cursor: 'pointer',
                                    textAlign: 'left',
                                    transition: 'all 0.15s',
                                    width: '100%',
                                    fontFamily: 'var(--font-body)'
                                }}
                                onMouseEnter={e => e.currentTarget.style.opacity = '0.8'}
                                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
                            >
                                <div style={{ flexShrink: 0, marginTop: '2px' }}>
                                    <span
                                        className="material-icons-outlined"
                                        style={{
                                            fontSize: '1.5rem',
                                            color: isSelected ? '#2e7d32' : 'var(--text-faint)'
                                        }}
                                    >
                                        {isSelected ? 'check_circle' : 'radio_button_unchecked'}
                                    </span>
                                </div>
                                <div>
                                    <h3 style={{
                                        fontWeight: 700,
                                        fontSize: '0.875rem',
                                        lineHeight: 1.3,
                                        color: 'var(--text)',
                                        margin: 0
                                    }}>
                                        {item.name}
                                    </h3>
                                    {item.protein != null && (
                                        <p style={{
                                            color: 'var(--text-faint)',
                                            fontSize: '0.75rem',
                                            marginTop: '0.25rem',
                                            margin: '0.25rem 0 0 0'
                                        }}>
                                            {Math.round(item.protein)}g P / {Math.round(item.kcal)} kcal
                                        </p>
                                    )}
                                </div>
                            </button>
                        );
                    })}
                </div>
            )}
        </div>
    );
};

const FoodSelector = ({ foodDb, onNext }) => {
    // Initialize state with no foods selected by default
    const [selectedFoods, setSelectedFoods] = useState({
        proteins: [],
        carbs: [],
        fats: [],
        fruits: []
    });

    const toggleFood = (category, foodName) => {
        setSelectedFoods(prev => {
            const list = prev[category] || [];
            if (list.includes(foodName)) {
                return { ...prev, [category]: list.filter(f => f !== foodName) };
            } else {
                return { ...prev, [category]: [...list, foodName] };
            }
        });
    };

    const handleContinue = () => {
        onNext(selectedFoods);
    };

    const categories = [
        { id: 'proteins', label: 'Protein Sources', items: foodDb.protein_sources || [] },
        { id: 'carbs', label: 'Carb Sources', items: foodDb.carb_sources || [] },
        { id: 'fats', label: 'Fat Sources', items: foodDb.fat_sources || [] },
        { id: 'fruits', label: 'Fruits & Others', items: foodDb.fruits || [] }
    ];

    return (
        <div style={{ width: '100%', maxWidth: '80rem', margin: '0 auto', paddingBottom: '5rem' }} className="animate-fade-in">
            {/* Header */}
            <header style={{ marginBottom: '2rem' }}>
                <h1 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
                    fontWeight: 900,
                    color: 'var(--text)',
                    textTransform: 'uppercase',
                    letterSpacing: '-0.025em',
                    marginBottom: '0.5rem'
                }}>
                    NAS EFFECT
                </h1>
                <p style={{
                    color: 'var(--text-muted)',
                    fontSize: '0.875rem',
                    margin: 0
                }}>
                    Select your preferred food sources to include in your nutrition plan. Tap to select/deselect.
                </p>
            </header>

            {/* Food Sections */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginBottom: '3rem' }}>
                {categories.map((category, index) => category.items.length > 0 && (
                    <CategorySection 
                        key={category.id}
                        category={category}
                        selectedFoods={selectedFoods}
                        toggleFood={toggleFood}
                        defaultOpen={index === 0}
                    />
                ))}
            </div>

            {/* Save Button */}
            <div style={{ width: '100%' }}>
                <button
                    onClick={handleContinue}
                    style={{
                        width: '100%',
                        backgroundColor: 'var(--card)',
                        color: 'var(--text)',
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: '1rem',
                        textTransform: 'uppercase',
                        padding: '1rem',
                        border: '1px solid var(--border)',
                        borderRadius: 0,
                        cursor: 'pointer',
                        letterSpacing: '0.05em',
                        transition: 'background-color 0.2s'
                    }}
                    onMouseEnter={e => e.target.style.backgroundColor = 'var(--surface)'}
                    onMouseLeave={e => e.target.style.backgroundColor = 'var(--card)'}
                >
                    Save Selections
                </button>
            </div>
        </div>
    );
};

export default FoodSelector;
