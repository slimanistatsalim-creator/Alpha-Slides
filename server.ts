import 'dotenv/config';
import express, { Request, Response } from 'express';
import path from 'path';
import { createServer as createViteServer } from 'vite';
import aiRouter from './server/ai.ts';
import coursesRouter from './server/courses.ts';
import videoRouter from './server/video.ts';
import storiesRouter from './server/stories.ts';
import {
  deleteProject,
  getDb,
  getPreferences,
  getProject,
  listProjects,
  listProjectsWithData,
  setPreference,
  upsertProject,
} from './server/db.ts';

async function startServer() {
  await getDb();

  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: '25mb' }));

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ status: 'ok', storage: 'sqlite-wasm' });
  });

  app.get('/api/projects', async (_req: Request, res: Response) => {
    try {
      const projects = await listProjects();
      res.json({ projects });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to list projects' });
    }
  });

  app.get('/api/projects/export-all', async (_req: Request, res: Response) => {
    try {
      const projects = await listProjectsWithData();
      res.json({
        format: 'alpha-slides-archive',
        version: 1,
        exportedAt: new Date().toISOString(),
        count: projects.length,
        projects,
      });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to export projects' });
    }
  });

  app.get('/api/projects/:id', async (req: Request, res: Response) => {
    const id = String(req.params.id || '').trim();
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id)) {
      res.status(400).json({ error: 'Invalid project identifier' });
      return;
    }
    try {
      const project = await getProject(id);
      if (!project) {
        res.status(404).json({ error: 'Project not found' });
        return;
      }
      res.json({ project });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to load project' });
    }
  });

  app.post('/api/projects', async (req: Request, res: Response) => {
    const { id, title, aspectRatio, themeId, slideCount, dataJson } = req.body ?? {};
    if (
      typeof id !== 'string' ||
      !/^[a-zA-Z0-9_-]{1,80}$/.test(id) ||
      typeof title !== 'string' ||
      typeof dataJson !== 'string'
    ) {
      res.status(400).json({ error: 'Invalid project payload' });
      return;
    }

    try {
      const summary = await upsertProject({
        id,
        title: title.slice(0, 200),
        aspectRatio: typeof aspectRatio === 'string' ? aspectRatio : '16:9',
        themeId: typeof themeId === 'string' ? themeId : 'slate-executive',
        slideCount: Math.max(1, Number(slideCount) || 1),
        dataJson,
      });
      res.json({ project: summary });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save project' });
    }
  });

  app.delete('/api/projects/:id', async (req: Request, res: Response) => {
    const id = String(req.params.id || '').trim();
    if (!/^[a-zA-Z0-9_-]{1,80}$/.test(id)) {
      res.status(400).json({ error: 'Invalid project identifier' });
      return;
    }
    try {
      await deleteProject(id);
      res.json({ deleted: true });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to delete project' });
    }
  });

  app.get('/api/preferences', async (_req: Request, res: Response) => {
    try {
      const preferences = await getPreferences();
      res.json({ preferences });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to fetch preferences' });
    }
  });

  app.put('/api/preferences', async (req: Request, res: Response) => {
    const { key, value } = req.body ?? {};
    if (typeof key !== 'string' || !/^[a-zA-Z0-9_.-]{1,64}$/.test(key) || typeof value !== 'string') {
      res.status(400).json({ error: 'Invalid preference key or value' });
      return;
    }
    try {
      await setPreference(key, value.slice(0, 500));
      res.json({ ok: true });
    } catch (err) {
      res.status(500).json({ error: err instanceof Error ? err.message : 'Failed to save preference' });
    }
  });

  app.use('/api/ai', aiRouter);
  app.use('/api/courses', coursesRouter);
  app.use('/api/video', videoRouter);
  app.use('/api/stories', storiesRouter);

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  app.use((err: unknown, req: Request, res: Response, next: express.NextFunction) => {
    if (req.path.startsWith('/api')) {
      const msg = err instanceof Error ? err.message : 'Internal API error';
      res.status(500).json({ error: msg });
      return;
    }
    next(err);
  });

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(process.cwd(), 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.resolve(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Rust Presentation Studio server listening on http://localhost:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
