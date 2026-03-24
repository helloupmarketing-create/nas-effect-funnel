import React, { useState } from 'react';
import { ACTIVITY_MULTIPLIERS } from '../utils/calculator';

const CalculatorForm = ({ onCalculate }) => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        age: '',
        weightLbs: '',
        height_ft: '',
        height_in: '',
        body_fat: '',
        activityLevel: 'light',
        isSedentary: false
    });

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        // Convert Height to Total Inches
        const feet = parseFloat(formData.height_ft) || 0;
        const inches = parseFloat(formData.height_in) || 0;
        const totalHeightInches = (feet * 12) + inches;

        const payload = {
            name: formData.name,
            email: formData.email,
            age: formData.age,
            weightLbs: formData.weightLbs,
            heightInches: totalHeightInches,
            bodyFat: formData.body_fat,
            activityLevel: formData.activityLevel,
            isSedentary: formData.isSedentary
        };

        onCalculate(payload);
    };

    const inputStyle = {
        width: '100%',
        backgroundColor: 'transparent',
        border: '2px solid var(--primary)',
        color: 'var(--text)',
        padding: '0.75rem',
        borderRadius: 0,
        fontFamily: 'var(--font-body)',
        fontSize: '1rem',
        transition: 'border-color 0.2s',
        outline: 'none'
    };

    const labelStyle = {
        display: 'block',
        fontSize: '0.75rem',
        fontWeight: 700,
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
        color: 'var(--text)',
        marginBottom: '0.5rem'
    };

    return (
        <div style={{ width: '100%', maxWidth: '42rem', margin: '0 auto' }} className="animate-fade-in">
            {/* Step Indicator */}
            <div style={{ marginBottom: '2rem' }}>
                <p style={{
                    fontSize: '0.75rem',
                    fontWeight: 500,
                    letterSpacing: '0.1em',
                    color: 'var(--text-muted)',
                    textTransform: 'uppercase',
                    margin: 0
                }}>
                    Step 1 // Biometrics
                </p>
            </div>

            {/* Title */}
            <h2 style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: 'clamp(2rem, 5vw, 3rem)',
                textAlign: 'center',
                marginBottom: '3rem',
                textTransform: 'uppercase',
                lineHeight: 1.1,
                letterSpacing: '-0.025em',
                color: 'var(--text)'
            }}>
                Macro Calculator<br />Profile Setup
            </h2>

            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                {/* Full Name */}
                <div>
                    <label style={labelStyle} htmlFor="fullName">Full Name</label>
                    <input
                        type="text"
                        id="fullName"
                        name="name"
                        required
                        placeholder="John Doe"
                        value={formData.name}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                </div>

                {/* Email */}
                <div>
                    <label style={labelStyle} htmlFor="email">Email</label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        placeholder="john@example.com"
                        value={formData.email}
                        onChange={handleChange}
                        style={inputStyle}
                    />
                </div>

                {/* Age + Weight Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label style={labelStyle} htmlFor="age">Age</label>
                        <input
                            type="number"
                            id="age"
                            name="age"
                            required
                            placeholder="30"
                            value={formData.age}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </div>
                    <div>
                        <label style={labelStyle} htmlFor="weight">Weight (Lbs)</label>
                        <input
                            type="number"
                            id="weight"
                            name="weightLbs"
                            required
                            placeholder="180"
                            value={formData.weightLbs}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                    </div>
                </div>

                {/* Height + Body Fat Row */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                        <label style={labelStyle}>Height</label>
                        <div style={{ display: 'flex', gap: '0.75rem' }}>
                            <div style={{ position: 'relative', flex: 1 }}>
                                <input
                                    type="number"
                                    name="height_ft"
                                    required
                                    placeholder="Ft"
                                    value={formData.height_ft}
                                    onChange={handleChange}
                                    style={{ ...inputStyle, textAlign: 'right', paddingRight: '2rem' }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    right: '0.75rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--text-faint)',
                                    pointerEvents: 'none',
                                    fontSize: '0.875rem'
                                }}>Ft</span>
                            </div>
                            <div style={{ position: 'relative', flex: 1 }}>
                                <input
                                    type="number"
                                    name="height_in"
                                    required
                                    placeholder="In"
                                    value={formData.height_in}
                                    onChange={handleChange}
                                    style={{ ...inputStyle, textAlign: 'right', paddingRight: '2rem' }}
                                />
                                <span style={{
                                    position: 'absolute',
                                    right: '0.75rem',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    color: 'var(--text-faint)',
                                    pointerEvents: 'none',
                                    fontSize: '0.875rem'
                                }}>In</span>
                            </div>
                        </div>
                    </div>
                    <div>
                        <label style={labelStyle} htmlFor="bodyFat">Body Fat %</label>
                        <input
                            type="number"
                            id="bodyFat"
                            name="body_fat"
                            required
                            placeholder="20"
                            value={formData.body_fat}
                            onChange={handleChange}
                            style={inputStyle}
                        />
                        <div style={{ marginTop: '0.5rem' }}>
                            <details style={{ cursor: 'pointer' }}>
                                <summary style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 500, outline: 'none' }}>
                                    Don't know body fat percentage?
                                </summary>
                                <div style={{ marginTop: '0.5rem', padding: '0.5rem', border: '1px solid var(--border)', backgroundColor: 'var(--surface)' }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.5rem' }}>
                                        Use this image as a reference to estimate your body fat percentage:
                                    </p>
                                    <img 
                                        src="/body-fat-image.jpg" 
                                        alt="Body Fat Reference" 
                                        style={{ width: '100%', height: 'auto', display: 'block' }}
                                    />
                                </div>
                            </details>
                        </div>
                    </div>
                </div>

                {/* Activity Level */}
                <div>
                    <label style={labelStyle} htmlFor="activity">Activity Level</label>
                    <div style={{ position: 'relative' }}>
                        <select
                            id="activity"
                            name="activityLevel"
                            value={formData.activityLevel}
                            onChange={handleChange}
                            disabled={formData.isSedentary}
                            style={{
                                ...inputStyle,
                                appearance: 'none',
                                cursor: 'pointer',
                                opacity: formData.isSedentary ? 0.5 : 1
                            }}
                        >
                            {Object.keys(ACTIVITY_MULTIPLIERS).map(level => (
                                <option key={level} value={level}>
                                    {level.replace('_', ' ').toUpperCase()}
                                </option>
                            ))}
                        </select>
                        <div style={{
                            position: 'absolute',
                            right: '0.75rem',
                            top: '50%',
                            transform: 'translateY(-50%)',
                            pointerEvents: 'none',
                            color: 'var(--text)',
                            display: 'flex',
                            alignItems: 'center'
                        }}>
                            <span className="material-icons-outlined">expand_more</span>
                        </div>
                    </div>
                </div>

                {/* Sedentary Override */}
                <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.75rem',
                    padding: '1rem',
                    backgroundColor: 'var(--surface)',
                    border: '1px solid var(--border)'
                }}>
                    <input
                        type="checkbox"
                        id="isSedentary"
                        name="isSedentary"
                        checked={formData.isSedentary}
                        onChange={handleChange}
                        style={{
                            width: '1.25rem',
                            height: '1.25rem',
                            accentColor: 'var(--primary)',
                            cursor: 'pointer',
                            border: '2px solid var(--primary)',
                            borderRadius: 0
                        }}
                    />
                    <label htmlFor="isSedentary" style={{
                        cursor: 'pointer',
                        userSelect: 'none',
                        fontSize: '0.875rem',
                        color: 'var(--text)'
                    }}>
                        <span style={{ fontWeight: 700 }}>Sedentary Override:</span> I have a desk job / sedentary lifestyle
                    </label>
                </div>

                {/* Submit Button */}
                <div style={{ paddingTop: '1.5rem' }}>
                    <button
                        type="submit"
                        style={{
                            width: '100%',
                            backgroundColor: 'var(--primary)',
                            color: '#ffffff',
                            fontFamily: 'var(--font-display)',
                            fontWeight: 700,
                            padding: '1.25rem 1.5rem',
                            fontSize: '0.875rem',
                            letterSpacing: '0.05em',
                            textTransform: 'uppercase',
                            border: 'none',
                            borderRadius: 0,
                            cursor: 'pointer',
                            transition: 'opacity 0.2s'
                        }}
                        onMouseEnter={e => e.target.style.opacity = '0.85'}
                        onMouseLeave={e => e.target.style.opacity = '1'}
                    >
                        Generate My Blueprint
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CalculatorForm;
