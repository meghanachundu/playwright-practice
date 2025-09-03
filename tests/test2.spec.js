// Write a test that clicks the "Get started" link and verifies that the URL contains /docs.

import{test, expect} from '@playwright/test';

test('test2', async({page}) => {

    await page.goto('https://playwright.dev/');

    await page.locator('.getStarted_Sjon').click();

    await expect(page).toHaveURL(/.*docs/)

})