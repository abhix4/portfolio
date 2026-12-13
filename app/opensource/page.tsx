import Opensource from '../_components/OpenSource';
import { Metadata } from 'next';

import { contributions } from '@/constants';
import Footer from '../_components/Footer';

export const metadata: Metadata = {
  title: 'Open Source · Abhishek Singh',
  description:
    'Open-source contributions by Abhishek Singh across Antiwork, Cal.com, Zero, Morphik, and other projects.',
  openGraph: {
    title: 'Open Source · Abhishek Singh',
    description:
      'Open-source contributions by Abhishek Singh across Antiwork, Cal.com, Zero, Morphik, and other projects.',
    url: 'https://i.abhiifour.xyz/opensource',
    siteName: "Abhishek's Portfolio",
    images: [
      {
        url: 'https://i.abhii.space/ossv1.png',
        width: 1200,
        height: 630,
        alt: 'Abhishek OSS Contributions',
      },
    ],
    type: 'website',
  },
  twitter: {
    title: 'Open Source · Abhishek Singh',
    description:
      'Open-source contributions by Abhishek Singh across Antiwork, Cal.com, Zero, Morphik, and other projects.',
    card: 'summary_large_image',
    images: ['/ossv1.png'],
  },
};

export default function OpenSourcePage() {
  return (
    <div>
      <p className="text-body text-copy">
        a lot of what i know comes from reading and working in other people’s
        codebases. i’ve contributed to{' '}
        <a
          href="https://github.com/antiwork"
          target="_blank"
          className="text-link hover:underline font-medium"
        >
          antiwork
        </a>
        ,{' '}
        <a
          href="https://github.com/calcom"
          target="_blank"
          className="text-link hover:underline font-medium"
        >
          cal.com
        </a>
        ,{' '}
        <a
          href="https://github.com/Mail-0/Zero"
          target="_blank"
          className="text-link hover:underline font-medium"
        >
          zero
        </a>
        ,{' '}
        <a
          href="https://github.com/morphik-org/morphik-core"
          target="_blank"
          className="text-link hover:underline font-medium"
        >
          morphik
        </a>
        , and a few other projects.
      </p>

      <h2 className="text-xl tracking-body text-foreground font-semibold mt-6">
        contributions{' '}
        <span className="font-normal text-subtle">
          ({contributions.length})
        </span>
      </h2>
      <ul className="relative list-disc pl-4 list flex flex-col space-y-2 mt-[30px]">
        {contributions.map((contribution, index) => (
          <li key={index}>
            <Opensource
              key={index}
              title={contribution.title}
              company={contribution.company}
              url={contribution.url}
            />
          </li>
        ))}
      </ul>

      <Footer />
    </div>
  );
}
