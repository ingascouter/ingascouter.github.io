const savedTheme = localStorage.getItem('theme');
const themePreference = window.matchMedia("(prefers-color-scheme: dark)");
const selectedTheme = ['auto', 'dark', 'light'].includes(savedTheme) ? savedTheme : 'light';

function applyTheme(theme) {
    document.documentElement.style.colorScheme = theme === 'auto'
        ? (themePreference.matches ? 'dark' : 'light')
        : theme;
}

applyTheme(selectedTheme);

document.addEventListener('DOMContentLoaded', () => {
    const themeSelector = document.getElementById('theme-selector');
    const themeCheckbox = document.getElementById('theme-selector-toggle');
    const themeOptions = themeSelector.querySelectorAll('[data-theme]');

    themeCheckbox.addEventListener('change', () => {
        themeSelector.classList.toggle('is-closed', !themeCheckbox.checked);
    });

    themeSelector.addEventListener('focusin', () => {
        themeSelector.classList.remove('is-closed');
    });

    themeSelector.addEventListener('focusout', (event) => {
        if (!themeSelector.contains(event.relatedTarget) && !themeCheckbox.checked) {
            themeSelector.classList.add('is-closed');
        }
    });

    themeSelector.addEventListener('mouseenter', () => {
        if (!themeCheckbox.checked) {
            themeSelector.classList.remove('is-closed');
        }
    });

    themeOptions.forEach((option) => {
        option.setAttribute('aria-pressed', String(option.dataset.theme === selectedTheme));
        option.addEventListener('click', () => {
            const theme = option.dataset.theme;
            localStorage.setItem('theme', theme);
            applyTheme(theme);
            themeOptions.forEach((themeOption) => {
                themeOption.setAttribute('aria-pressed', String(themeOption === option));
            });
            themeCheckbox.checked = false;
            document.querySelector('.settings-content h2').focus();
        });
    });

    themePreference.addEventListener('change', () => {
        if (localStorage.getItem('theme') === 'auto') {
            applyTheme('auto');
        }
    });
});