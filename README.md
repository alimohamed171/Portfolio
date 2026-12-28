# Ali Mohamed Mahmoud

Use Node 24 and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. For release checks run `npm run build`, `npm test` (TypeScript) and `npm start`. No application secrets are required.

Edit app/profile.ts for the public location and telephone number, skill groups, projects, Play package IDs, skills, timeline and profiles. Update the introduction in app/page.tsx, metadata in app/layout.tsx and theme colors in app/style.css. The portrait component uses Motion with a reduced-motion CSS override. Replace public/ali.webp with an optimized metadata-free image. Only put a fully redacted public PDF in public/Ali-Mohamed-CV.pdf. Inspect text, hyperlinks and metadata before committing. Keep private originals outside the repository.

Check narrow phone, tablet and desktop views, keyboard focus, reduced motion, section links, the downloaded PDF and all external destinations.

Keep changes on development. Confirm the GitHub destination and production branch before pushing. Never create a project or deploy its first build without production approval. The first Vercel deployment is production. For a preview on an existing project with a prior deployment, authenticate with Vercel, confirm the team and project with `vercel link`, then run `vercel deploy` without production flags. Check the returned preview URL and download. Do not use temporary deployment or promote before owner approval. After approval merge into the configured production branch and verify its Git deployment, or run `vercel deploy --prod` from the approved merged revision if Git deployment is disabled.

## App photography and credits

The project cards use official store artwork, owned by each respective publisher. For each entry in app/profile.ts, the source is https://play.google.com/store/apps/details?id= followed by the exact id or driver package. Files under public/apps use that package name, with a zero-based screenshot number before .webp or no number for the icon. Update the publisher credit, alt text, product summary and personal contribution independently. MeGo latency refers to the migrated flow as reported by the engineer, not an independent benchmark.
