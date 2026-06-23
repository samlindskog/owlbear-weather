import { argv } from 'node:process';
import * as esbuild from 'esbuild';
import { copy } from 'esbuild-plugin-copy';
import { SourceMap } from 'node:module';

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

// const BUILD_DIR = process.env.BUILD_DIR;

async function dev() {
   let ctx = await esbuild.context({
      entryPoints: ['./src/main.jsx'],
      loader: {
         '.html': 'text',
         '.woff': 'text',
         '.woff2': 'text',
      },
      outdir: './build',
      bundle: true,
      logLevel: 'info',
		define: {
			'API_URI': JSON.stringify(process.env.API_URI)
		},
		plugins: [
			copy({
				assets: {
					from: ['./src/index.html'],
					to: ['./index.html']
				}
			})
		]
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
      outdir: './build',
      logLevel: 'info',
		define: {
			'API_URI': JSON.stringify(process.env.API_URI)
		},
		plugins: [
			copy({
				assets: {
					from: ['./src/index.html'],
					to: ['./index.html']
				}
			})
		]
   });
}
