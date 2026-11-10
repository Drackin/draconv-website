<template>
    <div class="w-screen h-screen relative overflow-auto">
        <Navbar />
        <NuxtPage />
    </div>
</template>

<style>
:root {
    background-color: #0b0b0b;
    color: #fff;
    font-family: "Space Grotesk", sans-serif;
    background-image:
        radial-gradient(ellipse 60% 55% at 50% -10%, rgba(255, 255, 255, 0.14), transparent 75%),
        radial-gradient(ellipse 45% 65% at 100% 80%, rgba(255, 255, 255, 0.06), transparent 75%),
        repeating-radial-gradient(ellipse at 100% 0%, transparent 0 79px, rgba(255, 255, 255, 0.045) 80px 81px, transparent 82px 160px),
        radial-gradient(circle, rgba(255, 255, 255, 0.1) 0.7px, transparent 1px),
        linear-gradient(135deg, #161616, #0b0b0b 60%, #111);
    background-size: auto, auto, auto, 24px 24px, auto;
    background-attachment: fixed;
}

html { height: 100%; overflow:auto; }
body { height: 100%; }

.ui-panel {
    border: 1px solid rgba(255, 255, 255, 0.1);
    border-radius: 1rem;
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.015)), rgba(14, 14, 14, 0.65);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.04), 0 16px 48px rgba(0, 0, 0, 0.18);
    backdrop-filter: blur(16px);
}

.ui-menu {
    background-color: rgba(18, 18, 18, 0.96);
}

.ui-control, .ui-nav-link, .ui-primary {
    border: 1px solid transparent;
    border-radius: 0.75rem;
    transition: background-color 0.2s ease, border-color 0.2s ease, color 0.2s ease, box-shadow 0.2s ease;
}

.ui-control {
    color: #d4d4d4;
    border-color: rgba(255, 255, 255, 0.1);
    background: linear-gradient(135deg, rgba(255, 255, 255, 0.045), transparent), rgba(255, 255, 255, 0.025);
    box-shadow: inset 0 1px 0 rgba(255, 255, 255, 0.03);
}

.ui-nav-link {
    color: #b5b5b5;
}

.ui-control:hover, .ui-nav-link:hover {
    color: #fff;
    border-color: rgba(255, 255, 255, 0.2);
    background-color: rgba(255, 255, 255, 0.07);
}

.ui-primary {
    color: #171717;
    border-color: rgba(255, 255, 255, 0.75);
    background: linear-gradient(135deg, #fff, #d4d4d4);
    box-shadow: inset 0 1px 0 #fff, 0 4px 24px rgba(255, 255, 255, 0.08);
}

.ui-primary:hover {
    box-shadow: inset 0 1px 0 #fff, 0 4px 28px rgba(255, 255, 255, 0.18);
}

.ui-control:focus-visible, .ui-nav-link:focus-visible, .ui-primary:focus-visible {
    outline: 2px solid #d4d4d4;
    outline-offset: 3px;
}

@media (prefers-reduced-motion: reduce) {
    .ui-control, .ui-nav-link, .ui-primary {
        transition: none;
    }
}
</style>
