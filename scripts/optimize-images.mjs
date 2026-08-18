/**
 * Convierte las imágenes de origen (assets-src/) a WebP optimizado en public/.
 *
 *   npm run images
 *
 * Para agregar capturas de un proyecto nuevo:
 *   1. Copiá los PNG/JPG a  assets-src/proyectos/<id-del-proyecto>/
 *   2. Nombralos con orden y tema:  01-login.png, 02-dashboard.png, ...
 *   3. Corré `npm run images` y agregá las entradas en src/data/projects.ts
 */
import { readdir, mkdir, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const SRC = 'assets-src';
const OUT = 'public';

const isImage = (f) => /\.(png|jpe?g|webp)$/i.test(f);

async function walk(dir) {
  const out = [];
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await walk(full)));
    else if (isImage(entry.name)) out.push(full);
  }
  return out;
}

/**
 * Las capturas de proyecto se normalizan a 16:9 sin recortar: la galería usa ese
 * formato y las capturas de pantalla nunca vienen en la proporción exacta.
 * El retrato se deja como está, solo achicado.
 */
function resizeFor(rel) {
  if (rel.startsWith('proyectos')) {
    return {
      width: 1600,
      height: 900,
      fit: 'contain',
      background: '#ffffff',
      withoutEnlargement: true,
    };
  }
  return { width: 900, withoutEnlargement: true };
}

async function main() {
  if (!existsSync(SRC)) {
    console.error(`No existe la carpeta ${SRC}/ — nada que convertir.`);
    process.exit(0);
  }

  const files = await walk(SRC);
  let saved = 0;

  for (const file of files) {
    const rel = path.relative(SRC, file);
    const outFile = path.join(OUT, rel).replace(/\.(png|jpe?g|webp)$/i, '.webp');
    await mkdir(path.dirname(outFile), { recursive: true });

    await sharp(file)
      .resize(resizeFor(rel.split(path.sep).join('/')))
      .webp({ quality: 80, effort: 5 })
      .toFile(outFile);

    const before = (await stat(file)).size;
    const after = (await stat(outFile)).size;
    saved += before - after;
    console.log(
      `${rel.padEnd(46)} ${(before / 1024).toFixed(0).padStart(5)} KB → ${(after / 1024)
        .toFixed(0)
        .padStart(5)} KB`,
    );
  }

  // Imagen para compartir en redes (Open Graph), 1200x630.
  const ogSource = path.join(SRC, 'proyectos', 'agendapp', '01-portada.png');
  if (existsSync(ogSource)) {
    await sharp(ogSource)
      .resize(1200, 630, { fit: 'cover' })
      .jpeg({ quality: 82 })
      .toFile(path.join(OUT, 'og.jpg'));
    console.log('og.jpg generado (1200x630)');
  }

  console.log(`\n${files.length} imágenes · ${(saved / 1024 / 1024).toFixed(1)} MB ahorrados`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
