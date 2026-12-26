/**
 * Builds the Projects content model from the Drive folder, live in the browser.
 *
 *   <root>/
 *     Hero Project/              → hero strip, images named Hero_1, Hero_2, …
 *     Projects/  (optional wrapper — descended into automatically)
 *       <Project Name - 2023>/   → one folder per project, listed A→Z
 *         DP.jpg                 → the cover shown on /project (else first image)
 *         …                      → the rest, shown on /project/<slug>
 */
import {
  PROJECTS_FOLDER_ID,
  isDriveConfigured,
  listSubfolders,
  listImages,
  driveImageUrl,
} from './googleDrive';

const HERO_COUNT = 8;

const slugify = (s) =>
  s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'project';

const parseName = (raw) => {
  let n = raw.trim().replace(/\s+/g, ' ');
  const m = n.match(/[-–,\s]\s*(ongoing(?:\s*[-–]\s*\d{4})?|\d{4})\s*$/i);
  const year = m ? m[1].replace(/\s+/g, ' ').toUpperCase() : null;
  if (m) n = n.slice(0, m.index);
  n = n.replace(/\s*,\s*/g, ', ').replace(/\s*-\s*/g, '-').replace(/[,\s–-]+$/, '').trim();
  const titled = n
    .toLowerCase()
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .replace(/\b(Peb|Pg|Ii|Iii|Iv)\b/gi, (x) => x.toUpperCase());
  return { name: titled || n, year };
};

const heroNum = (name) => parseInt(name.match(/hero[_\s-]*(\d+)/i)?.[1] ?? '999', 10);
const isDP = (name) => /^dp(\.[^.]+)?$/i.test(name.trim()) || /^dp[_\s-]/i.test(name.trim());

async function loadProject(folder) {
  const images = await listImages(folder.id);
  if (!images.length) return null;

  const ordered = [...images].sort((a, b) => (isDP(b.name) ? 1 : 0) - (isDP(a.name) ? 1 : 0));
  const { name, year } = parseName(folder.name);

  return {
    slug: slugify(folder.name),
    name,
    year,
    cover: driveImageUrl(ordered[0].id),
    images: ordered.map((f) => ({
      url: driveImageUrl(f.id),
      w: f.imageMediaMetadata?.width ?? null,
      h: f.imageMediaMetadata?.height ?? null,
    })),
  };
}

export async function loadProjectsFromDrive() {
  if (!isDriveConfigured()) {
    throw new Error('Google Drive is not configured (VITE_GOOGLE_API_KEY / VITE_GDRIVE_PROJECTS_FOLDER_ID)');
  }

  const outer = await listSubfolders(PROJECTS_FOLDER_ID);

  // descend into a "Projects" wrapper folder if present
  const wrapper = outer.find((f) => /^projects?$/i.test(f.name));
  const inner = wrapper ? await listSubfolders(wrapper.id) : outer;

  // hero folder can sit at either level
  const heroFolder = [...inner, ...outer].find((f) => /hero/i.test(f.name));

  const projectFolders = inner
    .filter((f) => f !== heroFolder && f !== wrapper)
    .sort((a, b) => a.name.localeCompare(b.name, 'en', { sensitivity: 'base' }));

  const [heroImgs, loaded] = await Promise.all([
    heroFolder ? listImages(heroFolder.id) : Promise.resolve([]),
    Promise.all(projectFolders.map(loadProject)),
  ]);

  const projects = loaded.filter(Boolean);
  if (!projects.length) throw new Error('No project folders with images found in Drive');

  const hero = heroImgs
    .sort((a, b) => heroNum(a.name) - heroNum(b.name))
    .slice(0, HERO_COUNT)
    .map((f) => driveImageUrl(f.id));

  return {
    projects,
    heroImages: hero.length ? hero : projects.slice(0, HERO_COUNT).map((p) => p.cover),
  };
}
