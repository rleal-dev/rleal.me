<script setup lang="ts">
import { profile } from '~/data/profile'

const { t } = useI18n()
</script>

<template>
    <footer class="relative z-10 border-t border-border mt-12">
        <div class="max-w-5xl mx-auto px-6 py-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 font-mono text-xs text-fade">
            <span>© {{ profile.year }} rleal.me</span>
            <span class="flex items-center gap-1.5">
                {{ t.footerBuilt }}
                <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="currentColor" class="text-accent">
                    <path d="M12 21s-7-4.5-9.5-9A5.5 5.5 0 0 1 12 6a5.5 5.5 0 0 1 9.5 6c-2.5 4.5-9.5 9-9.5 9z"/>
                </svg>
                {{ t.footerBy }} {{ profile.handle }}
            </span>
        </div>
    </footer>
</template>
