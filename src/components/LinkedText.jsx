const LINKS = {
  "manufaktur@xocolat.at": {
    href: "mailto:manufaktur@xocolat.at",
  },
  "imperialtickets.com": {
    href: "https://www.imperialtickets.com/",
    external: true,
  },
};

export default function LinkedText({ text }) {
  const parts = text.split(/(manufaktur@xocolat\.at|imperialtickets\.com)/g);

  return parts.map((part, index) => {
    const link = LINKS[part];
    if (!link) return <span key={index}>{part}</span>;

    return (
      <a
        key={index}
        href={link.href}
        {...(link.external
          ? { target: "_blank", rel: "noopener noreferrer" }
          : {})}
      >
        {part}
      </a>
    );
  });
}
