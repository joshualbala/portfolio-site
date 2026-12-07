import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// One Markdown file per project in content/projects/. The header fields are
// listed below; everything after the header is the page text.
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './content/projects' }),
  schema: z.object({
    title: z.string(),
    course: z.string(),
    stack: z.array(z.string()),
    // server: runs live on the private demo server; static: runs in the
    // browser; recorded: video only.
    demo: z.enum(['server', 'static', 'recorded']),
    summary: z.string(),
    // Only for projects whose code may be public. Course projects leave it out.
    repo: z.url().optional(),
    // Where the project runs live: a full URL for its own site, or a path on
    // this site such as "projects/state-machine-visualizer/" for a static build.
    site: z.union([z.url(), z.string().regex(/^[a-z0-9][a-z0-9/_-]*\/$/)]).optional(),
    order: z.number().default(100),
  }),
});

export const collections = { projects };
