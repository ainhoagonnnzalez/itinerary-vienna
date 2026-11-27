import { allPhotos } from "../data/itinerary";
import "../styles/footer.css";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="ornament center" aria-hidden="true">
        <span />
      </div>
      <p>Viena · 6–9 diciembre 2026</p>
      <ul className="credits">
        {allPhotos().map((photo) => (
          <li key={photo.url}>
            {photo.label}
            {" — "}
            <a href={photo.url} target="_blank" rel="noopener noreferrer">
              {photo.author}
            </a>
          </li>
        ))}
      </ul>
      <p className="credits-note">
        Fotos de{" "}
        <a href="https://www.pexels.com/" target="_blank" rel="noopener noreferrer">
          Pexels
        </a>
        , licencia libre.
      </p>
    </footer>
  );
}
