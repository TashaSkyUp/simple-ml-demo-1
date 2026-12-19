import { defineConfig } from '@playwright/test';
export default defineConfig({
  testDir: './tests/e2e', workers: 1,
  webServer: {command:'npm run preview -- --host 127.0.0.1 --port 4189 --strictPort',port:4189},
  use: {
    baseURL:'http://127.0.0.1:4189/simple-ml-demo-1/',
    launchOptions:{executablePath:process.env.CHROME_BIN,
      args:['--disable-gpu','--disable-webgl','--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream']},
  },
});
