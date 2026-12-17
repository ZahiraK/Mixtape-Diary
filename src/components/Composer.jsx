import { useState } from 'react'

const MOODS = ['🌸', '☀️', '🌧️', '🌙', '💖', '🍃']

export default function Composer({ onSave }) {
  const [title, setTitle] = useState('')
  const [text, setText] = useState('')
  const [mood, setMood] = useState(MOODS[0])
  const [songName, setSongName] = useState('')
  const [artist, setArtist] = useState('')
  const [url, setUrl] = useState('')

  const handleSave = () => {
    if (!text.trim()) return
    onSave({
      title: title.trim(),
      text: text.trim(),
      mood,
      song: { name: songName.trim(), artist: artist.trim(), url: url.trim() },
    })
    setTitle(''); setText(''); setSongName(''); setArtist(''); setUrl('')
  }

  return (
    <section className="composer">
      <h2>Record a new tape</h2>

      <div className="moods" role="group" aria-label="Mood">
        {MOODS.map((m) => (
          <button
            key={m}
            type="button"
            className={m === mood ? 'mood-btn active' : 'mood-btn'}
            onClick={() => setMood(m)}
          >
            {m}
          </button>
        ))}
      </div>

      <input placeholder="Title (optional)" value={title} onChange={(e) => setTitle(e.target.value)} />
      <textarea
        placeholder="Dear diary, today..."
        rows={6}
        value={text}
        onChange={(e) => setText(e.target.value)}
      />

      <div className="song-fields">
        <input placeholder="Song name" value={songName} onChange={(e) => setSongName(e.target.value)} />
        <input placeholder="Artist" value={artist} onChange={(e) => setArtist(e.target.value)} />
      </div>
      <input
        placeholder="Spotify or YouTube link (optional)"
        value={url}
        onChange={(e) => setUrl(e.target.value)}
      />

      <button className="save" type="button" onClick={handleSave} disabled={!text.trim()}>
        Save to tape
      </button>
    </section>
  )
}