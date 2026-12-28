import type { FancyLinksArray } from '~/components/FancyLinks';
import FancyLinks from '~/components/FancyLinks';
import Img, { type ImgProps } from '~/components/Img';
import PageTitle from '~/components/PageTitle';
import { cn } from '~/utils';

import dissertationPdfUrl from './dissertation/Dissertation.pdf';

// @ts-ignore
import hydraImg from './hydra/icon.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';
// @ts-ignore
import pdfrondImg from './pdfrond/icon.png?as=picture&format=webp;avif;png&w=300;500;';
// @ts-ignore
import ottomanImg from './ottoman/logo.webp?as=picture&format=webp;avif;png&w=300;500;700;1000;';
// @ts-ignore
import tutorImg from './tutor/screenshot.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';

// @ts-ignore
import breakoutImg from './dissertation/breakout.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';
// @ts-ignore
import equatorImg from './equator/screenshot.jpg?as=picture&format=webp;avif;jpg&w=300;500;700;1000;';
// @ts-ignore
import flappyImg from './flappy/img/logo.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';
// @ts-ignore
import kmeansImg from './k-means/repo/examples/alabama-hills-ca/alabama-hills-ca-2.png?as=picture&format=webp;avif;jpg&w=300;500;700;1000;2000;3000;';
// @ts-ignore
import lincImg from './linc/img/logo.min.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';
// @ts-ignore
import portalImg from './portal/screenshot.jpg?as=picture&format=webp;avif;jpg&w=300;500;700;1000;';
// @ts-ignore
import robotImg from './robot/casterbot.jpg?as=picture&format=webp;avif;jpg&w=300;500;700;1000;';
// @ts-ignore
import websiteRemixImg from './website-remix/screenshot.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';
// @ts-ignore
import websiteImg from './website/screenshot.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';
// @ts-ignore
import zucchiniImg from './zucchini/logo.png?as=picture&format=webp;avif;png&w=300;500;700;1000;';
import BodyLink from '~/components/BodyLink';

export const CONTENT_WIDTH_CLASSES: string = 'max-w-5xl mx-auto px-4';

type ProjectProps = React.PropsWithChildren<{
  id: string;
  title: string;
  date: string;
  image?: string | Omit<ImgProps, 'className'>;
  languages?: string[];
  libraries?: string[];
  tools?: string[];
  links?: FancyLinksArray;
}>;

function Project({
  id,
  title,
  date,
  children,
  image,
  languages,
  libraries,
  tools,
  links,
}: ProjectProps) {
  languages ??= [];
  libraries ??= [];
  tools ??= [];
  const content = (
    <div className="w-full space-y-4 lg:w-3/4">
      <div className="space-y-1">
        <div className="flex items-end justify-between">
          <h2
            className="order-1 text-2xl font-bold text-gray-900
              group-odd/row:order-2 dark:text-white"
          >
            {title}
          </h2>
          <div
            className="order-2 text-sm text-gray-500 group-odd/row:order-1
              dark:text-gray-400"
          >
            {date}
          </div>
        </div>
        <hr className="text-gray-500" />
      </div>

      <div className="leading-relaxed text-gray-700 dark:text-gray-300">
        {children}
      </div>

      {(languages.length > 0 || libraries.length > 0 || tools.length > 0) && (
        <div className="space-y-1">
          {languages.length > 0 && (
            <div className="text-sm">
              <span className="font-medium text-gray-900 dark:text-white">
                Languages:
              </span>{' '}
              <span className="text-gray-600 dark:text-gray-400">
                {languages.join(', ')}
              </span>
            </div>
          )}
          {libraries.length > 0 && (
            <div className="text-sm">
              <span className="font-medium text-gray-900 dark:text-white">
                Libraries:
              </span>{' '}
              <span className="text-gray-600 dark:text-gray-400">
                {libraries.join(', ')}
              </span>
            </div>
          )}
          {tools.length > 0 && (
            <div className="text-sm">
              <span className="font-medium text-gray-900 dark:text-white">
                Tools:
              </span>{' '}
              <span className="text-gray-600 dark:text-gray-400">
                {tools.join(', ')}
              </span>
            </div>
          )}
        </div>
      )}

      <FancyLinks links={links}></FancyLinks>
    </div>
  );

  const imageProps = typeof image === 'string' ? { src: image } : image;
  const imageElement = imageProps && (
    <Img
      className={cn(
        `max-h-32 max-w-32 self-start max-sm:group-odd/row:self-end sm:max-h-48
        sm:max-w-48 sm:self-center md:max-h-54 md:max-w-54`,
      )}
      {...imageProps}
    />
  );

  return (
    <section
      id={id}
      className="group/row flex flex-col items-center gap-4 odd:text-right
        sm:flex-row sm:gap-12 odd:sm:flex-row-reverse"
    >
      {imageElement}
      {content}
    </section>
  );
}

export default function Projects() {
  return (
    <>
      <PageTitle>Projects</PageTitle>

      {/* Projects List */}
      <div className={cn('mt-6 flex flex-col gap-12', CONTENT_WIDTH_CLASSES)}>
        <Project
          id="proj_pdfrond"
          title="PDFrond"
          date="2026"
          image={{ src: pdfrondImg, alt: 'PDFrond icon', rounded: false, translucent: true }}
          languages={['Rust']}
          libraries={['GPUI']}
          links={[
            { text: 'Open in browser', to: '/pdfrond/', external: true },
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/pdfrond',
              external: true,
            },
            { text: 'Details', to: '/projects/pdfrond' },
          ]}
        >
          Fast, open source, local-first PDF editor for desktop and web.
        </Project>

        <Project
          id="proj_hydra"
          title="Hydra"
          date="2026"
          image={{ src: hydraImg, alt: 'Hydra icon', rounded: false, translucent: true }}
          languages={['Go', 'TypeScript']}
          libraries={['React']}
          tools={['Docker']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/hydra',
              external: true,
            },
            { text: 'Details', to: '/projects/hydra' },
          ]}
        >
          <p>
            AI agent orchestrator that spawns and manages autonomous AI agents,
            each running in an isolated Docker container with its own Git worktree.
          </p>
          <p>
            Features a CLI, TUI dashboard, and web interface.
          </p>
        </Project>

        <Project
          id="proj_ottoman"
          title="Ottoman"
          date="2026"
          image={{ src: ottomanImg, alt: 'Ottoman logo', translucent: true }}
          languages={['Go', 'TypeScript']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/ottoman',
              external: true,
            },
            { text: 'Details', to: '/projects/ottoman' },
          ]}
        >
          Home orchestrator for managing a desktop PC from a Raspberry Pi. Supports
          Wake-on-LAN, display layout management, and HTTP proxying between the Pi
          and desktop.
        </Project>

        <Project
          id="proj_tutor"
          title="Tutoring Website"
          date="2025"
          image={{ src: tutorImg, alt: 'Elizabeth Campbell tutoring website' }}
          languages={['TypeScript', 'HTML', 'CSS']}
          tools={['Bun']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/tutor',
              external: true,
            },
            {
              text: 'Website',
              to: 'https://elizabethmcampbell.co.uk',
              external: true,
            },
            { text: 'Details', to: '/projects/tutor' },
          ]}
        >
          Tutoring website built for{' '}
          <BodyLink to="https://elizabethmcampbell.co.uk" external>
            elizabethmcampbell.co.uk
          </BodyLink>
          .
        </Project>

        <Project
          id="proj_website_remix"
          title="trolleyman.org (Remix)"
          date="2025"
          image={{ src: websiteRemixImg, alt: 'Website screenshot' }}
          languages={['TypeScript', 'CSS', 'HTML']}
          libraries={['React Router', 'Vite', 'Tailwind CSS']}
          tools={['Vercel']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/trolleyman.org-remix',
              external: true,
            },
            { text: 'Details', to: '/projects/website-remix' },
          ]}
        >
          Rewrite of the original website using React Router v7 (formerly
          Remix).
        </Project>

        <Project
          id="proj_dissertation"
          title="Dissertation"
          date="2018-19"
          image={{
            src: breakoutImg,
            alt: 'Breakout game screenshot',
            rendering: 'pixelated',
            rounded: false,
          }}
          languages={['Python']}
          libraries={['TensorFlow', 'PyTorch']}
          links={[
            { text: 'Paper', to: dissertationPdfUrl, external: true },
            { text: 'Details', to: '/projects/dissertation' },
          ]}
        >
          Final year project exploring Google DeepMind's research into
          developing general AI for Atari 2600 games using deep learning.
          Achieved a 1st class mark for this project.
        </Project>

        <Project
          id="proj_website"
          title="trolleyman.org"
          date="2018"
          image={{ src: websiteImg, alt: 'Website screenshot' }}
          languages={['Rust', 'WASM', 'JavaScript', 'CSS', 'SQL']}
          libraries={['Rocket']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/trolleyman.org',
              external: true,
            },
            { text: 'Details', to: '/projects/website' },
          ]}
        >
          Created a website to keep track of the projects I've been working on.
          This was my first website, built with Rust and Rocket.
        </Project>

        <Project
          id="proj_linc"
          title="LINC"
          date="Jun. 2017"
          image={{ src: lincImg, alt: 'LINC logo', translucent: true }}
          languages={['HTML', 'JavaScript', 'CSS', 'SQL', 'Python']}
          libraries={['Three.js', 'D3.js', 'Django']}
          links={[
            { text: 'Website', to: '/projects/linc/mainpage' },
            { text: 'Demo', to: '/projects/linc/demo' },
            { text: 'Details', to: '/projects/linc' },
          ]}
        >
          A versatile social network visualization tool, developed with
          Millennium Point.
        </Project>

        <Project
          id="proj_flappy"
          title="Flappy Clone"
          date="Dec. 2016 - Jul. 2017"
          image={{
            src: flappyImg,
            alt: 'Flappy game logo',
            rendering: 'pixelated',
            translucent: true,
          }}
          languages={['HTML', 'JavaScript', 'CSS', 'SQL', 'Python']}
          libraries={['HTML5 Canvas API', 'Django']}
          links={[
            { text: 'Demo', to: '/projects/flappy/demo' },
            { text: 'Details', to: '/projects/flappy' },
          ]}
        >
          Yet another Flappy Bird clone.
        </Project>

        <Project
          id="proj_zucchini"
          title="Zucchini"
          date="Jul. 2017"
          image={{
            src: zucchiniImg,
            alt: 'Zucchini game logo',
            rendering: 'crisp-edges',
            translucent: true,
          }}
          languages={['Java']}
          libraries={['LWJGL', 'OpenGL', 'OpenAL']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/Zucchini',
              external: true,
            },
            { text: 'Details', to: '/projects/zucchini' },
          ]}
        >
          Atmospheric fast-paced top down shooter. Developed with 5 other
          students.
        </Project>

        <Project
          id="robot"
          title="Robot Warehouse"
          date="Apr. 2016"
          image={{ src: robotImg, alt: 'Robot warehouse system' }}
          languages={['Java']}
          libraries={['LeJOS', 'Swing']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/rp-warehouse',
              external: true,
            },
            { text: 'Details', to: '/projects/robot' },
          ]}
        >
          Robot warehouse management system. Developed with 9 other students.
        </Project>

        <Project
          id="portal"
          title="Portal 2"
          date="Nov. 2016"
          image={{ src: portalImg, alt: 'Portal 2 game screenshot' }}
          languages={['Rust']}
          libraries={['OpenGL']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/Portal2',
              external: true,
            },
            { text: 'Details', to: '/projects/portal' },
          ]}
        >
          A redo of my first Portal project, a shameless attempt to copy my
          favourite video game at the time, Portal. Guess that makes this a redo
          of a redo.
        </Project>

        <Project
          id="k-means"
          title="k-means"
          date="Sep. 2016"
          image={{ src: kmeansImg, alt: 'K-means clustering visualization' }}
          languages={['Rust']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/kmeans',
              external: true,
            },
            { text: 'Details', to: '/projects/k-means' },
          ]}
        >
          Using the k-means algorithm to create pretty pictures.
        </Project>

        <Project
          id="equator"
          title="Equator"
          date="Dec. 2016"
          image={{
            src: equatorImg,
            alt: 'Equator expression editor',
            rounded: false,
          }}
          languages={['Rust']}
          libraries={['GTK+']}
          links={[
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/Equator',
              external: true,
            },
          ]}
        >
          An expression editor and evaluator that allows easy visualization and
          processing of mathematical expressions.
        </Project>
      </div>
    </>
  );
}
