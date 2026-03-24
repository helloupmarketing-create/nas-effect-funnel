import React from 'react';

const PantrySidebar = ({ foodDb }) => {
    return (
        <div style={{
            display: 'flex',
            flexDirection: 'column',
            height: '100%',
            backgroundColor: 'var(--card)',
            borderLeft: '1px solid var(--border)'
        }}>
            {/* Header */}
            <div style={{
                padding: '1.5rem',
                borderBottom: '1px solid var(--border)',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
            }}>
                <h3 style={{
                    fontFamily: 'var(--font-display)',
                    fontSize: '1.125rem',
                    fontWeight: 700,
                    textTransform: 'uppercase',
                    color: 'var(--text)',
                    margin: 0
                }}>Pantry & Fuel</h3>
                <span className="material-icons-outlined" style={{ color: 'var(--text)' }}>shopping_basket</span>
            </div>

            {/* Food Items List */}
            <div style={{
                flex: 1,
                overflowY: 'auto',
                padding: '1rem 1.5rem',
                display: 'flex',
                flexDirection: 'column',
                gap: '1.5rem'
            }}>
                {/* Proteins */}
                {foodDb.protein_sources.slice(0, 5).map((item, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        cursor: 'pointer'
                    }}>
                        <input
                            type="checkbox"
                            defaultChecked
                            style={{
                                marginTop: '3px',
                                width: '1.125rem',
                                height: '1.125rem',
                                accentColor: 'var(--primary)',
                                cursor: 'pointer',
                                borderRadius: '0.25rem'
                            }}
                        />
                        <div style={{ flex: 1 }}>
                            <p style={{
                                fontWeight: 700,
                                fontSize: '0.875rem',
                                color: 'var(--text)',
                                margin: 0
                            }}>{item.name}</p>
                            <p style={{
                                fontSize: '0.75rem',
                                color: 'var(--text-faint)',
                                margin: '0.125rem 0 0 0'
                            }}>
                                {Math.round(item.protein)}g P / {Math.round(item.kcal)} kcal
                            </p>
                        </div>
                        <span
                            className="material-icons-outlined"
                            style={{ fontSize: '1rem', color: 'var(--text)', opacity: 1 }}
                        >check_circle</span>
                    </div>
                ))}

                {/* Carbs */}
                {foodDb.carb_sources.slice(0, 3).map((item, idx) => (
                    <div key={idx} style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '0.75rem',
                        cursor: 'pointer'
                    }}>
                        <input
                            type="checkbox"
                            defaultChecked
                            style={{
                                marginTop: '3px',
                                width: '1.125rem',
                                height: '1.125rem',
                                accentColor: 'var(--primary)',
                                cursor: 'pointer',
                                borderRadius: '0.25rem'
                            }}
                        />
                        <div style={{ flex: 1 }}>
                            <p style={{
                                fontWeight: 700,
                                fontSize: '0.875rem',
                                color: 'var(--text)',
                                margin: 0
                            }}>{item.name}</p>
                            <p style={{
                                fontSize: '0.75rem',
                                color: 'var(--text-faint)',
                                margin: '0.125rem 0 0 0'
                            }}>
                                {Math.round(item.carbs)}g C / {Math.round(item.kcal)} kcal
                            </p>
                        </div>
                        <span
                            className="material-icons-outlined"
                            style={{ fontSize: '1rem', color: 'var(--text)', opacity: 1 }}
                        >check_circle</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default PantrySidebar;
