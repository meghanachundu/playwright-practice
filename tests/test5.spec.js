// Create an array of two invalid login attempts and loop over them
//  in a test so that each attempt is executed and checked.

import {test, expect} from '@playwright/test';

let user = [{
    username : 'abcd', password: '1234'
}, {
    username: 'abc', password: '123'
}]

user.forEach(({username, password}, index) => {
    test(`test for ${index+1} of user = ${username}`, async({page}) => {
    await page.goto('https://the-internet.herokuapp.com/login', { waitUntil: 'domcontentloaded',  timeout: 30000 });

    await page.locator('#username').fill(username)
    await page.locator('#password').fill(password)

    await page.locator("button[type='submit']").click();

    await expect(page.locator('#flash')).toContainText('Your username is invalid!')
})
})