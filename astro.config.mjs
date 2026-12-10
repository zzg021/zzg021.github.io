import { defineConfig, fontProviders } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

export default defineConfig({
  site: 'https://zzg021.github.io',
  // The fonts are downloaded once and served from this site, so visitors make no request to Google.
  fonts: [
    { provider: fontProviders.google(), name: 'STIX Two Text', cssVariable: '--serif', weights: ['400 700'], styles: ['normal', 'italic'], subsets: ['latin', 'latin-ext', 'greek'], fallbacks: ['Times New Roman', 'serif'] },
    { provider: fontProviders.google(), name: 'IBM Plex Mono', cssVariable: '--mono', weights: [400], styles: ['normal'], subsets: ['latin'], fallbacks: ['Menlo', 'monospace'] },
  ],
  markdown: {
    syntaxHighlight: false,
    // Equations written in LaTeX become MathML, which browsers display without extra fonts or scripts.
    processor: unified({ remarkPlugins: [remarkMath], rehypePlugins: [[rehypeKatex, { output: 'mathml' }]] }),
  },
  devToolbar: { enabled: false },
});
