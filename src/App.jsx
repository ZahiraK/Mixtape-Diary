import './styles.css'
import Composer from './components/Composer'
import EntryCard from './components/EntryCard'
import { useEntries } from './hooks/useEntries'

export default function App() {
  const { entries, loaded, addEntry, deleteEntry } = useEntries()

  return (
    <main className="page">
      <header>
        <h1>Mixtape Diary</h1>
        <p>Write your day. Pick the song that went with it.</p>
      </header>

      <Composer onSave={addEntry} />

      <section className="shelf">
        <h2>Your tapes{loaded && ` (${entries.length})`}</h2>
        {loaded && entries.length === 0 && (
          <p className="empty">No tapes yet. Write your first entry above.</p>
        )}
        {entries.map((entry, i) => (
          <EntryCard key={entry.id} entry={entry} index={i} onDelete={deleteEntry} />
        ))}
      </section>
    </main>
  )
}