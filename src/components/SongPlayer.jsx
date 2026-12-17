import { getEmbed } from '../lib/embed'

export default function SongPlayer({ url }) {
  if (!url) return null
  const embed = getEmbed(url)

  if (!embed) {
    const href = url.startsWith('http') ? url : `https://${url}`
    return (
      <a className="song-link" href={href} target="_blank" rel="noreferrer">
        Open song
      </a>
    )
  }

  return (
    <iframe
      className="player"
      src={embed.src}
      height={embed.height}
      loading="lazy"
      allow="encrypted-media; autoplay; clipboard-write; fullscreen"
      title="Song player"
    />
  )
}