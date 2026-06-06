import { argv } from 'node:process';
import * as esbuild from 'esbuild';
import { SourceMap } from 'node:module';
import fs from 'fs';
import process from 'process';

if (!fs.existsSync('/.dockerenv')) {
  console.error('Error: build.mjs must be executed within a Docker container.');
  process.exit(1);
}

switch (argv[2]) {
   case 'dev':
      await dev();
      break;
   case 'prod':
      await prod();
      break;
   default:
      print('USAGE: build dev|prod');
}

const outdir = process.env.BUILD_DIR;

async function dev() {
   let ctx = await esbuild.context({
      entryPoints: ['./src/main.jsx'],
      loader: {
         '.html': 'text',
         '.woff': 'text',
         '.woff2': 'text',
      },
      outdir: outdir,
      bundle: true,
      logLevel: 'info',
   });

   await ctx.watch();
}

async function prod() {
   let build = await esbuild.build({
      entryPoints: ['./src/main.jsx'],
      loader: {
         '.html': 'text',
         '.woff': 'text',
         '.woff2': 'text',
      },
		/*
      target: [
         'es6',
         'chrome',
         'edge',
         'firefox',
         'ie',
         'ios',
         'opera',
         'safari',
      ],
		*/
      drop: ['console', 'debugger'],
      dropLabels: ['TEST'],
      minify: true,
      treeShaking: true,
      bundle: true,
      outdir: outdir,
      logLevel: 'info',
   });
}
