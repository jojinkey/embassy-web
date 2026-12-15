// Copies photographs that are not cleared for publication into public/ so a
// preview build can render them. They deliberately live outside public/ so a
// production build, which never sets NEXT_PUBLIC_SHOW_UNCLEARED_PHOTOS, cannot
// publish the files themselves even as unreferenced URLs.
//
//   node scripts/preview-assets.mjs && NEXT_PUBLIC_SHOW_UNCLEARED_PHOTOS=1 npx next build
//
import { cp, mkdir, rm } from 'node:fs/promises';
import { existsSync } from 'node:fs';

const SRC = 'preview-assets';
const DEST = 'public';

if (!existsSync(SRC)) {
  console.error('No preview-assets directory; nothing to copy.');
  process.exit(1);
}

async function walk(dir, out = []) {
  const { readdir } = await import('node:fs/promises');
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const p = `${dir}/${entry.name}`;
    if (entry.isDirectory()) await walk(p, out);
    else out.push(p);
  }
  return out;
}

const files = await walk(SRC);
for (const file of files) {
  const target = file.replace(/^preview-assets\//, `${DEST}/`);
  await mkdir(target.slice(0, target.lastIndexOf('/')), { recursive: true });
  await cp(file, target);
}
console.log(`Copied ${files.length} preview-only files into ${DEST}/. Do not deploy this tree.`);
