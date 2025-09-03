// Write a test that:
// Navigates to https://the-internet.herokuapp.com/login
// Types a wrong username and password
// Submits the form
// Asserts that the flash message contains "Your username is invalid!"

import {test, expect} from '@playwright/test';

test('test3', async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded',  timeout: 30000 });

    await page.locator('#username').fill('abcd')
    await page.locator('#password').fill('1234')

    await page.locator("button[type='submit']").click();

    await expect(page.locator('#flash')).toContainText('Your username is invalid!')


})