import { mapsUrl, photos } from "../data/itinerary";

function Star() {
  return (
    <>
      <svg className="star" viewBox="0 0 16 16" aria-hidden="true">
        <path
          fill="currentColor"
          d="M8 1.1 9.8 5.7l4.9.4-3.8 3.2 1.2 4.8L8 11.7 3.9 14.1l1.2-4.8L1.3 6.1l4.9-.4L8 1.1Z"
        />
      </svg>
      <span className="visually-hidden">Imprescindible: </span>
    </>
  );
}

function Note({ item }) {
  if (item.type === "meal" || !item.note) return null;

  if (!item.address || !item.note.includes(item.address)) {
    return <p className="note">{item.note}</p>;
  }

  const [before, after] = item.note.split(item.address);

  return (
    <p className="note">
      {before}
      <a
        href={mapsUrl(item.mapQuery || item.address)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {item.address}
      </a>
      {after}
    </p>
  );
}

export default function TimelineItem({ item, delay = 0 }) {
  const isMeal = item.type === "meal";
  const pending = !item.time.includes(":");
  const className = [
    "timeline-item",
    item.must ? "is-must" : "",
    isMeal ? "is-meal" : "",
  ]
    .filter(Boolean)
    .join(" ");

  const heading = isMeal ? `${item.title} — ${item.note}` : item.title;
  const titleIsLink = Boolean(item.mapQuery) && !item.address && !isMeal;
  const thumb = item.must ? photos.must[item.title] : null;

  return (
    <li className={className} data-reveal style={{ transitionDelay: `${delay}ms` }}>
      <div className="timeline-body">
        <div className="timeline-copy">
          <p className={pending ? "time time-pending" : "time"}>
            {pending ? item.time : <time dateTime={item.time}>{item.time}</time>}
          </p>
          <h3>
            {item.must && <Star />}
            {titleIsLink ? (
              <a href={mapsUrl(item.mapQuery)} target="_blank" rel="noopener noreferrer">
                {heading}
              </a>
            ) : (
              heading
            )}
          </h3>
          <Note item={item} />
        </div>
        {thumb && (
          <img
            className="must-thumb"
            src={thumb.thumb}
            alt={thumb.alt}
            width={64}
            height={64}
            loading="lazy"
            decoding="async"
          />
        )}
      </div>
    </li>
  );
}
