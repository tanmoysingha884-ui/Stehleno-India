/**
 * Runtime Google Drive client (Drive API v3 `files.list`).
 *
 * The folder must be shared "Anyone with the link". Listing needs the API key;
 * images load straight from Google via `drive.google.com/thumbnail` (see
 * driveImageUrl) — no server-side proxy, so this runs on any static host.
 *
 * Responses are cached in sessionStorage (short TTL) and concurrent identical
 * requests are de-duped.
 */
const API_KEY = import.meta.env.VITE_GOOGLE_API_KEY;
export const PROJECTS_FOLDER_ID = import.meta.env.VITE_GDRIVE_PROJECTS_FOLDER_ID;

const DRIVE_FILES = 'https://www.googleapis.com/drive/v3/files';
const CACHE_PREFIX = 'gdrive:v2:';
const CACHE_TTL = 10 * 60 * 1000;

export const isDriveConfigured = () => Boolean(API_KEY && PROJECTS_FOLDER_ID);

const inFlight = new Map();

function readCache(key) {
  try {
    const raw = sessionStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const { t, v } = JSON.parse(raw);
    return Date.now() - t > CACHE_TTL ? null : v;
  } catch {
    return null;
  }
}
function writeCache(key, value) {
  try {
    sessionStorage.setItem(CACHE_PREFIX + key, JSON.stringify({ t: Date.now(), v: value }));
  } catch {
    /* private mode / quota */
  }
}

const esc = (s) => String(s).replace(/\\/g, '\\\\').replace(/'/g, "\\'");

async function driveList(q, fields) {
  const key = `${q}::${fields}`;
  const cached = readCache(key);
  if (cached) return cached;
  if (inFlight.has(key)) return inFlight.get(key);

  const run = (async () => {
    const files = [];
    let pageToken;
    do {
      const params = new URLSearchParams({
        key: API_KEY,
        q,
        fields: `nextPageToken,files(${fields})`,
        pageSize: '1000',
        orderBy: 'name_natural',
        supportsAllDrives: 'true',
        includeItemsFromAllDrives: 'true',
      });
      if (pageToken) params.set('pageToken', pageToken);
      const res = await fetch(`${DRIVE_FILES}?${params}`);
      if (!res.ok) throw new Error(`Drive API ${res.status}: ${(await res.text()).slice(0, 200)}`);
      const data = await res.json();
      files.push(...(data.files || []));
      pageToken = data.nextPageToken;
    } while (pageToken);
    writeCache(key, files);
    return files;
  })();

  inFlight.set(key, run);
  try {
    return await run;
  } finally {
    inFlight.delete(key);
  }
}

const FOLDER_MIME = 'application/vnd.google-apps.folder';

export const listSubfolders = (parentId) =>
  driveList(
    `'${esc(parentId)}' in parents and trashed = false and mimeType = '${FOLDER_MIME}'`,
    'id,name',
  );

export const listImages = (parentId) =>
  driveList(
    `'${esc(parentId)}' in parents and trashed = false and mimeType contains 'image/'`,
    'id,name,imageMediaMetadata/width,imageMediaMetadata/height',
  );

/**
 * Public Google Drive image URL, loaded straight from Google — no server-side
 * proxy. Works on any static/shared host. `sz` caps the long edge; the source
 * files here are small, so w1600 serves them at full resolution.
 */
export const driveImageUrl = (fileId) => `https://drive.google.com/thumbnail?id=${fileId}&sz=w1600`;
