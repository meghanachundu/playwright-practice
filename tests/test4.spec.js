// Write a test that handles a JavaScript alert at
// https://the-internet.herokuapp.com/javascript_alerts
// → Accept the alert and assert that the result text is "You successfully clicked an alert".

import { test, expect } from '@playwright/test';

test('test4', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

    const btn = page.getByRole('button',  { name: "Click for JS Alert" }).click();

    page.once('dialog', async (dialog) =>{
        await dialog.accept();
    })

    await expect(page.locator('#result')).toContainText('You successfully clicked an alert')
})