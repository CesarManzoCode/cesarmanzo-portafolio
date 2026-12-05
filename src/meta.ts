import { getProject } from './data/projects';
import { content, type Lang } from './i18n/content';
import type { Route } from './router';

/** Title and description of a route — shared by the app (live) and the build (prerendered HTML). */
export function pageMeta(route: Route, lang: Lang): { title: string; description: string } {
  const c = content[lang];
  const project = route.name === 'project' || route.name === 'tech' ? getProject(route.slug) : undefined;
  const missing = ((route.name === 'project' || route.name === 'tech') && !project) || route.name === 'notFound';

  let title = c.meta.title;
  if (missing) title = c.meta.notFound;
  else if (route.name === 'projects') title = c.meta.index;
  else if (route.name === 'technical') title = c.meta.ledger;
  else if (route.name === 'about') title = c.meta.about;
  else if (project) title = `${project.name} — César Manzo`;

  return { title, description: project ? project.thesis[lang] : c.meta.description };
}
