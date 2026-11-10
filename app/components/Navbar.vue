<template>
    <nav ref="navbar" class="sticky top-0 w-full flex justify-between md:justify-center h-20 p-2 z-[99] items-center border-b border-transparent transition duration-300 md:px-36" :class="{ 'backdrop-blur-md border-b-[rgba(255,255,255,0.08)]': isScrolled }">
        <header class="flex items-center space-x-2 flex-1">
            <NuxtImg src="/icon.svg" class="size-5 max-md:ml-4" />
            <p class="text-xl font-semibold">Draconv</p>
        </header>

        <section class="max-md:hidden flex space-x-2 flex-1 justify-center">
            <button v-for="nav in navs" @click="() => scrollTo(nav.href)" class="ui-nav-link px-4 py-2 text-md font-medium">
                {{ nav.name }}
            </button>
        </section>

        <section class="md:hidden">
            <button @click="isMenuOpen = !isMenuOpen" class="ui-nav-link flex items-center space-x-2 py-2 px-4 h-12">
                <Icon name="solar:hamburger-menu-outline" class="text-2xl" />
            </button>

            <!-- mobile menu with transition -->
            <Transition name="fade">
                <div v-if="isMenuOpen" class="ui-panel ui-menu absolute top-16 right-4 w-1/2 mt-2 p-2 flex flex-col space-y-1">
                    <button v-for="nav in navs" @click="scrollTo(nav.href)" class="ui-nav-link w-full p-3 text-left text-sm">
                        {{ nav.name }}
                    </button>

                    <NuxtLink to="https://github.com/Drackin/Draconv" target="_blank" class="ui-nav-link flex space-x-2 items-center p-3 text-sm">
                        <Icon name="simple-icons:github" />
                        <p>GitHub</p>
                    </NuxtLink>
                </div>
            </Transition>
        </section>

        <div class="flex-1 flex justify-end max-md:hidden">
            <NuxtLink to="https://github.com/Drackin/Draconv" target="_blank" class="ui-control max-md:hidden flex space-x-2 items-center py-2 px-4 text-sm font-medium">
                <Icon name="simple-icons:github" />
                <p>GitHub</p>
            </NuxtLink>
        </div>
    </nav>
</template>

<script setup lang="ts">

const isMenuOpen = ref(false)
const navbar = ref<HTMLElement | null>(null)
const isScrolled = ref(false)

onMounted(() => {
    handleScroll();
    navbar.value?.parentElement?.addEventListener("scroll", handleScroll, { passive: true });
});

onBeforeUnmount(() => {
    navbar.value?.parentElement?.removeEventListener("scroll", handleScroll);
});

// add blur to nav bar when scrolling down
const handleScroll = () => {
    isScrolled.value = (navbar.value?.parentElement?.scrollTop ?? 0) > 20;
}

const navs = [
    {
        name: "Features",
        href: "features"
    },
    {
        name: "Downloads",
        href: "downloads"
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
