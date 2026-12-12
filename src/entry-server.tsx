import { renderToString } from 'react-dom/server';
import App from './App.tsx';
import { allPaths } from './routes.ts';
import { headHtml, seoFor } from './seo.ts';

export const paths = (): string[] => [...allPaths(), '/404'];

export function render(path: string): { html: string; head: string } {
  return {
    html: renderToString(<App initialPath={path} />),
    head: headHtml(seoFor(path)),
  };
}
