/**
 * The Node runtime — what's around your code that isn't the language itself.
 *
 * process, node: builtins, package.json, ESM module resolution.
 *
 * Run: npx tsx 00_prerequisites/node_runtime.ts
 */

import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

// 1. process — the global that holds env, args, exit, etc.
console.log('node version:', process.version);
console.log('platform:', process.platform);
console.log('cwd:', process.cwd());

// 2. process.env — string values only (or undefined). Coerce yourself.
const port = Number(process.env.PORT ?? 3000);
console.log('PORT (coerced):', port, typeof port);

// 3. node: prefix — explicit "this is a Node builtin, not an npm package"
// You should always prefix builtins this way in modern Node.
// (`fs/promises` works too, but `node:fs/promises` is unambiguous.)

// 4. __dirname doesn't exist in ESM — get it from import.meta.url
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
console.log('__dirname:', __dirname);

// 5. Read this very file from disk to prove it
const me = await readFile(join(__dirname, 'node_runtime.ts'), 'utf8');
console.log('this file is', me.length, 'chars.');

// 6. package.json fields you'll care about
//   "type": "module"     -> ESM (this project)
//   "main"               -> entry point for `import "my-package"`
//   "exports"            -> modern, more granular than "main"
//   "scripts"            -> `npm run <name>`
//   "dependencies"       -> ships with your code
//   "devDependencies"    -> only used during development/testing
//   "engines"            -> Node version your code requires
//   "workspaces"         -> monorepo: lists child packages

console.log('node_runtime done.');
