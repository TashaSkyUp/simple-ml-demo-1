# Local setup

Use Node.js 22.12 or newer in the 22 series and npm. From the project root run `npm ci`, then `npm run dev` and open the local URL printed by Vite, including the project path. No API key or camera is required. Camera access needs permission and a secure context such as localhost.

Run `npm run build` followed by `npm run preview` for a local production preview. The default base path is `/simple-ml-demo-1/`. Set `VITE_BASE_URL` at build time to change it. Keep secrets out of browser builds.

For a saved example, load [the synthetic camera session](example_session_with_weights.json) with **Load Session**. It exercises the file format and contains no real photos.
