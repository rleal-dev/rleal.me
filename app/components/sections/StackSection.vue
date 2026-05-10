<script setup lang="ts">
import { profile } from '~/data/profile'
import type { Translation } from '~/data/i18n'

const { t } = useI18n()

type GroupKey = keyof Translation['groups']
</script>

<template>
    <section class="py-16 border-t border-border">
        <div class="grid grid-cols-12 gap-6">
            <div class="col-span-12 sm:col-span-3">
                <div class="font-mono text-sm text-mute">
                    <span class="text-accent">#</span> {{ t.sectionStack }}
                </div>
            </div>
            <div class="col-span-12 sm:col-span-9 space-y-6">
                <div
                    v-for="(items, group) in profile.stack"
                    :key="group"
                    class="grid grid-cols-12 gap-4 items-baseline"
                >
                    <div class="col-span-12 sm:col-span-3 font-mono text-sm text-fade lowercase">
                        {{ t.groups[group as GroupKey] }}
                    </div>
                    <ul class="col-span-12 sm:col-span-9 flex flex-wrap gap-2">
                        <li
                            v-for="item in items"
                            :key="item.name"
                            class="font-mono text-sm pl-2 pr-2.5 py-1.5 border border-border rounded-md text-ink hover:border-accent hover:text-accent transition-colors cursor-default flex items-center gap-1.5"
                        >
                            <span
                                class="icon-mask size-4 shrink-0"
                                :style="{ '--icon': `url(https://cdn.simpleicons.org/${item.slug})` }"
                                aria-hidden="true"
                            ></span>
                            {{ item.name }}
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    </section>
</template>
