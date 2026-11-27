import { useEffect, useRef } from "react";
import { photos } from "../data/itinerary";
import Photo from "./Photo";
import TimelineItem from "./TimelineItem";
import "../styles/days.css";

export default function DayCard({ day }) {
  const lineRef = useRef(null);
  const photo = photos.days[day.id];

  useEffect(() => {
    const node = lineRef.current;
    if (!node) return undefined;

    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const apply = () => {
      if (media.matches) {
        node.style.setProperty("--draw", "1");
        return;
      }

      const rect = node.getBoundingClientRect();
      const passed = window.innerHeight * 0.72 - rect.top;
      const progress = passed / (rect.height + window.innerHeight * 0.15);
      node.style.setProperty("--draw", String(Math.min(1, Math.max(0, progress))));
    };

    const onScroll = () => {
      if (frame) return;
      frame = window.requestAnimationFrame(() => {
        frame = 0;
        apply();
      });
    };

    apply();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    media.addEventListener("change", apply);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      media.removeEventListener("change", apply);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <article className="day-card" id={day.id} tabIndex={-1} aria-labelledby={`${day.id}-titulo`}>
      <div className="day-top" data-reveal>
        <figure className="day-photo">
          <Photo photo={photo} sizes="(min-width: 760px) 760px, calc(100vw - 2.5rem)" width={1800} height={1200} />
        </figure>
        <header className="day-header">
          <p className="kicker">{day.kicker}</p>
          <h2 id={`${day.id}-titulo`}>{day.title}</h2>
          <p className="day-intro">{day.intro}</p>
        </header>
      </div>
      <ol className="timeline" ref={lineRef}>
        {day.items.map((item, index) => (
          <TimelineItem key={`${item.time}-${item.title}`} item={item} delay={Math.min(index, 5) * 60} />
        ))}
      </ol>
    </article>
  );
}
