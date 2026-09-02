<script setup lang="ts">
import { siteUrl, ogImage } from '~/data/profile'

const { isDark, init: initTheme, watchScroll } = useTheme()
const { t, init: initLang } = useI18n()

useHead(() => ({
    title: t.value.title,
    htmlAttrs: { lang: t.value.htmlLang, class: isDark.value ? 'dark' : '' },
    script: [
        {
            key: 'theme-init',
            innerHTML: `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.remove('dark')}catch(e){}`,
            tagPosition: 'head',
        },
    ],
    link: [
        { rel: 'canonical', href: siteUrl },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
    ],
    meta: [
        { name: 'description', content: t.value.description },
        { name: 'author', content: 'Rogerio Leal' },
        { name: 'theme-color', content: isDark.value ? '#0A0A0A' : '#FAFAF9' },
        { name: 'robots', content: 'index, follow' },

        { property: 'og:type', content: 'website' },
        { property: 'og:site_name', content: 'rleal.me' },
        { property: 'og:url', content: siteUrl },
        { property: 'og:title', content: t.value.title },
        { property: 'og:description', content: t.value.description },
        { property: 'og:locale', content: t.value.ogLocale },
        { property: 'og:image', content: ogImage },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { property: 'og:image:alt', content: t.value.title },

        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: t.value.title },
        { name: 'twitter:description', content: t.value.description },
        { name: 'twitter:image', content: ogImage },
    ],
}))

onMounted(() => {
    initTheme()
    initLang()
    const stopScroll = watchScroll()
    onBeforeUnmount(stopScroll)
})
</script>

<template>
    <div class="relative min-h-screen">
        <SectionsSiteHeader />

        <main class="relative z-10 max-w-5xl mx-auto px-6">
            <SectionsHeroSection />
            <SectionsStackSection />
            <!-- <SectionsProjectsSection /> -->
            <SectionsContactSection />
        </main>

        <SectionsSiteFooter />
    </div>
</template>
