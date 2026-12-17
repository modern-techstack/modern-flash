#!/usr/bin/env node
import { build } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';
import { readdirSync } from 'fs';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const moviesDir = resolve(__dirname, '../src/player/movies');
const allMovieFiles = readdirSync(moviesDir)
  .filter((file) => file.endsWith('.swf.ts'))
  .sort();
const availableIds = allMovieFiles.map((file) => file.replace(/\.swf\.ts$/, ''));

const rawArgs = process.argv.slice(2).filter((arg) => arg !== '--');
const requestedTargets = [];

for (let i = 0; i < rawArgs.length; i += 1) {
  const arg = rawArgs[i];
  if (arg === '--movie' && rawArgs[i + 1]) {
    requestedTargets.push(rawArgs[i + 1]);
    i += 1;
  } else if (arg.startsWith('--movie=')) {
    requestedTargets.push(arg.slice('--movie='.length));
  } else if (!arg.startsWith('-')) {
    requestedTargets.push(arg);
  }
}

if (requestedTargets.length === 0 && process.env.MOVIE) {
  requestedTargets.push(...process.env.MOVIE.split(/[,\s]+/).filter(Boolean));
}

const normalisedTargets = requestedTargets.map((target) =>
  target.trim().toLowerCase().replace(/\.swf(\.ts)?$/, ''),
);

const shouldBuildAll =
  normalisedTargets.length === 0 || normalisedTargets.includes('all');

let selectedFiles = allMovieFiles;

if (!shouldBuildAll) {
  const unknownTargets = normalisedTargets.filter(
    (target) => !availableIds.includes(target),
  );
  if (unknownTargets.length > 0) {
    console.error(
      `[build-movies] Unknown movie target(s): ${unknownTargets.join(', ')}. Available compiled movies: ${availableIds.join(', ')}`,
    );
    process.exit(1);
  }

  selectedFiles = normalisedTargets.map((id) => `${id}.swf.ts`);
}

console.log(
  `[build-movies] Compiling ${selectedFiles.length} of ${allMovieFiles.length} movie(s): ${selectedFiles.join(', ')}`,
);

const RUNTIME_PREFIX = '\0flash-runtime:';
const SHARED_RUNTIME_IDS = new Set([
  'react',
  'react/jsx-runtime',
  'react-dom',
  'react-dom/client',
  'gsap',
]);

const REACT_NAMED_EXPORTS = [
  'Children',
  'Component',
  'Fragment',
  'Profiler',
  'PureComponent',
  'StrictMode',
  'Suspense',
  'cloneElement',
  'createContext',
  'createElement',
  'createRef',
  'forwardRef',
  'isValidElement',
  'lazy',
  'memo',
  'startTransition',
  'use',
  'useActionState',
  'useCallback',
  'useContext',
  'useDebugValue',
  'useDeferredValue',
  'useEffect',
  'useId',
  'useImperativeHandle',
  'useInsertionEffect',
  'useLayoutEffect',
  'useMemo',
  'useOptimistic',
  'useReducer',
  'useRef',
  'useState',
  'useSyncExternalStore',
  'useTransition',
  'version',
];

function flashSharedRuntimePlugin() {
  return {
    name: 'flash-shared-runtime',
    enforce: 'pre',
    resolveId(id) {
      if (SHARED_RUNTIME_IDS.has(id)) {
        return `${RUNTIME_PREFIX}${id}`;
      }
      return null;
    },
    load(id) {
      if (!id.startsWith(RUNTIME_PREFIX)) {
        return null;
      }

      const pkg = id.slice(RUNTIME_PREFIX.length);
      const guard = `const __rt = globalThis.__MODERN_FLASH_RUNTIME__;
if (!__rt) { throw new Error('Modern Flash runtime not found: load flash-player.js before loading .swf.js movies.'); }`;

      if (pkg === 'react') {
        const named = REACT_NAMED_EXPORTS.map((name) => `export const ${name} = __R.${name};`).join('\n');
        return `${guard}\nconst __R = __rt.React?.default ?? __rt.React;\nexport default __R;\n${named}\n`;
      }

      if (pkg === 'react/jsx-runtime') {
        return `${guard}\nconst __J = __rt.ReactJSXRuntime;\nexport const Fragment = __J.Fragment;\nexport const jsx = __J.jsx;\nexport const jsxs = __J.jsxs;\n`;
      }

      if (pkg === 'react-dom') {
        return `${guard}\nconst __D = __rt.ReactDOM?.default ?? __rt.ReactDOM;\nexport default __D;\nexport const createPortal = __D.createPortal;\nexport const flushSync = __D.flushSync;\nexport const version = __D.version;\n`;
      }

      if (pkg === 'react-dom/client') {
        return `${guard}\nconst __DC = __rt.ReactDOMClient?.default ?? __rt.ReactDOMClient;\nexport default __DC;\nexport const createRoot = __DC.createRoot;\nexport const hydrateRoot = __DC.hydrateRoot;\n`;
      }

      if (pkg === 'gsap') {
        return `${guard}\nconst __G = __rt.gsap;\nexport default __G;\nexport const gsap = __G;\n`;
      }

      return null;
    },
  };
}

for (const file of selectedFiles) {
  const movieId = file.replace(/\.swf\.ts$/, '');
  const movieName = `ModernFlash${movieId.charAt(0).toUpperCase() + movieId.slice(1)}Movie`;
  console.log(
    `[build-movies] Compiling ${movieId} (${file}) -> dist/movies/${movieId}.swf.js...`,
  );

  await build({
    configFile: false,
    plugins: [flashSharedRuntimePlugin(), react()],
    publicDir: false,
    define: {
      'process.env.NODE_ENV': JSON.stringify('production'),
    },
    build: {
      outDir: 'dist/movies',
      emptyOutDir: false,
      lib: {
        entry: resolve(moviesDir, file),
        name: movieName,
        formats: ['es', 'iife'],
        fileName: (format) =>
          format === 'es' ? `${movieId}.swf.js` : `${movieId}.swf.iife.js`,
      },
      rollupOptions: {
        output: {
          exports: 'named',
          extend: true,
          inlineDynamicImports: true,
        },
      },
    },
  });
}

console.log('[build-movies] Movie compilation complete.');
