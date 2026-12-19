# Verification

From the repository root after `npm ci`, run the following commands.

```sh
npm run typecheck
npm test
npm run build
npx playwright install chromium
npm run test:integration
```

Set `CHROME_BIN` to a local Chrome executable to skip the browser download. Playwright serves the production build on loopback port 4189, disables GPU acceleration and uses a simulated camera. The suite covers capture, drawing, training in both modes, repeated export, prediction and weight restoration, and further training. Real cameras and GPU backends require separate checks.
