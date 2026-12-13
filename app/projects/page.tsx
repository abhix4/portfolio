import { projects } from '@/constants';
import ProjectCard from '../_components/ProjectCard';
import Footer from '../_components/Footer';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Projects · Abhishek Singh',
  description:
    'Web products and side projects by Abhishek Singh, including Mimo, Bondify, and Stroke.',
  openGraph: {
    title: 'Projects · Abhishek Singh',
    description:
      'A journal, a drawing tool, a biodata editor, and other projects by Abhishek Singh.',
    siteName: 'Abhishek',
    images: [
      {
        url: 'https://i.abhii.space/ossv1.png?v=2',
        width: 1200,
        height: 630,
        alt: 'Abhishek Portfolio OG Image',
      },
    ],
  },
  twitter: {
    title: 'Projects · Abhishek Singh',
    description:
      'A journal, a drawing tool, a biodata editor, and other projects by Abhishek Singh.',
    card: 'summary_large_image',
    images: ['https://i.abhii.space/ossv1.png?v=2'],
  },
};

export default function ProjectsPage() {
  return (
    <main>
      <p className="text-body text-copy">
        some projects i’ve built on my own — a mix of ideas i wanted to try and
        things i wanted to learn.
      </p>

      <ul className="mt-[30px] flex flex-col gap-3">
        {projects.map((project) => (
          <li key={project.title}>
            <ProjectCard
              link={project.link}
              title={project.title}
              desc={project.desc}
            />
          </li>
        ))}
      </ul>
      <Footer />
    </main>
  );
}
