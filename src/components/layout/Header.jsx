function Header({ onCreateNew }) {
  return (
    <header className="flex flex-col gap-4 border-b border-indigo-100 bg-white px-4 py-5 md:flex-row md:items-center md:justify-between md:px-8">
      <div>
        <p className="text-sm font-medium text-primary">Knowledge Base</p>
        <h1 className="mt-1 text-2xl font-semibold tracking-tight text-secondary">
          Manage Team Knowledge
        </h1>
      </div>

      <button
        type="button"
        onClick={onCreateNew}
        className="inline-flex h-11 items-center justify-center rounded-lg bg-primary px-5 text-sm font-semibold text-white transition hover:bg-indigo-600"
      >
        Create New
      </button>
    </header>
  )
}

export default Header
