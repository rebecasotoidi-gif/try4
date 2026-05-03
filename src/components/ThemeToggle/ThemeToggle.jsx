// Toggles <html class="dark">. Preference is stored under theme.js THEME_STORAGE_KEY.

import { useEffect, useState } from 'react';
import { applyTheme } from '../../theme';

function ThemeToggle() {
    const [mode, setMode] = useState(() =>
        document.documentElement.classList.contains('dark') ? 'dark' : 'light',
    );

    useEffect(() => {
        applyTheme(mode);
    }, [mode]);

    return (
        <button
            type="button"
            className="rounded-full border border-action-secondary bg-card px-3 py-1.5 text-sm font-medium text-text-primary shadow-sm transition-colors hover:bg-btn-secondary-hover"
            onClick={() => setMode((m) => (m === 'dark' ? 'light' : 'dark'))}
            aria-pressed={mode === 'dark'}
            title="Switch light / dark theme (saved in localStorage)"
        >
            {mode === 'dark' ? 'Dark' : 'Light'} theme
        </button>
    );
}

export default ThemeToggle;
