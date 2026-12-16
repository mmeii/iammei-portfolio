// Asks a few questions and writes a new card. Run with: npm run card
import { existsSync } from 'node:fs';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { homedir } from 'node:os';
import { createInterface } from 'node:readline';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const TYPES = ['now', 'note', 'toy', 'find', 'photo'];
const root = new URL('../', import.meta.url);

const rl = createInterface({ input: process.stdin, output: process.stdout });
const lines = rl[Symbol.asyncIterator]();

async function ask(question) {
  process.stdout.write(question);
  const { value, done } = await lines.next();
  if (done) {
    console.log('\nStopped, no card was made.');
    process.exit(1);
  }
  return value.trim();
}

// A file dragged into the terminal arrives quoted or with backslashes.
const cleanPath = (input) =>
  input
    .replace(/^(['"])(.*)\1$/, '$2')
    .replace(/\\(.)/g, '$1')
    .replace(/^~(?=\/)/, homedir());

const slugify = (text) =>
  text
    .toLowerCase()
    .replace(/['’]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

// The first name that no file has yet: name.md, name-2.md, and so on.
function freeFile(folder, name, extension) {
  let file = new URL(`${folder}${name}.${extension}`, root);
  for (let n = 2; existsSync(file); n++) file = new URL(`${folder}${name}-${n}.${extension}`, root);
  return file;
}

// Shrinks the picture and drops its hidden details, such as where it was taken.
async function addPicture(source, name) {
  const { format } = await sharp(source).metadata();
  const extension = { jpeg: 'jpg', png: 'png', gif: 'gif', webp: 'webp' }[format];
  if (!extension) throw new Error(`${format} pictures don't show in browsers. Save it as a JPG first.`);

  const file = freeFile('public/', name, extension);
  const info = await sharp(source, { animated: true })
    .autoOrient()
    .resize({ width: 1200, withoutEnlargement: true })
    .toFile(fileURLToPath(file));
  // An animation reports all its frames stacked, so take the height of one.
  return { file, width: info.width, height: info.pageHeight ?? info.height };
}

let type;
while (!TYPES.includes(type)) {
  const answer = (await ask(`Type (${TYPES.map((t, i) => `${i + 1} ${t}`).join(', ')}): `)).toLowerCase();
  type = TYPES[answer - 1] ?? answer;
}

let title = '';
while (!title) title = await ask('Title: ');

const today = new Date().toLocaleDateString('en-CA');
const name = slugify(title) || `${type}-${today}`;

console.log('Words. Each line is a paragraph. Press Enter on an empty line to finish.');
const words = [];
for (let line = await ask('> '); line; line = await ask('> ')) words.push(line);

const typed = await ask('Link (Enter to skip): ');
// A link typed without https:// would not work.
const link = typed && !/^(https?:\/\/|mailto:|\/)/i.test(typed) ? `https://${typed}` : typed;

let picture = '';
// An app tile shows no picture, so only ask for other cards.
while (!(type === 'toy' && link)) {
  const source = cleanPath(await ask('Picture, drag it here (Enter to skip): '));
  if (!source) break;
  try {
    const { file, width, height } = await addPicture(source, name);
    const fileName = file.pathname.split('/').pop();
    const alt = ((await ask('What does the picture show? ')) || title).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
    picture = `<p><img src="/${fileName}" alt="${alt}" width="${width}" height="${height}"></p>`;
    break;
  } catch (error) {
    console.log(`Couldn't add that picture: ${error.message}`);
  }
}
// A toy with a link is an app: it gets a tile on the shelf instead of a card.
let app = '';
if (type === 'toy' && link) {
  const icon = (await ask('Icon, an emoji or a drawing name from stickers (Enter for ✨): ')) || '✨';
  const tag = await ask('Tag, such as 2027 (Enter to skip): ');
  const colors = ['#ffd3e2', '#f3d9b8', '#cdeccf', '#d9d2ff', '#ffe58f', '#c6e8f5', '#ffcfc2', '#e3ecb5'];
  const folder = new URL('src/content/cards/', root);
  const files = await Promise.all((await readdir(folder)).map((file) => readFile(new URL(file, folder), 'utf8')));
  const count = files.filter((text) => /^url:/m.test(text)).length;
  app = [
    `url: ${JSON.stringify(link)}`,
    `icon: ${JSON.stringify(icon)}`,
    `color: '${colors[count % colors.length]}'`,
    words.length && `blurb: ${JSON.stringify(words.join(' '))}`,
    tag && `tag: ${JSON.stringify(tag)}`,
  ]
    .filter(Boolean)
    .map((line) => `${line}\n`)
    .join('');
}
rl.close();

const body = app ? '' : [picture, ...words, link && `[Take a look](<${link}>)`].filter(Boolean).join('\n\n');
const card = freeFile('src/content/cards/', name, 'md');
await writeFile(card, `---\ntitle: ${JSON.stringify(title)}\ntype: ${type}\ndate: ${today}\n${app}---\n\n${body}\n`);

console.log(`\nMade ${fileURLToPath(card)}`);
console.log('See it with: npm run dev');
