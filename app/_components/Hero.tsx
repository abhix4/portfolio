import Link from 'next/link';
import CareerCard from './CareerCard';

import { projects } from '@/constants';
import ProjectCard from './ProjectCard';

export default function Hero() {
  return (
    <div className="flex flex-col space-y-8 ">
      <div className="flex flex-col ">
        <div className="flex flex-col gap-4 sm:gap-2">
          <div className="text-start space-y-4">
            <p className="text-body text-copy">
              i’m a software engineer from india who loves building products for
              the web. some are for work, some are ideas of my own.
            </p>
            <p className="text-body text-copy">
              when i’m not coding, i like to paint, travel, or watch a good tv
              show.
            </p>
          </div>
        </div>
      </div>

      <div>
        <CareerCard />

        <div className="flex flex-wrap justify-start items-center gap-2 "></div>
      </div>

      <p className="text-body text-copy">
        i also spend time contributing to{' '}
        <Link href="/opensource" className="text-link hover:underline">
          open source
        </Link>
        . you’ll find some of my work across antiwork, cal.com, zero, and
        morphik.
      </p>

      <div>
        <h2 className="text-xl font-semibold tracking-body text-foreground">
          some of the stuff that i built in the past —
        </h2>
        <div>
          <ul className="mt-2 flex flex-col space-y-1">
            {projects
              .slice(0, 4)
              .filter((project) => project.title !== 'Git X 2025')
              .map((x: any, i: number) => (
                <li key={i}>
                  <ProjectCard
                    key={i}
                    link={x.link}
                    title={x.title}
                    desc={x.desc}
                  />
                </li>
              ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
