import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { getLiveGithubContributions } from './lib/githubContributions.js'

const githubContributionsDevPlugin = () => ({
  name: 'github-contributions-dev-api',
  configureServer(server) {
    server.middlewares.use('/api/github-contributions', async (req, res) => {
      try {
        const url = new URL(req.url, 'http://localhost');
        const year = url.searchParams.get('y') || 'last';
        const localToday = url.searchParams.get('localToday') || undefined;
        const payload = await getLiveGithubContributions({ year, localToday });
        res.statusCode = 200;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify(payload));
      } catch (err) {
        res.statusCode = 502;
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.end(JSON.stringify({ error: err?.message || 'Failed to fetch contributions' }));
      }
    });
  },
});

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), githubContributionsDevPlugin()],
  build: {
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three'],
          'framer-motion': ['framer-motion'],
          'lucide-react': ['lucide-react'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
})
