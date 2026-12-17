import { useEffect, useState } from 'react'
import { loadEntries, saveEntries } from '../lib/storage'

export function useEntries() {
  const [entries, setEntries] = useState([])
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    loadEntries().then((data) => {
      setEntries(data)
      setLoaded(true)
    })
  }, [])

  useEffect(() => {
    if (loaded) saveEntries(entries)
  }, [entries, loaded])

  const addEntry = (entry) =>
    setEntries((prev) => [
      { id: crypto.randomUUID(), createdAt: new Date().toISOString(), ...entry },
      ...prev,
    ])

  const deleteEntry = (id) =>
    setEntries((prev) => prev.filter((e) => e.id !== id))

  return { entries, loaded, addEntry, deleteEntry }
}