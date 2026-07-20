import { createContext, useContext, useState, useCallback, useRef, useEffect, type ReactNode } from 'react'
import { CATEGORIES, BUTTON_CATEGORY_MAP, type StackCategory } from '../data/categories'

interface ControllerCtx {
  activeZone: string | null
  selectedZone: string | null
  currentCategory: StackCategory | null
  categories: StackCategory[]
  selectedItemIndex: number
  cyclingIndex: number
  cyclingCategoryIndex: number
  onHover: (id: string) => void
  onLeave: () => void
  onClick: (id: string) => void
}

const Ctx = createContext<ControllerCtx | null>(null)

export function ControllerProvider({ children }: { children: ReactNode }) {
  const [activeZone, setActiveZone] = useState<string | null>(null)
  const [selectedZone, setSelectedZone] = useState<string | null>(null)
  const [selectedItemIndex, setSelectedItemIndex] = useState(0)
  const [cyclingIndex, setCyclingIndex] = useState(0)
  const [cyclingCategoryIndex, setCyclingCategoryIndex] = useState(0)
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

  useEffect(() => {
    const currentZone = activeZone || selectedZone
    const categoryId = currentZone ? BUTTON_CATEGORY_MAP[currentZone] : null
    if (categoryId && categoryId !== 'all') return

    const interval = setInterval(() => {
      setCyclingIndex((prev) => {
        const nextItem = prev + 1
        if (nextItem >= CATEGORIES[cyclingCategoryIndex].items.length) {
          setCyclingCategoryIndex((c) => (c + 1) % CATEGORIES.length)
          return 0
        }
        return nextItem
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [activeZone, selectedZone, cyclingCategoryIndex])

  useEffect(() => {
    const currentZone = activeZone || selectedZone
    const categoryId = currentZone ? BUTTON_CATEGORY_MAP[currentZone] : null
    if (categoryId && categoryId !== 'all') return
    setCyclingIndex(0)
  }, [cyclingCategoryIndex, activeZone, selectedZone])

  const currentZone = activeZone || selectedZone
  const categoryId = currentZone ? BUTTON_CATEGORY_MAP[currentZone] : null
  const currentCategory = categoryId === 'all'
    ? null
    : categoryId
      ? CATEGORIES.find((c) => c.id === categoryId) || null
      : null

  return (
    <Ctx.Provider value={{ activeZone, selectedZone, currentCategory, categories: CATEGORIES, selectedItemIndex, cyclingIndex, cyclingCategoryIndex, onHover, onLeave, onClick }}>
      {children}
    </Ctx.Provider>
  )
}

export function useController() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useController must be inside ControllerProvider')
  return ctx
}
