// Write a Playwright test that goes to https://playwright.dev/ and checks if the page title contains "Playwright"

import { test, expect} from '@playwright/test';

test('check title', async({page}) => {

    await page.goto('https://playwright.dev/');

    await expect(page).toHaveTitle(/Playwright/)
})