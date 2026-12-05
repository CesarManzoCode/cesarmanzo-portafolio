import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import App from './App';
import { PROJECTS } from './data/projects';
import { LanguageProvider } from './i18n/context';
import { pageMeta } from './meta';
import { RouterProvider, parse } from './router';

/** Every route the build writes as its own HTML file. */
export function routes(): string[] {
  return ['/', '/projects', '/technical', '/about', ...PROJECTS.flatMap((p) => [`/projects/${p.slug}`, `/technical/${p.slug}`])];
}

/** The page for an app-relative path, in the default language (English). */
export function render(path: string) {
  const html = renderToString(
    <StrictMode>
      <LanguageProvider>
        <RouterProvider path={path}>
          <App />
        </RouterProvider>
      </LanguageProvider>
    </StrictMode>,
  );
  return { html, ...pageMeta(parse(path), 'en') };
}
