export default function ProjectCard({
  link,
  title,
  desc,
}: {
  link: string;
  title: string;
  desc: string;
}) {
  return (
    <div>
      <p className="text-body text-copy">
        <a
          href={link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link font-medium hover:underline lowercase"
        >
          {title}{' '}
        </a>
        <span className="lowercase">{desc}</span>
      </p>
    </div>
  );
}
