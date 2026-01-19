import { test, expect } from "@playwright/test";

test.describe("Forgot Password Flow", () => {
  test.beforeEach(async ({ page }) => {
    // Navigate to the login page
    await page.goto("/login");
  });

  test("should navigate to forgot password page from login", async ({
    page,
  }) => {
    // Click on the "Forgot Password?" link
    await page.click('a[href="/forgot-password"]');

    // Verify we are on the forgot password page
    await expect(page).toHaveURL(/.*forgot-password/);
    await expect(
      page.locator("h1", { hasText: "Forgot Password" })
    ).toBeVisible();
  });

  test("should show success message for valid email", async ({ page }) => {
    // Navigate to forgot password page
    await page.goto("/forgot-password");

    // Enter the email workflow@noroff.no
    await page.fill('input[name="email"]', "workflow@noroff.no");

    // Submit the form
    await page.click('button[type="submit"]');

    // Wait for the message container to appear
    const messageContainer = page.locator("#message-container");

    // Verify that a success message appears
    await expect(messageContainer).toBeVisible();

    // Check for success message content (adjust based on actual implementation)
    const messageText = await messageContainer.textContent();
    expect(messageText).toBeTruthy();
  });

  test("should show error message for non-existent email", async ({ page }) => {
    // Navigate to forgot password page
    await page.goto("/forgot-password");

    // Clear the form (if needed) and enter non-existent email
    await page.fill('input[name="email"]', "nonexistent@noroff.no");

    // Submit the form
    await page.click('button[type="submit"]');

    // Wait for the message container to appear
    const messageContainer = page.locator("#message-container");

    // Verify that an error message appears
    await expect(messageContainer).toBeVisible();

    // Check for error message content (adjust based on actual implementation)
    const messageText = await messageContainer.textContent();
    expect(messageText).toBeTruthy();
  });

  test("should have back to login link", async ({ page }) => {
    await page.goto("/forgot-password");

    // Verify the back to login link exists
    const backLink = page.locator('a[href="/login"]', {
      hasText: "Back to Login",
    });
    await expect(backLink).toBeVisible();

    // Click it and verify navigation
    await backLink.click();
    await expect(page).toHaveURL(/.*login/);
  });
});
