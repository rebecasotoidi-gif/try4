// Theme: persisted preference + sync with <html class="dark">.
// Initial paint: see inline script in index.html (avoids flash).

export const THEME_STORAGE_KEY = 'try4-theme';

/** @param {'light' | 'dark'} mode */
export function applyTheme(mode) {
    document.documentElement.classList.toggle('dark', mode === 'dark');
    try {
        localStorage.setItem(THEME_STORAGE_KEY, mode);
    } catch {
        /* ignore */
    }
}
