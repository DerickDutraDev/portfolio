import { createContext, useContext, useState, useCallback, useRef, type ReactNode } from 'react'
import { CATEGORIES, BUTTON_CATEGORY_MAP, type StackCategory } from '../data/categories'

interface ControllerCtx {
  activeZone: string | null
  selectedZone: string | null
  currentCategory: StackCategory | null
  categories: StackCategory[]
  selectedItemIndex: number
  onHover: (id: string) => void
  onLeave: () => void
  onClick: (id: string) => void
}

const Ctx = createContext<ControllerCtx | null>(null)

export function ControllerProvider({ children }: { children: ReactNode }) {
  const [activeZone, setActiveZone] = useState<string | null>(null)
  const [selectedZone, setSelectedZone] = useState<string | null>(null)
  const [selectedItemIndex, setSelectedItemIndex] = useState(0)
  const lastZone = useRef<string | null>(null)

  const onHover = useCallback((id: string) => setActiveZone(id), [])
  const onLeave = useCallback(() => setActiveZone(null), [])
  const onClick = useCallback((id: string) => {
    setSelectedZone(id)
    const categoryId = BUTTON_CATEGORY_MAP[id]
    if (categoryId && categoryId !== 'all') {
      if (id === lastZone.current) {
        setSelectedItemIndex((prev) => {
          const category = CATEGORIES.find((c) => c.id === categoryId)
          if (!category) return 0
          return (prev + 1) % category.items.length
        })
      } else {
        setSelectedItemIndex(0)
      }
    }
    lastZone.current = id
  }, [])

  const currentZone = activeZone || selectedZone
  const categoryId = currentZone ? BUTTON_CATEGORY_MAP[currentZone] : null
  const currentCategory = categoryId === 'all'
    ? null
    : categoryId
      ? CATEGORIES.find((c) => c.id === categoryId) || null
      : null

  return (
    <Ctx.Provider value={{ activeZone, selectedZone, currentCategory, categories: CATEGORIES, selectedItemIndex, onHover, onLeave, onClick }}>
      {children}
    </Ctx.Provider>
  )
}

export function useController() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useController must be inside ControllerProvider')
  return ctx
}
