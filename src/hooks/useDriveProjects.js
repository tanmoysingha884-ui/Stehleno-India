import { useEffect, useState } from 'react';
import { isDriveConfigured } from '../lib/googleDrive';
import { loadProjectsFromDrive } from '../lib/driveProjects';
import { FALLBACK_PROJECTS, FALLBACK_HERO_IMAGES } from '../components/Project/projectsFallback';

const FALLBACK = {
  projects: FALLBACK_PROJECTS.map((p) => ({
    slug: p.id,
    name: p.name,
    year: null,
    cover: p.cover,
    images: p.images.map((i) => ({ url: i.url })),
  })),
  heroImages: FALLBACK_HERO_IMAGES,
};

// module-level cache so navigating between /project and /project/:slug
// doesn't refetch the whole tree
let cache = null;

/**
 * Projects content, fetched live from Google Drive.
 *
 * status: 'loading' | 'ready' (live Drive) | 'fallback' (Drive off / failed)
 */
export function useDriveProjects() {
  const [state, setState] = useState(() => {
    if (cache) return { status: 'ready', ...cache };
    return isDriveConfigured()
      ? { status: 'loading', projects: [], heroImages: [] }
      : { status: 'fallback', ...FALLBACK };
  });

  useEffect(() => {
    if (cache || state.status !== 'loading') return;
    let cancelled = false;

    loadProjectsFromDrive()
      .then((data) => {
        cache = data;
        if (!cancelled) setState({ status: 'ready', ...data });
      })
      .catch((err) => {
        if (import.meta.env.DEV) console.warn('[projects] Drive load failed — using placeholders.', err);
        if (!cancelled) setState({ status: 'fallback', ...FALLBACK });
      });

    return () => {
      cancelled = true;
    };
  }, [state.status]);

  return state;
}

export const getCachedProject = (slug) =>
  (cache?.projects || FALLBACK.projects).find((p) => p.slug === slug) || null;
