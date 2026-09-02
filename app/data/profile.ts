import type { Tech, Project, Link } from './types'

export const profile = {
    name: 'Rogerio Leal',
    handle: 'rleal',
    year: new Date().getFullYear(),

    stack: {
        backend: [
            { name: 'PHP', slug: 'php' },
            { name: 'Laravel', slug: 'laravel' },
            { name: 'CodeIgniter', slug: 'codeigniter' },
            { name: 'Symfony', slug: 'symfony' },
            { name: 'Node.js', slug: 'nodedotjs' },
            { name: 'NestJS', slug: 'nestjs' },
            { name: 'Python', slug: 'python' },
            { name: 'Go', slug: 'go' },
        ],
        frontend: [
            { name: 'TypeScript', slug: 'typescript' },
            { name: 'React', slug: 'react' },
            { name: 'Next.js', slug: 'nextdotjs' },
            { name: 'Vue', slug: 'vuedotjs' },
            { name: 'Nuxt', slug: 'nuxt' },
            { name: 'Tailwind', slug: 'tailwindcss' },
            { name: 'Bootstrap', slug: 'bootstrap' },
        ],
        mobile: [
            { name: 'React Native', slug: 'react' },
        ],
        databases: [
            { name: 'PostgreSQL', slug: 'postgresql' },
            { name: 'MySQL', slug: 'mysql' },
            { name: 'Redis', slug: 'redis' },
        ],
        devops: [
            { name: 'Linux', slug: 'linux' },
            { name: 'Git', slug: 'git' },
            { name: 'Docker', slug: 'docker' },
            { name: 'Nginx', slug: 'nginx' },
        ],
    } satisfies Record<string, Tech[]>,

    projects: [
        {
            name: 'Project One',
            year: '2025',
            url: 'https://github.com/rleal-dev',
            stack: ['Vue', 'Nuxt', 'TypeScript'],
            desc: {
                en: 'Short description of what the project does and why it exists.',
                pt: 'Descrição curta do que o projeto faz e porque existe.',
                es: 'Descripción corta de qué hace el proyecto y por qué existe.',
            },
        },
        {
            name: 'Project Two',
            year: '2024',
            url: 'https://github.com/rleal-dev',
            stack: ['Laravel', 'PostgreSQL'],
            desc: {
                en: 'Short description of what the project does and why it exists.',
                pt: 'Descrição curta do que o projeto faz e porque existe.',
                es: 'Descripción corta de qué hace el proyecto y por qué existe.',
            },
        },
    ] satisfies Project[],

    links: [
        { label: 'github', handle: 'rleal-dev', url: 'https://github.com/rleal-dev' },
        { label: 'linkedin', handle: 'rogerio-leal', url: 'https://www.linkedin.com/in/rogerio-leal/' },
        { label: 'blog', handle: 'blog.rleal.me', url: 'https://blog.rleal.me/' },
    ] satisfies Link[],
}

export const siteUrl = 'https://rleal.me'
export const ogImage = `${siteUrl}/og.png`
