import { useState } from 'react'
import SongPlayer from './SongPlayer'

const COLORS = ['pink', 'teal', 'mustard']

function Reel() {
  return (
    <svg viewBox="0 0 40 40" className="reel" aria-hidden="true">
      <circle cx="20" cy="20" r="17" fill="none" stroke="currentColor" strokeWidth="3" />
      <circle cx="20" cy="20" r="4" fill="currentColor" />
      {[0, 120, 240].map((a) => (
        <line
          key={a}
          x1="20" y1="20" x2="20" y2="9"
          stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"
          transform={`rotate(${a} 20 20)`}
        />
      ))}
    </svg>
  )
}

export default function EntryCard({ entry, index, onDelete }) {
  const [confirming, setConfirming] = useState(false)
  const color = COLORS[index % COLORS.length]
  const date = new Date(entry.createdAt).toLocaleDateString(undefined, {
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric',
  })

  return (
    <article className={`tape ${color}`}>
      <div className="shell">
        <div className="label">
          <div className="song">{entry.song?.name || 'Untitled track'}</div>
          {entry.song?.artist && <div className="artist">by {entry.song.artist}</div>}
        </div>
        <div className="window">
          <Reel />
          <div className="tapebar" />
          <Reel />
        </div>
      </div>

      <div className="body">
        <div className="meta">
          <span className="mood">{entry.mood}</span>
          <time>{date}</time>
          {confirming ? (
            <span className="confirm">
              <button onClick={() => onDelete(entry.id)}>Yes, delete</button>
              <button onClick={() => setConfirming(false)}>Keep</button>
            </span>
          ) : (
            <button className="del" onClick={() => setConfirming(true)} aria-label="Delete entry">
              ✕
            </button>
          )}
        </div>
        {entry.title && <h3>{entry.title}</h3>}
        <p>{entry.text}</p>
        <SongPlayer url={entry.song?.url} />
      </div>
    </article>
  )
}