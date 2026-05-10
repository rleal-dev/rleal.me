<script setup lang="ts">
import { profile } from '~/data/profile'

const { t, lang } = useI18n()
</script>

<template>
    <section class="py-16 border-t border-border">
        <div class="grid grid-cols-12 gap-6">
            <div class="col-span-12 sm:col-span-3">
                <div class="font-mono text-sm text-mute">
                    <span class="text-accent">#</span> {{ t.sectionProjects }}
                </div>
            </div>
            <div class="col-span-12 sm:col-span-9 grid grid-cols-1 md:grid-cols-2 gap-4">
                <a
                    v-for="p in profile.projects"
                    :key="p.name"
                    :href="p.url"
                    target="_blank"
                    rel="noopener noreferrer"
                    class="group border border-border rounded-md p-5 hover:border-accent transition-colors flex flex-col gap-3"
                >
                    <div class="flex items-center justify-between gap-3">
                        <span class="font-medium text-base sm:text-lg group-hover:text-accent transition-colors">
                            {{ p.name }}
                        </span>
                        <span class="font-mono text-xs text-fade">{{ p.year }}</span>
                    </div>
                    <p class="text-sm text-mute leading-relaxed flex-1">
                        {{ p.desc[lang] }}
                    </p>
                    <div class="flex items-center justify-between gap-3 pt-2">
                        <ul class="flex flex-wrap gap-1.5">
                            <li
                                v-for="s in p.stack"
                                :key="s"
                                class="font-mono text-[10px] uppercase tracking-wider px-1.5 py-0.5 border border-border rounded text-fade"
                            >
                                {{ s }}
                            </li>
                        </ul>
                        <span class="font-mono text-fade group-hover:text-accent group-hover:translate-x-1 transition-all shrink-0">
                            ↗
                        </span>
                    </div>
                </a>
            </div>
        </div>
    </section>
</template>
