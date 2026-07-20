const ICON_BASE = 'https://cdn.simpleicons.org'

export interface StackItem {
  name: string
  icon: string
  color: string
}

export interface StackCategory {
  id: string
  label: string
  items: StackItem[]
}

export const CATEGORIES: StackCategory[] = [
  {
    id: 'languages',
    label: 'Languages',
    items: [
      { name: 'Python', icon: `${ICON_BASE}/python/3776AB`, color: '#3776AB' },
      { name: 'C#', icon: `${ICON_BASE}/dotnet/512BD4`, color: '#512BD4' },
      { name: 'Java', icon: `${ICON_BASE}/openjdk/007396`, color: '#007396' },
      { name: 'TypeScript', icon: `${ICON_BASE}/typescript/3178C6`, color: '#3178C6' },
      { name: 'HTML', icon: `${ICON_BASE}/html5/E34F26`, color: '#E34F26' },
      { name: 'Tailwind CSS', icon: `${ICON_BASE}/tailwindcss/06B6D4`, color: '#06B6D4' },
      { name: 'JavaScript', icon: `${ICON_BASE}/javascript/F7DF1E`, color: '#F7DF1E' },
      { name: 'Git', icon: `${ICON_BASE}/git/F05032`, color: '#F05032' },
      { name: 'GitHub', icon: `${ICON_BASE}/github/ffffff`, color: '#181717' },
    ],
  },
  {
    id: 'frameworks',
    label: 'Frameworks',
    items: [
      { name: 'React', icon: `${ICON_BASE}/react/61DAFB`, color: '#61DAFB' },
      { name: 'Next.js', icon: `${ICON_BASE}/nextdotjs/ffffff`, color: '#000000' },
      { name: 'Node.js', icon: `${ICON_BASE}/nodedotjs/339933`, color: '#339933' },
      { name: 'Vite', icon: `${ICON_BASE}/vite/646CFF`, color: '#646CFF' },
      { name: 'Vue.js', icon: `${ICON_BASE}/vuedotjs/4FC08D`, color: '#4FC08D' },
      { name: '.NET 8', icon: `${ICON_BASE}/dotnet/512BD4`, color: '#512BD4' },
      { name: 'Spring Boot', icon: `${ICON_BASE}/springboot/6DB33F`, color: '#6DB33F' },
    ],
  },
  {
    id: 'design',
    label: 'Design & UX',
    items: [
      { name: 'Figma', icon: `${ICON_BASE}/figma/F24E1E`, color: '#F24E1E' },
    ],
  },
  {
    id: 'databases',
    label: 'Databases',
    items: [
      { name: 'PostgreSQL', icon: `${ICON_BASE}/postgresql/4169E1`, color: '#4169E1' },
      { name: 'Supabase', icon: `${ICON_BASE}/supabase/3ECF8E`, color: '#3ECF8E' },
      { name: 'MongoDB', icon: `${ICON_BASE}/mongodb/47A248`, color: '#47A248' },
      { name: 'Redis', icon: `${ICON_BASE}/redis/DC382D`, color: '#DC382D' },
    ],
  },
  {
    id: 'devops',
    label: 'DevOps & Cloud',
    items: [
      { name: 'Vercel', icon: `${ICON_BASE}/vercel/ffffff`, color: '#000000' },
      { name: 'Docker', icon: `${ICON_BASE}/docker/2496ED`, color: '#2496ED' },
    ],
  },
]

export const BUTTON_CATEGORY_MAP: Record<string, string> = {
  'dpad-up': 'languages',
  'dpad-down': 'frameworks',
  'dpad-left': 'databases',
  'dpad-right': 'devops',
  'btn-l1': 'design',
  'btn-trackpad': 'all',
}
