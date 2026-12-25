import { readFile, unlink } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import * as pagefind from 'pagefind';

const recordsFile = new URL('../dist/search-records.json', import.meta.url);
const records = JSON.parse(await readFile(recordsFile,'utf8'));
const escape = str => str.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
try {
  const { index, errors } = await pagefind.createIndex();
  if (!index || errors.length) throw Error(errors.join('; '));
  for (const post of records) {
    // Same Pagefind engine as Pure. Index the actual public article HTML and
    // preserve its separate blog origin in the result URL.
    const result = await index.addHTMLFile({
      url: post.url,
      content: '<html lang="zh-CN"><head><title>'+escape(post.title)+'</title></head><body><main data-pagefind-body><h1>'+escape(post.title)+'</h1><p>'+escape(post.description)+'</p>'+post.html+'</main></body></html>',
    });
    if (result.errors.length) throw Error(result.errors.join('; '));
  }
  const result = await index.writeFiles({ outputPath: fileURLToPath(new URL('../dist/pagefind/',import.meta.url)) });
  if (result.errors.length) throw Error(result.errors.join('; '));
  console.log('Pagefind indexed '+records.length+' public blog posts');
} finally {
  await pagefind.close();
  await unlink(recordsFile);
}
