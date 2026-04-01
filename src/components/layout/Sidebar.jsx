function Sidebar({ items }) {
  return (
    <aside className="w-full border-r border-indigo-100 bg-white px-4 py-6 md:w-64 md:px-5">
      <h2 className="mb-6 text-xs font-semibold uppercase tracking-wider text-secondary/60">
        Navigation
      </h2>

      <nav className="space-y-2">
        {items.map((item) => (
          <button
            key={item.id}
            type="button"
            className={[
              'w-full rounded-lg px-3 py-2 text-left text-sm font-medium transition',
              item.active
                ? 'bg-primary text-white shadow-sm'
                : 'text-slate-600 hover:bg-indigo-50',
            ].join(' ')}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
