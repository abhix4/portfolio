export default function Footer() {
  return (
    <div className="flex flex-col justify-center items-start sm:gap-4 mt-12">
      <p className="text-body text-copy">
        ping me at abhiifour@gmail.com,<span> </span>
        <a
          href="https://x.com/abhiix4"
          target="_blank"
          className="hover:underline text-link font-medium"
        >
          twitter
        </a>
        <span> and </span>
        <a
          href="https://github.com/abhix4"
          target="_blank"
          className="text-link hover:underline font-medium"
        >
          github
        </a>
        .
      </p>
    </div>
  );
}
