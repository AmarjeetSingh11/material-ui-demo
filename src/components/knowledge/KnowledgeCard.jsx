function KnowledgeCard({ card }) {
  return (
    <article className="rounded-xl border border-slate-100 bg-white p-5 shadow-card">
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-primary">
          {card.category}
        </span>
        <span className="text-xs text-slate-500">{card.updatedAt}</span>
      </div>

      <h3 className="text-lg font-semibold text-secondary">{card.title}</h3>
      <p className="mt-2 text-sm leading-6 text-slate-600">{card.description}</p>

      <button
        type="button"
        className="mt-4 p-0 text-sm font-semibold text-primary hover:text-indigo-600"
      >
        View article
      </button>
    </article>
  )
}

export default KnowledgeCard
