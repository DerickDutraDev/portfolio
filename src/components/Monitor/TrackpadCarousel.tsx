import { useEffect, useState } from 'react'
import { useController } from '../../context/ControllerContext'

export default function TrackpadCarousel() {
  const { currentCategory, categories, selectedItemIndex } = useController()
  const [categoryIndex, setCategoryIndex] = useState(0)
  const [cyclingIndex, setCyclingIndex] = useState(0)

  const itemIndex = currentCategory ? selectedItemIndex : cyclingIndex
  const activeCategory = currentCategory || categories[categoryIndex]
  const currentItem = activeCategory?.items[itemIndex]

  useEffect(() => {
    if (currentCategory) return
    const interval = setInterval(() => {
      setCyclingIndex((prev) => {
        const nextItem = prev + 1
        if (nextItem >= categories[categoryIndex].items.length) {
          setCategoryIndex((c) => (c + 1) % categories.length)
          return 0
        }
        return nextItem
      })
    }, 2000)

    return () => clearInterval(interval)
  }, [currentCategory, categoryIndex, categories])

  useEffect(() => {
    setCyclingIndex(0)
  }, [activeCategory?.id])

  if (!currentItem) return null

  return (
    <div className="trackpad-carousel">
      <div className="trackpad-carousel-header">
        <span className="trackpad-carousel-label">{activeCategory?.label}</span>
      </div>
      <div className="trackpad-carousel-single">
        <div className="trackpad-carousel-single-item" key={`${activeCategory?.id}-${itemIndex}`}>
          <img
            src={currentItem.icon}
            alt={currentItem.name}
            className="trackpad-carousel-single-icon"
            loading="lazy"
          />
          <span className="trackpad-carousel-single-name">{currentItem.name}</span>
        </div>
      </div>
    </div>
  )
}
