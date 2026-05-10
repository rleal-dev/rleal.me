export type Lang = 'en' | 'pt' | 'es'

export type Tech = { name: string; slug: string }

export type Project = {
    name: string
    year: string
    url: string
    stack: string[]
    desc: Record<Lang, string>
}

export type Link = { label: string; handle: string; url: string }
