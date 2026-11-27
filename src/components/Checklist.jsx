import { useEffect, useState } from "react";
import { checklist } from "../data/itinerary";
import LinkedText from "./LinkedText";
import "../styles/checklist.css";

const STORAGE_KEY = "viena-itinerario-checklist";

function readSaved() {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return new Set(Array.isArray(parsed) ? parsed : []);
  } catch {
    return new Set();
  }
}

export default function Checklist() {
  const [done, setDone] = useState(readSaved);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify([...done]));
  }, [done]);

  function toggle(id) {
    setDone((current) => {
      const next = new Set(current);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <section className="checklist-section sheet" aria-labelledby="reservas-titulo">
      <div data-reveal>
      <div className="ornament" aria-hidden="true">
        <span />
      </div>
      <div className="checklist-heading">
        <h2 id="reservas-titulo">Por reservar</h2>
        <p className="progress">
          <span className="visually-hidden">Marcadas: </span>
          {done.size} de {checklist.length}
        </p>
      </div>
      <ul className="checklist">
        {checklist.map((item) => {
          const checked = done.has(item.id);
          return (
            <li key={item.id}>
              <label>
                <input
                  type="checkbox"
                  checked={checked}
                  onChange={() => toggle(item.id)}
                />
                <span className={checked ? "is-done" : undefined}>
                  <LinkedText text={item.text} />
                </span>
              </label>
            </li>
          );
        })}
      </ul>
      </div>
    </section>
  );
}
