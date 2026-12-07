// @ts-check
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://gesagtundgetan.de',
  trailingSlash: 'always',
  output: 'static',
  build: { format: 'directory' },
  redirects: { '/regierung': '/regierung/merz/' },
  // Keine Telemetrie, keine externen Schriften, keine Skripte von Dritten.
  devToolbar: { enabled: false },
});
