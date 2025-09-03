// Create a LoginPage class with methods:
// goto()
// login(username, password)
// assertLoginSuccess()
// assertLoginFailure()
// Then write one test that calls login() with valid credentials and one with invalid credentials.

import { expect, test } from "@playwright/test";
import { Homepage } from "../pages/loginpage";

const users = [
  { username: "abcd", password: "1234", expected: "failure" },
  {
    username: "tomsmith",
    password: "SuperSecretPassword!",
    expected: "success",
  },
];

users.forEach(({ username, password }, index) => {
  test(`${index + 1} for user- ${username}`, async ({ page }) => {
    const homepage = new Homepage(page);
    await homepage.goto();

    await homepage.login(username, password);

    if (expected === "success") {
      await homepage.assertLoginSuccess();
    } else {
      await homepage.assertLoginFailure();
    }
  });
});
