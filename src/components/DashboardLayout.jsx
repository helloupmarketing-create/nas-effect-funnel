import React from 'react';

const DashboardLayout = ({ children, sidebar, showSidebar = true }) => {
    return (
        <div style={{
            backgroundColor: 'var(--background)',
            color: 'var(--text)',
            fontFamily: 'var(--font-body)',
            minHeight: '100vh',
            display: 'flex',
            flexDirection: 'column',
            overflow: 'hidden'
        }}>
            {/* Navigation */}
            <header style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                borderBottom: '1px solid var(--border)',
                backgroundColor: 'var(--background)',
                padding: '1rem 1.5rem',
                position: 'sticky',
                top: 0,
                zIndex: 50
            }} className="header-mobile">
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <h1 style={{
                        fontFamily: 'var(--font-display)',
                        fontSize: '1.5rem',
                        letterSpacing: '-0.025em',
                        textTransform: 'uppercase',
                        lineHeight: 1,
                        color: 'var(--text)',
                        margin: 0
                    }}>
                        NAS EFFECT
                    </h1>
                </div>

                <nav style={{ display: 'flex', gap: '2rem' }} className="nav-links hidden-mobile">
                    <a href="#" style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.875rem',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        textDecoration: 'none',
                        transition: 'color 0.2s'
                    }}>Dashboard</a>
                    <a href="#" style={{
                        color: 'var(--text)',
                        fontSize: '0.875rem',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        textDecoration: 'none',
                        borderBottom: '2px solid var(--text)',
                        paddingBottom: '2px'
                    }}>Blueprint</a>
                    <a href="#" style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.875rem',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        textDecoration: 'none',
                        transition: 'color 0.2s'
                    }}>Training</a>
                    <a href="#" style={{
                        color: 'var(--text-muted)',
                        fontSize: '0.875rem',
                        fontFamily: 'var(--font-body)',
                        fontWeight: 500,
                        textTransform: 'uppercase',
                        letterSpacing: '0.05em',
                        textDecoration: 'none',
                        transition: 'color 0.2s'
                    }}>Community</a>
                </nav>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <button style={{
                        padding: '0.5rem',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.2s'
                    }}>
                        <span className="material-icons-outlined" style={{ fontSize: '1.5rem' }}>notifications</span>
                    </button>
                    <button style={{
                        padding: '0.5rem',
                        background: 'none',
                        border: 'none',
                        color: 'var(--text-muted)',
                        cursor: 'pointer',
                        borderRadius: '50%',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        transition: 'background 0.2s'
                    }}>
                        <span className="material-icons-outlined" style={{ fontSize: '1.5rem' }}>settings</span>
                    </button>
                </div>
            </header>

            <main style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'row',
                overflow: 'hidden'
            }} className="stack-mobile">
                {/* Main Content Area */}
                <div style={{
                    flex: 1,
                    display: 'flex',
                    flexDirection: 'column',
                    overflowY: 'auto',
                    padding: '2rem 2.5rem',
                    gap: '2rem'
                }} className="p-mobile">
                    {children}
                </div>

                {/* Sidebar / Pantry */}
                {showSidebar && sidebar && (
                    <aside style={{
                        width: '320px',
                        backgroundColor: 'var(--card)',
                        borderLeft: '1px solid var(--border)',
                        display: 'flex',
                        flexDirection: 'column',
                        overflow: 'hidden',
                        flexShrink: 0
                    }} className="w-full-mobile border-top-mobile-only">
                        {sidebar}
                    </aside>
                )}
            </main>
        </div>
    );
};

export default DashboardLayout;
