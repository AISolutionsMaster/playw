// global-setup.ts
import { chromium } from '@playwright/test';
import { authConfig } from './auth.config';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
dotenv.config();

async function globalSetup() {
  const authDir = path.join(process.cwd(), 'playwright/.auth');
  fs.mkdirSync(authDir, { recursive: true });

  const browser = await chromium.launch();

  for (const [key, { username, password, storageState }] of Object.entries(authConfig)) {
    const context = await browser.newContext();
    const page = await context.newPage();

    await page.goto(process.env.BASE_URL!);
    await page.fill('#txtusername', username);
    await page.fill('#txtpassword', password);
    await page.getByRole('button', { name: 'Login' }).click();

    await context.storageState({ path: storageState });
    console.log(`✅ Saved storage for ${key}: ${storageState}`);

    await context.close();
  }

  await browser.close();
}
export default globalSetup;
