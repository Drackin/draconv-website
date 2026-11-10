<template>
    <main class="w-full min-h-screen flex flex-col p-5">

        <header class="w-full min-h-[66vh] flex flex-col justify-center items-center space-y-3">
            <p class="font-bold text-4xl sm:text-5xl leading-tight tracking-tight text-center bg-gradient-to-b from-white to-neutral-400 bg-clip-text text-transparent">Open-source, free and <br /> modern file converter</p>

            <p class="w-full max-w-96 text-center text-neutral-400 leading-relaxed pb-3">
                Draconv is a cross-platform, free, modern and also open-source file conversion application built with Tauri.
            </p>

            <Select
                v-model="selectedFile"
                placeholder="asd"
                :options="options"
            >
                <div class="px-5 py-3 flex justify-center items-center space-x-2 h-12 font-medium text-sm">
                    <Icon :name="os.icon" class="text-2xl" />
                    <p>Download for {{ os.name }}</p>
    
                </div>
            </Select>

            <p class="text-neutral-500 text-xs tracking-wide pt-1">Latest: {{ version }}</p>

        </header>


        <div id="features" class="w-full max-w-7xl mx-auto px-4 scroll-mt-28">

            <p class="font-semibold text-4xl tracking-tight text-center mb-16">
                Features
            </p>

            <!-- TIMELINE CONTAINER (Çizgi burada yaşıyor) -->
            <div class="relative w-full">

                <!-- ORTA ÇİZGİ (DIVIDER) -->
                <!-- Gradient ile yukarıdan aşağı silikleşen modern çizgi -->
                <div class="hidden md:block absolute left-1/2 transform -translate-x-1/2 h-full w-px bg-gradient-to-b from-white/20 to-transparent"></div>

                <!-- TIMELINE DÖNGÜSÜ -->
                <div 
                    v-for="(feature, index) in features" 
                    :key="index"
                    class="md:mb-32 flex flex-col md:flex-row max-md:flex-col-reverse max-md:space-y-3 max-md:space-y-reverse items-center justify-between w-full relative group"
                    :class="{ 'md:flex-row-reverse': index % 2 !== 0 }"
                >
                    
                    <!-- 1. METİN KUTUSU -->
                    <div class="ui-panel w-full md:w-5/12 mb-8 md:mb-0 z-10">
                        <div 
                            class="p-6 md:p-8 rounded-2xl transition-all duration-300"
                            :class="index % 2 === 0 ? 'md:text-right' : 'md:text-left'"
                        >
                            <h3 class="text-2xl md:text-3xl font-semibold tracking-tight text-neutral-100 mb-4">{{ feature.title }}</h3>
                            <p class="text-neutral-400 leading-relaxed">{{ feature.description }}</p>
                        </div>
                    </div>

                    <!-- 2. ORTA NOKTA (DOT) -->
                    <!-- Absolute ile tam ortaya hizalı -->
                    <div class="max-md:hidden absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 flex items-center justify-center z-20">
                         <div class="w-3 h-3 bg-neutral-300 border-[3px] border-neutral-900 ring-1 ring-white/20 rounded-full"></div>
                    </div>

                    <!-- 3. RESİM ALANI -->
                    <!-- Flex alignment ile resim çizgiye yakın durur -->
                    <div 
                        class="w-full md:w-5/12 flex"
                        :class="index % 2 === 0 ? 'md:justify-start' : 'md:justify-end'"
                    >
                        <!-- Resim Konteyneri (İsteğe bağlı border/glow için) -->
                        <div class="ui- relative overflow-hidden">
                             <img 
                                :src="feature.image" 
                                :alt="feature.title" 
                                class="md:h-90 md:w-auto max-w-full object-cover"
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div id="downloads" class="scroll-mt-28">
            <p class="font-semibold text-3xl tracking-tight text-center mb-6">
                Downloads
            </p>

            <div class="items-center justify-center space-y-6 md:space-y-0 flex md:space-x-4 max-md:flex-col">
                <section v-for="os in oss" :key="os.id" target="_blank" class="ui-panel min-h-96 flex flex-col justify-start items-center gap-3 p-6 w-full max-w-72">
                    <Icon :name="os.icon" class="text-4xl text-neutral-300 mt-2" />
                    <p class="font-semibold text-lg tracking-tight mb-3">{{ os.name }}</p>
                    <div v-for="download in downloadOptions ? downloadOptions[os.id] : []">
                        <a :href="download.url" target="_blank" class="ui-control flex items-center space-x-2 px-4 py-3 text-sm self-center">
                            <Icon name="solar:download-minimalistic-outline" class="text-2xl" />
                            <p>{{ download.name }}</p>
                        </a>
                    </div>
                </section>
            </div>

            <NuxtLink to="https://github.com/Drackin/Draconv" target="_blank" class="ui-control flex p-4 w-full max-w-72 justify-center items-center space-x-2 text-sm mt-6 mx-auto">
                <Icon name="simple-icons:github" />
                <p>Browse builds on GitHub</p>
            </NuxtLink>
        </div>

        <div id="links" class="my-20 scroll-mt-28">
            <p class="font-semibold text-3xl tracking-tight text-center mb-6">
                Links
            </p>

            <div>
                <p class="text-center text-neutral-400 leading-relaxed mb-6">
                    For any inquiries, feedback, or support, please reach out to us through the following channels:
                </p>

                <div class="flex justify-center items-center space-x-3 max-md:flex-col max-md:space-x-0 max-md:space-y-3">
                    <NuxtLink v-for="link in links" :to="link.url" class="ui-control px-4 py-3 text-sm flex items-center space-x-2">
                        <Icon :name="link.icon" />
                        <p>{{ link.name }}</p>
                    </NuxtLink>
                </div>
            </div>
        </div>

        <p class="text-center text-xs text-neutral-500 border-t border-white/10 pt-6 pb-2">
            &copy; 2026 Drackin, All rights reserved.
        </p>

    </main>
</template>

<script setup lang="ts">
const { isWindows, isLinux, isMacOS } = useDevice()

type OSOption = {
    name: string;
    icon: string;
    id: string;
}

type DownloadOption = {
    name: string;
    value: string | number;
    url: string;
}

type DownloadMap = Record<string, DownloadOption[]>

const oss = [
    {
        name: "Windows",
        icon: "bxl:microsoft",
        id: "windows"
    },
    {
        name: "MacOS",
        icon: "bxl:apple",
        id: "macos"
    },
    {
        name: "Linux",
        icon: "simple-icons:linux",
        id: "linux"
    },
]
const features = [
    {
        title: "Drag or drop files for easy conversion",
        description: "Draconv's intuitive drag-and-drop interface allows you to effortlessly convert your files by simply dragging them into the application.",
        image: "screenshots/1.png",
    },
    {
        title: "Modern and simple UI",
        description: "Draconv features a modern, simple and responsive user interface that is easy to use for everyone.",
        image: "screenshots/2.png",
    },
    {
        title: "Fast and efficient",
        description: "Draconv is built with performance in mind, ensuring fast and efficient file conversions without compromising on quality. Supports hardware acceleration for faster processing.",
        image: "screenshots/3.png",
    },
    {
        title: "Compact mode for better multitasking",
        description: "Draconv's compact mode provides better multitasking, making it easier to while converting your files.",
        image: "screenshots/4.png",
    },
]

const links = [
    {
        name: "My Website",
        url: "https://drackin.dev",
        icon: "lucide:code-xml",
    },
    {
        name: "GitHub Account",
        url: "https://github.com/Drackin",
        icon: "simple-icons:github",
    },
    {
        name: "Sponsor Draconv",
        url: "https://github.com/sponsors/Drackin",
        icon: "simple-icons:githubsponsors",
    },
]

const os = ref<OSOption>(oss[0] as OSOption)
const selectedFile = ref<string | null>(null)
const version = ref<string>("")

watch(selectedFile, (newValue) => {
    if (newValue) {
        console.log("Selected file:", newValue)
    }
})

// map of os id -> array of download options
const downloadOptions = ref<DownloadMap | null>(null)

// computed options used by the Select in the template
const options = computed(() => {
    const list: DownloadOption[] = (downloadOptions.value && os.value)
        ? (downloadOptions.value[os.value.id] ?? [])
        : []
    return [
        ...list,
        {
            name: 'Other OS',
            value: 'other',
            url: ''
        }
    ]
})

onMounted(async () => {
    if (isWindows) {
        os.value = oss.find(o => o.id === "windows")!
    } else if (isLinux) {
        os.value = oss.find(o => o.id === "linux")!
    } else if (isMacOS) {
        os.value = oss.find(o => o.id === "macos")!
    }

    const data: {
        version: string;
        downloads: DownloadMap;
    } = await $fetch("/api/release")

    version.value = data.version
    downloadOptions.value = data.downloads as DownloadMap
})
</script>
