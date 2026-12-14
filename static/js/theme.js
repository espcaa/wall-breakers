(() => {
    const root = document.documentElement;
    const system = window.matchMedia("(prefers-color-scheme: light)");
    const meta = document.querySelector('meta[name="theme-color"]');
    let preference;
    try {
        preference = localStorage.getItem("wallbreakers-theme");
    } catch { /* Storage may be disabled. */ }

    function applyTheme() {
        const light = preference ? preference === "light" : system.matches;
        root.dataset.theme = light ? "light" : "dark";
        meta.content = light ? "#fcfbf7" : "#000000";
        document.querySelector("#theme-toggle")?.setAttribute(
            "aria-label", light ? "Switch to dark mode" : "Switch to light mode"
        );
    }

    applyTheme();
    system.addEventListener("change", applyTheme);
    document.addEventListener("DOMContentLoaded", () => {
        applyTheme();
        document.querySelector("#theme-toggle")?.addEventListener("click", () => {
            preference = root.dataset.theme === "light" ? "dark" : "light";
            applyTheme();
            try {
                localStorage.setItem("wallbreakers-theme", preference);
            } catch { /* The toggle still works for this page. */ }
        });
    });
})();
