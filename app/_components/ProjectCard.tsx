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
    <div className="text-xl font-medium">
      <h2 className=" text-xl tracking-tighter  text-[#898988] font-medium">
        <a
          href={link}
          target="_blank"
          className="text-xl text-[#0199FF] font-medium hover:underline lowercase"
        >
          {title}{' '}
        </a>
        <span className="lowercase">{desc}</span>
      </h2>
    </div>
  );
}
