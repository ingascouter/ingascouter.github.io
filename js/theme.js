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
    const themeOptions = themeSelector.querySelectorAll('[data-theme]');
    const winterModeToggle = document.getElementById('winter-mode-toggle');
    const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
    let snowCanvas;
    let snowContext;
    let snowflakes = [];
    let snowAnimationFrame;

    themeOptions.forEach((option) => {
        option.setAttribute('aria-pressed', String(option.dataset.theme === selectedTheme));
        option.addEventListener('click', () => {
            const theme = option.dataset.theme;
            localStorage.setItem('theme', theme);
            applyTheme(theme);
            themeOptions.forEach((themeOption) => {
                themeOption.setAttribute('aria-pressed', String(themeOption === option));
            });
            document.querySelector('.settings-content h2').focus();
        });
    });

    themePreference.addEventListener('change', () => {
        if (localStorage.getItem('theme') === 'auto') {
            applyTheme('auto');
        }
    });

    function drawSnow() {
        if (!snowContext || !snowCanvas) return;

        snowContext.clearRect(0, 0, window.innerWidth, window.innerHeight);
        snowContext.fillStyle = 'rgba(255, 255, 255, 0.8)';
        snowContext.shadowColor = 'rgba(90, 110, 125, 0.5)';
        snowContext.shadowBlur = 3;
        snowflakes.forEach((flake) => {
            snowContext.beginPath();
            snowContext.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
            snowContext.fill();

            flake.y += flake.speed;
            flake.x += Math.sin(flake.y * 0.01 + flake.phase) * flake.drift;
            if (flake.y > window.innerHeight + flake.radius) {
                flake.y = -flake.radius;
                flake.x = Math.random() * window.innerWidth;
            }
        });

        if (!reducedMotionPreference.matches) {
            snowAnimationFrame = window.requestAnimationFrame(drawSnow);
        }
    }

    function resizeSnow() {
        if (!snowCanvas || !snowContext) return;

        const pixelRatio = Math.min(window.devicePixelRatio || 1, 2);
        snowCanvas.width = window.innerWidth * pixelRatio;
        snowCanvas.height = window.innerHeight * pixelRatio;
        snowContext.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
        const flakeCount = Math.max(35, Math.min(120, Math.round(window.innerWidth / 12)));
        snowflakes = Array.from({ length: flakeCount }, () => ({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            radius: Math.random() * 2 + 1,
            speed: Math.random() * 1.2 + 0.4,
            drift: Math.random() * 0.5,
            phase: Math.random() * Math.PI * 2
        }));
        drawSnow();
    }

    function setWinterMode(enabled) {
        if (!enabled) {
            window.cancelAnimationFrame(snowAnimationFrame);
            snowCanvas?.remove();
            snowCanvas = null;
            snowContext = null;
            snowflakes = [];
            return;
        }

        if (snowCanvas) return;
        snowCanvas = document.createElement('canvas');
        snowCanvas.className = 'winter-snow';
        snowCanvas.setAttribute('aria-hidden', 'true');
        snowContext = snowCanvas.getContext('2d');
        if (!snowContext) {
            snowCanvas = null;
            throw new Error('Could not initialize the winter mode canvas.');
        }
        document.body.appendChild(snowCanvas);
        resizeSnow();
    }

    winterModeToggle.checked = localStorage.getItem('winterMode') === 'true';
    setWinterMode(winterModeToggle.checked);
    winterModeToggle.addEventListener('change', () => {
        localStorage.setItem('winterMode', String(winterModeToggle.checked));
        setWinterMode(winterModeToggle.checked);
    });

    window.addEventListener('resize', () => {
        if (!snowCanvas) return;
        window.cancelAnimationFrame(snowAnimationFrame);
        resizeSnow();
    });

    reducedMotionPreference.addEventListener('change', () => {
        if (!snowCanvas) return;
        window.cancelAnimationFrame(snowAnimationFrame);
        drawSnow();
    });
});
