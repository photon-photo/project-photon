import { defineConfig } from 'void/config';

export default defineConfig({
  worker: {
    compatibility_date: '2026-02-24',
    compatibility_flags: ['nodejs_compat'],
  },
  cloudflare: {
    name: 'cloudflare-images',
    services: [{ binding: 'API', service: 'my-api-worker' }],
  },
});