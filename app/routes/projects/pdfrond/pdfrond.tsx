import { CONTENT_WIDTH_CLASSES } from '..';
import BodyLink from '~/components/BodyLink';
import FancyLinks from '~/components/FancyLinks';
import Figure from '~/components/Figure';
import PageTitle from '~/components/PageTitle';
import { cn } from '~/utils';

import iconUrl from './icon.svg?url';
// @ts-ignore
import formImg from './form.png?as=picture&format=webp;avif;png&w=300;500;700;1000;1500;';
// @ts-ignore
import markupImg from './markup.png?as=picture&format=webp;avif;png&w=300;500;700;1000;1500;';
// @ts-ignore
import pagesImg from './pages.png?as=picture&format=webp;avif;png&w=300;500;700;1000;1500;';

export default function PdfrondProject() {
  return (
    <>
      <PageTitle className="text-3xl md:text-3xl lg:text-4xl">
        <span className="flex items-center gap-3">
          <img src={iconUrl} alt="" className="h-12" />
          PDFrond
        </span>
      </PageTitle>

      <div
        className={cn(
          'space-y-6 leading-relaxed text-gray-700 dark:text-gray-300',
          CONTENT_WIDTH_CLASSES,
        )}
      >
        <p>
          Fast, open source, local-first PDF editor for desktop and web. Written
          in Rust, with its own PDF library and a{' '}
          <BodyLink to="https://www.gpui.rs" external>
            GPUI
          </BodyLink>{' '}
          interface.
        </p>

        <FancyLinks
          links={[
            { text: 'Open in browser', to: '/pdfrond/', external: true },
            {
              text: 'Download',
              to: 'https://github.com/trolleyman/pdfrond/releases',
              external: true,
            },
            {
              text: 'GitHub',
              to: 'https://github.com/trolleyman/pdfrond',
              external: true,
            },
          ]}
        />

        <Figure
          src={markupImg}
          alt="A document with a highlight, a drawing, a text box and a comment"
          caption="Highlights, comments, text and drawing"
          className="pt-2"
        />

        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          Features
        </h2>
        <ul className="list-disc space-y-1 pl-6">
          <li>Opens PDFs, pictures, and Word and PowerPoint files</li>
          <li>
            Highlights, comments, drawing, shapes, text boxes and pictures
          </li>
          <li>Forms</li>
          <li>Reorder, rotate, resize, delete and add pages</li>
          <li>Move text, pictures and shapes, also to other pages</li>
          <li>OCR for scans (English only)</li>
          <li>Signatures: drawn, from a photo, or with a certificate</li>
          <li>Dark mode</li>
        </ul>

        <div className="grid gap-6 md:grid-cols-2">
          <Figure src={formImg} alt="A form being filled in" caption="Forms" />
          <Figure
            src={pagesImg}
            alt="Two pages selected in the sidebar, in dark mode"
            caption="Changing pages, in dark mode"
          />
        </div>

        <h2 className="text-xl font-bold text-gray-900 dark:text-white">
          How it works
        </h2>
        <p>
          The PDF library is written from scratch: parser, fonts, colours,
          rendering, encryption and saving. It is checked against Poppler on
          about 2,000 test files. Edits are appended to the original file, so
          existing signatures stay valid.
        </p>
        <p>
          The same code runs natively with Vulkan, Metal or DirectX, and in the
          browser with WebAssembly and WebGPU. OCR uses{' '}
          <BodyLink to="https://github.com/robertknight/ocrs" external>
            ocrs
          </BodyLink>{' '}
          and runs locally too.
        </p>
      </div>
    </>
  );
}
