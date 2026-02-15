<template>
    <div class="w-screen h-screen relative overflow-auto">
        <Navbar />
        <NuxtPage />
    </div>
</template>

<style>
:root {
    background: #111;
    color: #fff;
    font-family: "Space Grotesk", sans-serif;
    background-image: url("/grid.png");
}

html { height: 100%; overflow:auto; }
body { height: 100%; }
</style>