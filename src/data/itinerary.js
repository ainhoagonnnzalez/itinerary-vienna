export const trip = {
  title: "Viena · 6–9 diciembre 2026",
  subtitle: "Palacios, mercados iluminados y la ciudad imperial en Navidad.",
  departure: "2026-12-06T10:50:00+01:00",
};

export const flights = [
  {
    id: "ida",
    label: "Ida",
    when: "Domingo 6 dic",
    fromCode: "BCN",
    fromTime: "10:50",
    toCode: "VIE",
    toTime: "13:15",
    number: "VY1218",
    seat: "40A",
  },
  {
    id: "vuelta",
    label: "Vuelta",
    when: "Miércoles 9 dic",
    fromCode: "VIE",
    fromTime: "13:55",
    toCode: "BCN",
    toTime: "16:20",
    number: "VY1219",
    seat: "31A",
  },
];

export const hotel = {
  name: "Grand Hotel Palace Schönbrunn",
  address: "Schlossallee 8, 1140 Viena",
  note: "A pocos minutos del parque de Schönbrunn y del metro U4.",
  mapQuery: "Grand Hotel Palace Schönbrunn, Schlossallee 8, 1140 Wien",
};

export const transfer = {
  duration: "aprox. 1 h",
  text: "CAT o S7 hasta Wien Mitte, luego U4 hasta Schönbrunn. En taxi, 30–40 min.",
  places: [
    { label: "Wien Mitte", query: "Bahnhof Wien Mitte, Wien" },
    { label: "Schönbrunn", query: "U4 Schönbrunn, Wien" },
  ],
};

const hotelQuery = hotel.mapQuery;
const airportQuery = "Flughafen Wien";

export const days = [
  {
    id: "domingo-6",
    chip: "Dom 6",
    kicker: "Día 1 · Domingo 6",
    title: "Llegada y Schönbrunn al atardecer",
    intro:
      "Una tarde tranquila al lado del hotel, sin desplazamientos después del viaje.",
    items: [
      {
        time: "13:15",
        title: "Aterrizaje en VIE",
        note: "CAT/S7 a Wien Mitte + U4 a Schönbrunn",
        mapQuery: airportQuery,
      },
      {
        time: "14:30",
        title: "Check-in en el hotel",
        mapQuery: hotelQuery,
      },
      {
        time: "15:15",
        title: "Paseo por el parque de Schönbrunn y subida a la Gloriette",
        note: "Parque gratis; puesta de sol hacia las 16:00",
        mapQuery: "Gloriette Schönbrunn, Wien",
      },
      {
        time: "16:30",
        title: "Mercado navideño de Schönbrunn",
        note: "Abre a diario de 10 a 21 h",
        mapQuery: "Mercado navideño de Schönbrunn, Wien",
      },
      {
        time: "18:00",
        title: "Vuelta al hotel y descanso (spa del hotel)",
        mapQuery: hotelQuery,
      },
      {
        time: "20:00",
        title: "Cena",
        note: "hueco libre",
        type: "meal",
      },
    ],
  },
  {
    id: "lunes-7",
    chip: "Lun 7",
    kicker: "Día 2 · Lunes 7",
    title: "Centro histórico, Hofburg y Klimt",
    intro: "El día del casco antiguo y la Viena imperial.",
    items: [
      {
        time: "9:30",
        title: "Catedral de San Esteban (Stephansdom)",
        note: "Opción de subir a una torre",
        mapQuery: "Stephansdom, Stephansplatz, Wien",
      },
      {
        time: "10:15",
        title: "Duft und Kultur",
        note: "Tuchlauben 17. Perfumes y velas",
        address: "Tuchlauben 17",
        must: true,
        mapQuery: "Duft und Kultur, Tuchlauben 17, Wien",
      },
      {
        time: "11:00",
        title: "Paseo por Graben y Kohlmarkt hasta Michaelerplatz",
        mapQuery: "Graben, Wien",
      },
      {
        time: "11:30",
        title:
          "Hofburg: apartamentos imperiales, Museo de Sisí y Colección de Plata",
        note: "2–3 h",
        mapQuery: "Hofburg, Wien",
      },
      {
        time: "14:00",
        title: "Comida",
        note: "hueco libre",
        type: "meal",
      },
      {
        time: "15:15",
        title: "Hiiich Teddy Café",
        note: "Kärntner Straße 47, junto a la Ópera. Cada pedido viene con un osito",
        address: "Kärntner Straße 47",
        must: true,
        mapQuery: "Hiiich Teddy Café, Kärntner Straße 47, Wien",
      },
      {
        time: "16:00",
        title: "Upper Belvedere: El beso de Klimt",
        note: "Tranvía D desde la Ópera. Abre de 9 a 18 h",
        mapQuery: "Oberes Belvedere, Wien",
      },
      {
        time: "18:00",
        title: "Mercado navideño del Belvedere",
        note: "De 11 a 22 h",
        mapQuery: "Mercado navideño del Belvedere, Wien",
      },
      {
        time: "20:00",
        title: "Cena",
        note: "hueco libre",
        type: "meal",
      },
      {
        time: "Hora por confirmar",
        title: "Taller de chocolate en Xocolat Manufaktur",
        note: "Servitengasse 5",
        address: "Servitengasse 5",
        must: true,
        mapQuery: "Xocolat Manufaktur, Servitengasse 5, Wien",
      },
    ],
  },
  {
    id: "martes-8",
    chip: "Mar 8",
    kicker: "Día 3 · Martes 8 (festivo)",
    title: "Museos y mercados navideños",
    intro:
      "Mañana de museo y tarde por el MuseumsQuartier, acabando en la plaza del Ayuntamiento iluminada.",
    items: [
      {
        time: "10:00",
        title: "Kunsthistorisches Museum",
        note: "Bruegel, Velázquez, Vermeer",
        mapQuery: "Kunsthistorisches Museum, Wien",
      },
      {
        time: "12:00",
        title: "Café im Kunsthistorischen Museum",
        note: "Bajo la cúpula",
        must: true,
        mapQuery: "Café im Kunsthistorischen Museum, Wien",
      },
      {
        time: "13:30",
        title: "Comida",
        note: "hueco libre",
        type: "meal",
      },
      {
        time: "15:00",
        title: "Mercado de Maria-Theresien-Platz y MuseumsQuartier",
        mapQuery: "Maria-Theresien-Platz, Wien",
      },
      {
        time: "15:45",
        title: "Mercado de Spittelberg",
        note: "Callejuelas Biedermeier con artesanía",
        mapQuery: "Spittelberg Christkindlmarkt, Wien",
      },
      {
        time: "16:45",
        title: "Fotomatón del 25hours Hotel",
        note: "Lerchenfelder Straße 1–3, lobby y bar Dachboden",
        address: "Lerchenfelder Straße 1–3",
        must: true,
        mapQuery: "25hours Hotel Wien, Lerchenfelder Straße 1, Wien",
      },
      {
        time: "17:45",
        title: "Christkindlmarkt de Rathausplatz + pista de patinaje Wiener Eistraum",
        note: "De 10 a 22 h",
        mapQuery: "Rathausplatz Christkindlmarkt, Wien",
      },
      {
        time: "19:15",
        title: "Cóctel en The Bank Brasserie & Bar",
        note: "Am Hof 2, Park Hyatt. Reservar",
        address: "Am Hof 2",
        must: true,
        mapQuery: "The Bank Brasserie & Bar, Am Hof 2, Wien",
      },
      {
        time: "21:00",
        title: "Cena",
        note: "hueco libre",
        type: "meal",
      },
    ],
  },
  {
    id: "miercoles-9",
    chip: "Mié 9",
    kicker: "Día 4 · Miércoles 9",
    title: "Palacio de Schönbrunn y vuelta",
    intro: "El palacio está al lado del hotel; da tiempo a verlo antes del vuelo.",
    items: [
      {
        time: "8:00",
        title: "Desayuno con la maleta hecha",
      },
      {
        time: "8:45",
        title: "Interior del palacio de Schönbrunn",
        note: "State Apartments ~40 min / Palace Ticket ~75 min",
        mapQuery: "Schloss Schönbrunn, Wien",
      },
      {
        time: "10:15",
        title: "Vuelta al hotel y check-out",
        mapQuery: hotelQuery,
      },
      {
        time: "10:45",
        title: "Salida al aeropuerto",
        note: "U4 hasta Wien Mitte + CAT o S7",
        mapQuery: airportQuery,
      },
      {
        time: "13:55",
        title: "Vuelo VY1219 a Barcelona",
        note: "Llegada 16:20",
      },
    ],
  },
];

export const checklist = [
  {
    id: "xocolat",
    text: "Escribir a manufaktur@xocolat.at para el taller de chocolate del lunes 7",
  },
  {
    id: "the-bank",
    text: "Reservar mesa en The Bank para el martes 8 a las 19:15",
  },
  {
    id: "palacio",
    text: "Reservar el palacio de Schönbrunn para el 9 a primera hora (imperialtickets.com)",
  },
  {
    id: "entradas",
    text: "Comprar Belvedere y Hofburg para el 7",
  },
  {
    id: "transporte",
    text: "Comprar abono de transporte de 72 h",
  },
  {
    id: "comidas",
    text: "Pasar los huecos de comidas a mi novio",
  },
];

export const tips = [
  "Compra las entradas de Schönbrunn y Sisí solo en imperialtickets.com (hay webs falsas).",
  "En los mercados, el ponche se sirve en taza con depósito: si la devuelves te reembolsan el depósito, y si no te la quedas de recuerdo.",
  "Anochece hacia las 16:00. Ropa de abrigo y calzado cómodo.",
];

export function mapsUrl(query) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
}

function photo({ id, alt, author, label, position = "center" }) {
  const base = `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb`;

  return {
    src: `${base}&w=1800`,
    thumb: `${base}&w=320`,
    alt,
    author,
    label,
    url: `https://www.pexels.com/photo/${id}/`,
    position,
  };
}

export const photos = {
  hero: photo({
    id: 41196855,
    label: "Rathausplatz de noche",
    author: "Arlind D",
    position: "center 42%",
    alt: "Mercado navideño de Rathausplatz de noche, con el Ayuntamiento iluminado y el letrero del Christkindlmarkt.",
  }),
  days: {
    "domingo-6": photo({
      id: 29689448,
      label: "Gloriette de Schönbrunn",
      author: "Vladimir Srajber",
      position: "center",
      alt: "Jardines de Schönbrunn al atardecer, con la Gloriette al fondo.",
    }),
    "lunes-7": photo({
      id: 34112020,
      label: "Hofburg de noche",
      author: "David Nestorov",
      position: "center",
      alt: "Palacio de Hofburg iluminado de noche, con la estatua ecuestre delante.",
    }),
    "martes-8": photo({
      id: 41196735,
      label: "Árbol de Rathausplatz",
      author: "Arlind D",
      position: "center 30%",
      alt: "Árbol de Navidad y Ayuntamiento de Viena iluminados en el mercado de Rathausplatz.",
    }),
    "miercoles-9": photo({
      id: 38754695,
      label: "Palacio de Schönbrunn",
      author: "Leonhard Niederwimmer",
      position: "center",
      alt: "Fachada del palacio de Schönbrunn con luz de mañana.",
    }),
  },
  must: {
    "Duft und Kultur": photo({
      id: 18031843,
      label: "Frascos de perfume",
      author: "Lizzy Honey",
      alt: "Frascos de perfume sobre una tela clara.",
    }),
    "Hiiich Teddy Café": photo({
      id: 34539488,
      label: "Osito entre luces",
      author: "Sóc Năng Động",
      alt: "Osito de peluche junto a luces cálidas.",
    }),
    "Taller de chocolate en Xocolat Manufaktur": photo({
      id: 4113364,
      label: "Chocolate negro",
      author: "alleksana",
      alt: "Tableta de chocolate negro troceada.",
    }),
    "Café im Kunsthistorischen Museum": photo({
      id: 34802997,
      label: "Café y bombones",
      author: "N.T B",
      alt: "Dos tazas de café y bombones en una bandeja.",
    }),
    "Fotomatón del 25hours Hotel": photo({
      id: 4550433,
      label: "Tira de fotomatón",
      author: "cottonbro studio",
      alt: "Tira de fotos en blanco y negro de un fotomatón.",
    }),
    "Cóctel en The Bank Brasserie & Bar": photo({
      id: 16818588,
      label: "Cóctel en copa",
      author: "Adam K",
      alt: "Cóctel en copa sobre una mesa dorada, en un bar en penumbra.",
    }),
  },
};

export function allPhotos() {
  return [photos.hero, ...Object.values(photos.days), ...Object.values(photos.must)];
}
