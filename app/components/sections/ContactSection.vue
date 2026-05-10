<script setup lang="ts">
import { profile } from '~/data/profile'

const { t } = useI18n()
</script>

<template>
    <section class="py-16 border-t border-border">
        <div class="grid grid-cols-12 gap-6">
            <div class="col-span-12 sm:col-span-3">
                <div class="font-mono text-sm text-mute">
                    <span class="text-accent">#</span> {{ t.sectionContact }}
                </div>
            </div>
            <ul class="col-span-12 sm:col-span-9 divide-y divide-border border-y border-border">
                <li v-for="link in profile.links" :key="link.url">
                    <a
                        :href="link.url"
                        target="_blank"
                        rel="noopener noreferrer"
                        class="group flex items-center justify-between py-4 px-1 transition-colors hover:text-accent"
                    >
                        <span class="flex items-baseline gap-4">
                            <span class="font-mono text-sm text-fade w-20 group-hover:text-accent transition-colors">
                                {{ link.label }}
                            </span>
                            <span class="text-lg sm:text-xl link-underline">
                                {{ link.handle }}
                            </span>
                        </span>
                        <span class="font-mono text-fade group-hover:text-accent group-hover:translate-x-1 transition-all">
                            →
                        </span>
                    </a>
                </li>
            </ul>
        </div>
    </section>
</template>
