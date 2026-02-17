type CategoryFilterProps = {
  categories: string[]
  value: string
  onChange: (value: string) => void
}

export function CategoryFilter({ categories, value, onChange }: CategoryFilterProps) {
  return (
    <div className="chips" role="tablist" aria-label="Фильтр по категориям">
      {categories.map((c) => {
        const isActive = c === value
        return (
          <button
            key={c}
            type="button"
            className={isActive ? 'chip chip--active' : 'chip'}
            onClick={() => onChange(c)}
            role="tab"
            aria-selected={isActive}
          >
            {c}
          </button>
        )
      })}
    </div>
  )
}

