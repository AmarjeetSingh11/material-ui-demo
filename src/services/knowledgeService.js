export async function getKnowledgeCards() {
  const response = await fetch('/data/knowledge.json')

  if (!response.ok) {
    throw new Error('Failed to fetch knowledge cards')
  }

  return response.json()
}
