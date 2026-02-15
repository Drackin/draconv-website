<template>
    <nav class="sticky top-0 w-full flex justify-between md:justify-evenly h-20 p-2 z-[99] backdrop-blur-sm items-center">
        <NuxtImg src="/icon.png" class="size-14 max-md:ml-4" />

        <section class="max-md:hidden flex space-x-4">
            <button v-for="nav in navs" @click="() => scrollTo(nav.href)">
                {{ nav.name }}
            </button>
        </section>

        <section class="md:hidden">
            <button @click="isMenuOpen = !isMenuOpen" class="flex items-center space-x-2 py-2 px-4 h-12 hover:underline">
                <Icon name="solar:hamburger-menu-outline" class="text-2xl" />
            </button>

            <!-- mobile menu with transition -->
            <Transition name="fade">
                <div v-if="isMenuOpen" class="absolute top-16 right-4 w-1/2 bg-[#111] border border-neutral-800 rounded-xl mt-2 p-4 flex flex-col space-y-4">
                    <button v-for="nav in navs" @click="scrollTo(nav.href)" class="w-full text-left">
                        {{ nav.name }}
                    </button>

                    <NuxtLink to="https://github.com/Drackin/Draconv" target="_blank" class="flex space-x-2 items-center hover:underline">
                        <Icon name="simple-icons:github" />
                        <p>GitHub</p>
                    </NuxtLink>
                </div>
            </Transition>
        </section>

        <NuxtLink to="https://github.com/Drackin/Draconv" target="_blank" class="max-md:hidden flex space-x-2 items-center py-2 px-4 h-12 hover:underline">
            <Icon name="simple-icons:github" />
            <p>GitHub</p>
        </NuxtLink>
    </nav>
</template>

<script setup lang="ts">

const isMenuOpen = ref(false)

const navs = [
    {
        name: "Downloads",
        href: "downloads"
    },
    {
        name: "Features",
        href: "features"
    },
    {
        name: "Links",
        href: "links"
    }
]

const scrollTo = (id: string) => {
    const target = document.getElementById(id);

    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}
</script>

<style scoped>
.fade-enter-active, .fade-leave-active {
    transition: opacity 0.3s ease;
}

.fade-enter-from, .fade-leave-to {
    opacity: 0;
}
</style>