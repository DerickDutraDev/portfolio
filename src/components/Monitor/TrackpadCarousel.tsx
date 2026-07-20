import { useController } from '../../context/ControllerContext'

export default function TrackpadCarousel() {
  const { currentCategory, categories, selectedItemIndex, cyclingIndex, cyclingCategoryIndex } = useController()

  const itemIndex = currentCategory ? selectedItemIndex : cyclingIndex
  const activeCategory = currentCategory || categories[cyclingCategoryIndex]
  const currentItem = activeCategory?.items[itemIndex]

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
