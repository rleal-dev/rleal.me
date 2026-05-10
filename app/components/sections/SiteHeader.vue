<script setup lang="ts">
import { profile } from '~/data/profile'
import type { Lang } from '~/data/types'

const { isDark, scrolled, toggle } = useTheme()
const { lang, t, setLang, langs } = useI18n()
</script>

<template>
    <header
        :class="[
            'sticky top-0 z-30 transition-colors duration-200',
            scrolled ? 'bg-bg border-b border-border' : 'bg-transparent border-b border-transparent'
        ]"
    >
        <div class="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between font-mono text-sm">
            <div class="flex items-center gap-2 text-mute">
                <span class="size-1.5 rounded-full bg-accent shadow-[0_0_8px_var(--accent)]"></span>
                <span class="text-ink">{{ profile.handle }}</span>
                <span class="text-fade">~</span>
                <span class="hidden sm:inline text-fade">{{ t.portfolio }}</span>
            </div>

            <div class="flex items-center gap-2">
                <div class="flex items-center border border-border rounded-md overflow-hidden">
                    <button
                        v-for="l in langs"
                        :key="l"
                        @click="setLang(l as Lang)"
                        :class="[
                            'px-2 py-1 uppercase tracking-wider transition-colors cursor-pointer',
                            lang === l ? 'bg-accent/10 text-accent' : 'text-mute hover:text-ink'
                        ]"
                    >
                        {{ l }}
                    </button>
                </div>

                <button
                    @click="toggle"
                    :aria-label="isDark ? t.themeLight : t.themeDark"
                    class="size-8 grid place-items-center rounded-md border border-border text-mute hover:text-accent hover:border-accent transition-colors cursor-pointer"
                >
                    <svg v-if="isDark" xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="12" r="4"/>
                        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/>
                    </svg>
                    <svg v-else xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/>
                    </svg>
                </button>
            </div>
        </div>
    </header>
</template>
