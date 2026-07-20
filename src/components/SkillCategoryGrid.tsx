import { CATEGORIES } from '../data/categories'

export default function SkillCategoryGrid() {
  return (
    <div className="skill-grid">
      {CATEGORIES.map((category) => (
        <div key={category.id} className="skill-grid-row">
          <h3 className="skill-grid-category-label">{category.label}</h3>
          <div className="skill-grid-cards">
            {category.items.map((item) => (
              <div key={item.name} className="skill-card">
                <img src={item.icon} alt={item.name} width={24} height={24} />
                <span>{item.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
