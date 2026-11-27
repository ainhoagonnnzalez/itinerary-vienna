import { useEffect, useState } from "react";
import { photos, trip } from "../data/itinerary";
import Photo from "./Photo";
import "../styles/hero.css";

const FLAKES = [
  { id: 1, left: "6%", rest: "18%", delay: "0s", duration: "22s", size: "2px" },
  { id: 2, left: "14%", rest: "62%", delay: "4s", duration: "26s", size: "3px" },
  { id: 3, left: "23%", rest: "34%", delay: "9s", duration: "19s", size: "2px" },
  { id: 4, left: "31%", rest: "78%", delay: "2s", duration: "28s", size: "4px" },
  { id: 5, left: "40%", rest: "12%", delay: "12s", duration: "24s", size: "2px" },
  { id: 6, left: "48%", rest: "48%", delay: "6s", duration: "21s", size: "3px" },
  { id: 7, left: "57%", rest: "70%", delay: "1s", duration: "27s", size: "2px" },
  { id: 8, left: "66%", rest: "26%", delay: "8s", duration: "23s", size: "3px" },
  { id: 9, left: "74%", rest: "84%", delay: "14s", duration: "25s", size: "2px" },
  { id: 10, left: "83%", rest: "40%", delay: "3s", duration: "20s", size: "4px" },
  { id: 11, left: "91%", rest: "16%", delay: "11s", duration: "29s", size: "2px" },
  { id: 12, left: "18%", rest: "88%", delay: "16s", duration: "24s", size: "2px" },
  { id: 13, left: "52%", rest: "8%", delay: "18s", duration: "26s", size: "3px" },
  { id: 14, left: "78%", rest: "56%", delay: "7s", duration: "22s", size: "2px" },
];

function plural(value, singular, pluralLabel) {
  return `${value} ${value === 1 ? singular : pluralLabel}`;
}

function useCountdown(targetIso) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = window.setInterval(() => setNow(Date.now()), 30000);
    return () => window.clearInterval(id);
  }, []);

  const diff = new Date(targetIso).getTime() - now;
  if (diff <= 0) return { past: true, days: 0, hours: 0, minutes: 0 };

  const minutesTotal = Math.floor(diff / 60000);
  return {
    past: false,
    days: Math.floor(minutesTotal / (60 * 24)),
    hours: Math.floor((minutesTotal % (60 * 24)) / 60),
    minutes: minutesTotal % 60,
  };
}

function Countdown({ countdown }) {
  if (countdown.past) {
    return (
      <div className="countdown">
        <p className="countdown-message">El vuelo de ida ya ha salido.</p>
      </div>
    );
  }

  const lead =
    countdown.days > 0
      ? { value: countdown.days, unit: countdown.days === 1 ? "día" : "días" }
      : countdown.hours > 0
        ? { value: countdown.hours, unit: countdown.hours === 1 ? "hora" : "horas" }
        : {
            value: countdown.minutes,
            unit: countdown.minutes === 1 ? "minuto" : "minutos",
          };

  const detail =
    countdown.days > 0
      ? `${plural(countdown.hours, "hora", "horas")} y ${plural(countdown.minutes, "minuto", "minutos")}`
      : countdown.hours > 0
        ? plural(countdown.minutes, "minuto", "minutos")
        : "para salir hacia el aeropuerto";

  return (
    <div className="countdown">
      <p className="countdown-kicker">Cuenta atrás</p>
      <p className="countdown-value">{lead.value}</p>
      <p className="countdown-unit">{lead.unit}</p>
      <p className="countdown-detail">{detail}</p>
      <p className="countdown-until">hasta el vuelo de las 10:50, hora de Barcelona</p>
    </div>
  );
}

export default function Hero() {
  const countdown = useCountdown(trip.departure);
  const [city, dates] = trip.title.split(" · ");

  return (
    <header className="hero">
      <Photo
        photo={photos.hero}
        priority
        sizes="100vw"
        width={1800}
        height={1200}
      />
      <div className="hero-overlay" aria-hidden="true" />
      <div className="snow" aria-hidden="true">
        {FLAKES.map((flake) => (
          <span
            key={flake.id}
            className="flake"
            style={{
              left: flake.left,
              top: flake.rest,
              animationDelay: flake.delay,
              animationDuration: flake.duration,
              width: flake.size,
              height: flake.size,
            }}
          />
        ))}
      </div>

      <div className="hero-inner">
        <div className="ornament center" aria-hidden="true">
          <span />
        </div>
        <p className="kicker on-dark">Itinerario</p>
        <h1>
          <span className="visually-hidden">{trip.title}</span>
          <span aria-hidden="true" className="hero-city">
            {city}
          </span>
          <span aria-hidden="true" className="hero-dates">
            {dates}
          </span>
        </h1>
        <p className="hero-subtitle">{trip.subtitle}</p>
        <Countdown countdown={countdown} />
        <div className="ornament center hero-ornament-end" aria-hidden="true">
          <span />
        </div>
      </div>
    </header>
  );
}
