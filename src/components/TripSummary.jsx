import { flights, hotel, mapsUrl, transfer } from "../data/itinerary";
import "../styles/summary.css";

function TransferText() {
  const pattern = new RegExp(
    `(${transfer.places.map((place) => place.label).join("|")})`,
    "g",
  );
  const parts = transfer.text.split(pattern);

  return parts.map((part, index) => {
    const place = transfer.places.find((item) => item.label === part);
    if (!place) return <span key={index}>{part}</span>;

    return (
      <a
        key={index}
        href={mapsUrl(place.query)}
        target="_blank"
        rel="noopener noreferrer"
      >
        {part}
      </a>
    );
  });
}

export default function TripSummary() {
  return (
    <section className="summary sheet" aria-labelledby="resumen-titulo" data-reveal>
      <div className="ornament" aria-hidden="true">
        <span />
      </div>
      <h2 id="resumen-titulo">Resumen del viaje</h2>

      <div className="summary-grid">
        <article className="summary-card flights">
          <h3>Vuelos</h3>
          <ul className="flight-list">
            {flights.map((flight) => (
              <li key={flight.id} className="flight">
                <p className="kicker">{flight.label}</p>
                <p className="flight-when">{flight.when}</p>
                <p className="flight-route">
                  <span>
                    {flight.fromCode} <time dateTime={flight.fromTime}>{flight.fromTime}</time>
                  </span>
                  <span className="arrow" aria-hidden="true">
                    →
                  </span>
                  <span className="visually-hidden"> a </span>
                  <span>
                    {flight.toCode} <time dateTime={flight.toTime}>{flight.toTime}</time>
                  </span>
                </p>
                <p className="flight-meta">
                  {flight.number} · asiento {flight.seat}
                </p>
              </li>
            ))}
          </ul>
        </article>

        <article className="summary-card">
          <h3>Hotel</h3>
          <p className="hotel-name">{hotel.name}</p>
          <p className="hotel-address">
            <a href={mapsUrl(hotel.mapQuery)} target="_blank" rel="noopener noreferrer">
              {hotel.address}
            </a>
          </p>
          <p className="quiet">{hotel.note}</p>
        </article>

        <article className="summary-card">
          <h3>Del aeropuerto al hotel</h3>
          <p className="kicker">{transfer.duration}</p>
          <p className="quiet">
            <TransferText />
          </p>
        </article>
      </div>
    </section>
  );
}
