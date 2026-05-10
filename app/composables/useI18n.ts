import { i18n, langs } from '~/data/i18n'
import type { Lang } from '~/data/types'

export const useI18n = () => {
    const lang = useState<Lang>('i18n:lang', () => 'en')

    const t = computed(() => i18n[lang.value])

    const setLang = (l: Lang) => {
        lang.value = l
        if (import.meta.client) localStorage.setItem('lang', l)
    }

    const init = () => {
        if (!import.meta.client) return
        const saved = localStorage.getItem('lang') as Lang | null
        if (saved && saved in i18n) {
            lang.value = saved
            return
        }
        const nav = navigator.language.toLowerCase()
        if (nav.startsWith('pt')) lang.value = 'pt'
        else if (nav.startsWith('es')) lang.value = 'es'
        else lang.value = 'en'
    }

    return { lang, t, setLang, init, langs }
}
