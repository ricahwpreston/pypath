// Shows a YouTube video using youtube-nocookie.com (no tracking cookies until you press play).

export function youtubeId(url = '') {
  const match = /(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/.exec(url)
  return match ? match[1] : null
}

export default function VideoEmbed({ url, start = 0, note, title }) {
  const id = youtubeId(url)
  if (!id) return null
  const startParam = start ? `?start=${start}` : ''
  return (
    <figure className="video">
      <div className="video-frame">
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}${startParam}`}
          title={`Video: ${title}`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      </div>
      <figcaption>
        {note && <span>{note} </span>}
        <a href={`${url}${start ? `&t=${start}s` : ''}`} target="_blank" rel="noreferrer">
          Open the video on YouTube
        </a>
      </figcaption>
    </figure>
  )
}
