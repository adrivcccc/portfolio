export default function ProjectLinks({ links }) {
  if (!links?.length) return null;

  return (
    <p className="card-links">
      {links.map((link, index) => (
        <span key={link.href}>
          {index > 0 ? " · " : null}
          <a href={link.href} target="_blank" rel="noopener noreferrer">
            {link.label}
          </a>
        </span>
      ))}
    </p>
  );
}
