function CreateNewModal({ isOpen, onClose }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-30 flex items-center justify-center bg-slate-900/45 px-4">
      <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl md:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-xl font-semibold text-secondary">Create New Knowledge</h2>
            <p className="mt-1 text-sm text-slate-500">
              Fill in the details to add a new item to the knowledge base.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-2 text-slate-500 transition hover:bg-slate-100"
            aria-label="Close modal"
          >
            &#10005;
          </button>
        </div>

        <form className="mt-6 space-y-4">
          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Title</span>
            <input
              type="text"
              placeholder="Example: Product release checklist"
              className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition focus:border-primary"
            />
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Category</span>
            <select className="h-11 w-full rounded-lg border border-slate-200 px-3 text-sm outline-none transition focus:border-primary">
              <option>Guides</option>
              <option>Documentation</option>
              <option>Engineering</option>
            </select>
          </label>

          <label className="block">
            <span className="mb-2 block text-sm font-medium text-slate-700">Description</span>
            <textarea
              rows="4"
              placeholder="Describe the content and purpose"
              className="w-full rounded-lg border border-slate-200 px-3 py-2 text-sm outline-none transition focus:border-primary"
            />
          </label>
        </form>

        <div className="mt-6 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="h-10 rounded-lg border border-slate-200 px-4 text-sm font-semibold text-slate-700 hover:bg-slate-50"
          >
            Cancel
          </button>
          <button
            type="button"
            className="h-10 rounded-lg bg-primary px-4 text-sm font-semibold text-white hover:bg-indigo-600"
          >
            Save Item
          </button>
        </div>
      </div>
    </div>
  )
}

export default CreateNewModal
