export default function CareerCard() {
  return (
    <div className="">
      <div className="flex sm:flex-col gap-3 sm:gap-2 sm:items-start items-center">
        <div>
          <p className="text-body text-copy">
            engineering at{' '}
            <a
              className="text-link hover:underline font-medium"
              target="_blank"
              href="https://omli.in/"
            >
              omli kids
            </a>
            .
          </p>
          <p className="text-body mt-4 text-copy">
            previously at
            <span> </span>
            <a
              className="text-link hover:underline font-medium"
              target="_blank"
              href="https://gumroad.com"
            >
              gumroad
            </a>{' '}
            (contract),{' '}
            <a
              className="text-link hover:underline font-medium"
              target="_blank"
              href="https://buildrappo.com"
            >
              buildrappo
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}
