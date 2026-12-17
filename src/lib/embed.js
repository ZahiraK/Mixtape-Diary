export function getEmbed(link) {
  if (!link) return null
  try {
    const url = new URL(link.startsWith('http') ? link : `https://${link}`)

    if (url.hostname.includes('spotify.com')) {
      const m = url.pathname.match(/\/(track|album|playlist|episode)\/([A-Za-z0-9]+)/)
      if (m) return { src: `https://open.spotify.com/embed/${m[1]}/${m[2]}`, height: 152 }
    }

    let id = null
    if (url.hostname === 'youtu.be') id = url.pathname.slice(1)
    else if (url.hostname.includes('youtube.com')) id = url.searchParams.get('v')
    if (id) return { src: `https://www.youtube.com/embed/${id}`, height: 210 }
  } catch {
    // not a valid link
  }
  return null
}