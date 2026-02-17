type SearchBarProps = {
  value: string
  onChange: (value: string) => void
}

export function SearchBar({ value, onChange }: SearchBarProps) {
  return (
    <label className="search" aria-label="Поиск товаров">
      <span className="search__icon" aria-hidden="true">
        ⌕
      </span>
      <input
        className="search__input"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Поиск по названию…"
        type="search"
        autoComplete="off"
      />
      {value.trim().length > 0 ? (
        <button className="search__clear" type="button" onClick={() => onChange('')} aria-label="Очистить поиск">
          ×
        </button>
      ) : null}
    </label>
  )
}

