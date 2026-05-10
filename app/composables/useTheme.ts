export const useTheme = () => {
    const isDark = useState('theme:isDark', () => true)
    const scrolled = useState('theme:scrolled', () => false)

    const toggle = () => {
        isDark.value = !isDark.value
        if (import.meta.client) {
            localStorage.setItem('theme', isDark.value ? 'dark' : 'light')
        }
    }

    const init = () => {
        if (!import.meta.client) return
        const saved = localStorage.getItem('theme')
        isDark.value = saved ? saved === 'dark' : true
    }

    const watchScroll = () => {
        if (!import.meta.client) return () => {}
        const onScroll = () => { scrolled.value = window.scrollY > 4 }
        onScroll()
        window.addEventListener('scroll', onScroll, { passive: true })
        return () => window.removeEventListener('scroll', onScroll)
    }

    return { isDark, scrolled, toggle, init, watchScroll }
}
