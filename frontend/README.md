# Farmart frontend

## Vercel deployment

Create or update the Vercel project with `frontend` as its Root Directory. Use:

- Framework preset: Vite
- Install command: `npm install`
- Build command: `npm run build`
- Output directory: `dist`
- Node.js version: `22.x`

The `vercel.json` rewrite sends client-side routes to `index.html`, so React
Router pages continue to work after refresh. The Python backend is outside the
Vercel project root and is not deployed with this frontend.

## Preview data and backend

With no `VITE_API_BASE_URL` configured, the frontend runs in preview mode using
the fixtures in `src/data/demoData.js` and the mock API in `src/api/mockApi.js`.
Login accepts any non-empty email and password; choose a role from the welcome
page to preview its UI. Preview changes are local to the browser and do not
perform real payments or persist to a server.

To reconnect a hosted API later, add `VITE_API_BASE_URL` to the Vercel project's
Environment Variables, set it to the backend's HTTPS base URL, then redeploy.
The backend must allow requests from the deployed frontend origin and provide
the API routes used by the app.
