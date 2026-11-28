// Every surface derives the same immutable object name as publish_shop_artwork.py.
import { createHash } from 'node:crypto';
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { basename, extname, join } from 'node:path';

const image = /\.(png|avif|webp|jpe?g|svg|ico)$/i;
export function cloudArtwork(base) {
  if (!base) return null;
  if (
    base !== '/media/artwork' &&
    !/^https:\/\/[a-z0-9.-]+\/media\/artwork$/.test(base)
  ) {
    throw new Error('Use /media/artwork or an HTTPS shop artwork endpoint');
  }
  const source = (path) =>
    base +
    '/' +
    createHash('sha256').update(readFileSync(path)).digest('hex') +
    extname(path).toLowerCase();
  let publicDir;
  let replacements;
  function replacePublic(text) {
    for (const [local, url] of replacements) {
      text = text
        .replaceAll('"' + local + '"', '"' + url + '"')
        .replaceAll('"https://mullirico.com' + local + '"', '"' + url + '"');
    }
    return text;
  }
  return {
    name: 'mullirico-cloud-artwork',
    enforce: 'pre',
    config() {
      return { build: { copyPublicDir: false } };
    },
    configResolved(config) {
      publicDir = config.publicDir;
      replacements = readdirSync(publicDir)
        .filter((p) => image.test(p))
        .map((p) => ['/' + p, source(join(publicDir, p))]);
    },
    load(id) {
      const [path, query] = id.split('?');
      if (
        image.test(path) &&
        (!query || query === 'url' || query === 'import') &&
        existsSync(path)
      ) {
        this.addWatchFile(path);
        return 'export default ' + JSON.stringify(source(path));
      }
    },
    transform(code, id) {
      if (/\.[jt]sx?$/.test(id) && !id.includes('node_modules'))
        return replacePublic(code);
    },
    transformIndexHtml: { order: 'pre', handler: replacePublic },
    configureServer(server) {
      server.middlewares.use('/manifest.webmanifest', (_req, res, next) => {
        const file = join(publicDir, 'manifest.webmanifest');
        if (!existsSync(file)) return next();
        res.setHeader('Content-Type', 'application/manifest+json');
        res.end(replacePublic(readFileSync(file, 'utf8')));
      });
    },
    generateBundle() {
      const file = join(publicDir, 'manifest.webmanifest');
      if (existsSync(file))
        this.emitFile({
          type: 'asset',
          fileName: basename(file),
          source: replacePublic(readFileSync(file, 'utf8')),
        });
    },
  };
}
