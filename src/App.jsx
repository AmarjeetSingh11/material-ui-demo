import { useEffect, useState } from 'react'
import Header from './components/layout/Header'
import Sidebar from './components/layout/Sidebar'
import KnowledgeCard from './components/knowledge/KnowledgeCard'
import CreateNewModal from './components/modals/CreateNewModal'
import { sidebarItems } from './data/knowledgeBase'
import { getKnowledgeCards } from './services/knowledgeService'

function App() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [knowledgeCards, setKnowledgeCards] = useState([])

  useEffect(() => {
    const loadCards = async () => {
      try {
        const cards = await getKnowledgeCards()
        setKnowledgeCards(cards)
      } catch (error) {
        console.error(error)
      }
    }

    loadCards()
  }, [])

  return (
    <div className="min-h-screen bg-surface p-3 md:p-7">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-2xl bg-white shadow-card">
        <Header onCreateNew={() => setIsModalOpen(true)} />

        <div className="flex flex-col md:flex-row">
          <Sidebar items={sidebarItems} />

          <main className="flex-1 bg-slate-50 p-4 md:p-8">
            <section className="mb-6 rounded-xl border border-indigo-100 bg-gradient-to-r from-primary to-secondary p-6 text-white">
              <p className="text-sm text-indigo-100">Workspace Overview</p>
              <h2 className="mt-2 text-2xl font-semibold">Find the right knowledge in seconds</h2>
              <p className="mt-2 max-w-2xl text-sm text-indigo-100">
                Store, organize, and share critical documentation with your team from one place.
              </p>
            </section>

            <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
              {knowledgeCards.map((card) => (
                <KnowledgeCard key={card.id} card={card} />
              ))}
            </section>
          </main>
        </div>
      </div>

      <CreateNewModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  )
}

export default App
