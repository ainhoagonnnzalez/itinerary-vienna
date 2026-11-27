import { useEffect, useState } from "react";
import { days, tips } from "./data/itinerary";
import Checklist from "./components/Checklist";
import DayCard from "./components/DayCard";
import Footer from "./components/Footer";
import Hero from "./components/Hero";
import LinkedText from "./components/LinkedText";
import TripSummary from "./components/TripSummary";

export default function App() {
  const [activeId, setActiveId] = useState(days[0].id);

  useEffect(() => {
    const nodes = days
      .map((day) => document.getElementById(day.id))
      .filter(Boolean);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);

        if (visible[0]) setActiveId(visible[0].target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 },
    );

    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const nodes = document.querySelectorAll("[data-reveal]");
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (media.matches) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return undefined;
    }

    const reveal = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-visible");
          reveal.unobserve(entry.target);
        });
      },
      { threshold: 0.16, rootMargin: "0px 0px -8% 0px" },
    );

    nodes.forEach((node) => reveal.observe(node));
    return () => reveal.disconnect();
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <Hero />
      <main id="contenido">
        <TripSummary />
        <nav className="day-nav" aria-label="Días del viaje">
          <ul>
            {days.map((day) => {
              const current = activeId === day.id;
              return (
                <li key={day.id}>
                  <a
                    href={`#${day.id}`}
                    aria-current={current ? "true" : undefined}
                    onClick={() => setActiveId(day.id)}
                  >
                    {day.chip}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="days sheet">
          {days.map((day) => (
            <DayCard key={day.id} day={day} />
          ))}
        </div>
        <Checklist />
        <section className="tips sheet" aria-labelledby="consejos-titulo" data-reveal>
          <div className="ornament" aria-hidden="true">
            <span />
          </div>
          <h2 id="consejos-titulo">Consejos</h2>
          <ul>
            {tips.map((tip) => (
              <li key={tip}>
                <LinkedText text={tip} />
              </li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
