# Ali Mohamed Mahmoud

Use Node 24 and npm. Run `npm ci`, then `npm run dev` and visit http://localhost:3000. For release checks run `npm run build`, `npm test` (TypeScript) and `npm start`. No application secrets are required.

Edit app/profile.ts for projects, Play package IDs, skills, timeline and profiles. Update the introduction in app/page.tsx, metadata in app/layout.tsx and theme colors in app/style.css. The portrait component uses Motion with a reduced-motion CSS override. Replace public/ali.webp with an optimized metadata-free image. Only put a fully redacted public PDF in public/Ali-Mohamed-CV.pdf. Inspect text, hyperlinks and metadata before committing. Keep private originals outside the repository.

Check narrow phone, tablet and desktop views, keyboard focus, reduced motion, section links, the downloaded PDF and all external destinations.

Keep changes on development. Confirm the GitHub destination and production branch before pushing. For a preview, authenticate with Vercel, confirm the team and project with `vercel link`, then run `vercel deploy` without production flags. Check the returned preview URL and download. Do not use temporary deployment or promote before owner approval. After approval merge into the configured production branch and verify its Git deployment, or run `vercel deploy --prod` from the approved merged revision if Git deployment is disabled.
