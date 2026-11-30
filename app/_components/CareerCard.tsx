export default function CareerCard() {
  return (
    <div className="">
      <div className="flex sm:flex-col gap-3 sm:gap-2 sm:items-start items-center">
        <div>
          <h2 className="text-xl tracking-tighter font-medium text-[#898988]">engineering at {" "}

            <a
              className="text-xl text-[#0199FF] hover:underline font-medium"
              target="_blank"
              href="https://omli.in/"
            >
              Omli kids
            </a>
            .
          </h2>
          <h2 className="text-xl tracking-tighter font-medium mt-4 text-[#898988]">
            previously at
            <span> </span>
                        <a
              className="text-xl text-[#0199FF] hover:underline font-medium"
              target="_blank"
              href="https://gumroad.com"
            >
              gumroad 
            </a> (contract), 
            {" "}
            <a
              className="text-xl text-[#0199FF] hover:underline font-medium"
              target="_blank"
              href="https://buildrappo.com"
            >
              buildrappo 
            </a>
            .
            {/* <br />
             after that, i started exploring{' '}
            <a
              href="/opensource"
              className="text-xl text-[#0199FF] hover:underline font-medium"
            >
              opensource
            </a>{' '}
            where i found out about{' '}
            <a
              href="https://github.com/antiwork"
              target="_blank"
              className="text-xl text-[#0199FF] hover:underline font-medium"
            >
              antiwork
            </a>
            , eventually started working as a software engineer
            contract/freelance based there. */}
          </h2>
        </div>
      </div>
    </div>
  );
}
