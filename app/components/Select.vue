<template>
    <div v-bind="$attrs" class="relative rounded-xl" ref="selectContainer">
        <button @click="toggleDropdown" ref="triggerButton" class="ui-primary relative w-full text-left flex justify-between items-center">
            <slot />
        </button>

        <Teleport to="body">
            <Transition @before-enter="onBeforeEnter" name="dropdown">
                <ul v-if="isOpen" ref="dropdownList" :style="dropdownStyle" class="ui-panel ui-menu fixed z-[100] mt-2 w-full max-h-60 p-1.5 overflow-auto">
                    <li v-for="option in props.options" @click="() => option.value === 'other' ? scrollTo('downloads') : selectOption(option)" class="ui-nav-link select-none relative p-2.5 text-sm cursor-pointer flex items-center justify-between">
                        <p v-if="option.value === 'other'" class="block truncate">
                            {{ option.name }}
                        </p>
                        <a v-else :href="option.url" class="block truncate size-full">
                            {{ option.name }}
                        </a>
                    </li>
                </ul>
            </Transition>
        </Teleport>
    </div>
</template>

<script setup lang="ts">

export interface SelectOption {
    name: string;
    value: string | number;
    url: string;
}

const props = defineProps<{
    modelValue: string | number | null;
    options: SelectOption[];
    placeholder?: string
}>()

defineOptions({
    inheritAttrs: false
})

const emit = defineEmits<{
    (e: 'update:modelValue', value: string | number | null): void;
    (e: 'selected', value: string | number | null): void;
}>()

const isOpen = ref(false)
const selectContainer = ref<HTMLElement | null>(null)
const triggerButton = ref<HTMLElement | null>(null)
const dropdownList = ref<HTMLElement | null>(null)


const dropdownStyle = ref({
    top: "0px",
    left: "0px",
    width: "auto",
    bottom: "0px",
    transformOrigin: "top",
})

const updatePosition = (element: HTMLElement) => {
    if (!triggerButton.value) return

    const rect = triggerButton.value.getBoundingClientRect()
    const windowHeight = window.innerHeight

    element.style.width = `${rect.width}px`

    const dropdownHeight = element.offsetHeight

    const spaceBelow = windowHeight - rect.bottom
    const spaceAbove = rect.top

    const safetyMargin = 10

    const shouldFlipUp = (spaceBelow < (dropdownHeight + safetyMargin)) && (spaceAbove > spaceBelow)

    if (shouldFlipUp) {
        return {
            bottom: `${windowHeight - rect.top + 5}px`,
            left: `${rect.left}px`,
            width: `${rect.width}px`,
            top: 'auto',
            transformOrigin: 'bottom',
        }
    } else {
        return {
            top: `${rect.bottom + 5}px`,
            left: `${rect.left}px`,
            width: `${rect.width}px`,
            bottom: 'auto',
            transformOrigin: 'top',
        }
    }
}

const onBeforeEnter = (el: Element) => {
    const htmlEl = el as HTMLElement
    
    const styles = updatePosition(htmlEl)

    Object.assign(htmlEl.style, styles)

    dropdownStyle.value = styles as typeof dropdownStyle.value
};

const updatePositionOnly = () => {
    if (!dropdownList.value) return;

    dropdownStyle.value = updatePosition(dropdownList.value) as typeof dropdownStyle.value
};

const toggleDropdown = async () => {
    
    if(isOpen.value) {
        isOpen.value = false
        window.removeEventListener('scroll', updatePositionOnly)
    } else {
        isOpen.value = true

        await nextTick()

        updatePositionOnly()
        
        window.addEventListener('scroll', updatePositionOnly, true)
    }
}

const selectOption = (option: SelectOption) => {
    emit('update:modelValue', option.value)
    emit('selected', option.value)
    isOpen.value = false
}

const handleClickOutside = (event: MouseEvent) => {
    if (selectContainer.value && !selectContainer.value.contains(event.target as Node)) {
        isOpen.value = false
    }
}

const scrollTo = (id: string) => {
    const target = document.getElementById(id);

    if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}

onMounted(() => {
    document.addEventListener('click', handleClickOutside)
})

onUnmounted(() => {
    document.removeEventListener('click', handleClickOutside)
    document.removeEventListener('scroll', updatePositionOnly)
})
</script>

<style>
.dropdown-enter-active, .dropdown-leave-active {
    transition: all 0.2s ease;
}

.dropdown-enter-from, .dropdown-leave-to {
    opacity: 0;
    transform: scaleY(0.95);
}

.dropdown-enter-to, .dropdown-leave-from {
    opacity: 1;
    transform: scaleY(1);
}
</style>
