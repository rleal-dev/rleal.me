<script setup lang="ts">
import { profile } from '~/data/profile'

const { t } = useI18n()
</script>

<template>
    <section class="pt-24 pb-20 sm:pt-32 sm:pb-28">
        <div class="rise font-mono text-sm text-mute mb-8 flex items-center gap-2">
            <span class="text-accent">$</span>
            <span>cat /home/{{ profile.handle }}/about.md</span>
        </div>

        <h1
            class="rise text-4xl sm:text-6xl font-medium tracking-tight leading-[1.05]"
            style="animation-delay: 80ms"
        >
            {{ profile.name }}<span class="cursor text-accent">_</span>
        </h1>

        <div
            class="rise mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-sm text-fade"
            style="animation-delay: 140ms"
        >
            <span class="flex items-center gap-2">
                <span class="size-1 rounded-full bg-accent"></span>
                {{ t.role }}
            </span>
            <span>·</span>
            <span>{{ t.location }}</span>
        </div>

        <p
            class="rise mt-8 max-w-2xl text-base sm:text-lg text-mute leading-relaxed"
            style="animation-delay: 200ms"
        >
            {{ t.bio }}
        </p>
    </section>
</template>
