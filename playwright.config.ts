
import { defineConfig, devices } from '@playwright/test';
import { defineBddConfig, cucumberReporter } from 'playwright-bdd';

export default defineConfig({
  reporter: [
    cucumberReporter('html', {
      outputFile: 'cucumber-report/index.html',
      externalAttachments: true,
    }),
    ['html', { open: 'never' }],
  ],
  use: {
    screenshot: 'on',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'BDD',
      testDir: defineBddConfig({
        features: 'features/*.feature',
        steps: ['steps/*.ts', 'steps/hooks/*.ts'],
      }),
    },
    {
      name: 'Spec',
      testDir: 'html',
      use: { ...devices['Desktop Edge'], channel: 'msedge' },
    },
  ],
  globalSetup: './global-setup.ts',
  timeout: 18 * 60 * 1000,
  fullyParallel: true,
});
