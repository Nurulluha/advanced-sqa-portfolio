const { test, expect } = require('@playwright/test');

// Test Case 1: Advanced API Validation (Backend QA)
test.describe('API Testing Suite', () => {
  test('should create and retrieve a new item via REST API', async ({ request }) => {
    // 1. Post a new item
    const newItem = await request.post('https://jsonplaceholder.typicode.com/posts', {
      data: {
        title: 'Automation Test Bug',
        body: 'E2E Validation Error Report',
        userId: 1,
      }
    });
    expect(newItem.status()).toBe(201); // Created
    const createdData = await newItem.json();
    expect(createdData.title).toBe('Automation Test Bug');

    // 2. Fetch it back (Get call validation)
    const response = await request.get('https://jsonplaceholder.typicode.com/posts/1');
    expect(response.status()).toBe(200);
    const data = await response.json();
    expect(data.id).toBe(1);
  });
});

// Test Case 2: End-to-End UI & State Validation (Frontend QA)
test.describe('UI Workflows & E2E Verification', () => {
  test('should log in, purchase item, and check order state on SauceDemo', async ({ page }) => {
    // 1. Visit App & Login
    await page.goto('https://www.saucedemo.com/');
    await page.fill('#user-name', 'standard_user');
    await page.fill('#password', 'secret_sauce');
    await page.click('#login-button');

    // Verify successful routing
    await expect(page).toHaveURL('https://www.saucedemo.com/inventory.html');
    
    // 2. State verification: Add item & verify badge count updates
    const badge = page.locator('.shopping_cart_badge');
    await expect(badge).not.toBeVisible();
    await page.click('[data-test="add-to-cart-sauce-labs-backpack"]');
    await expect(badge).toHaveText('1');

    // 3. Checkout Workflow & Assert Form Integrity
    await page.click('.shopping_cart_link');
    await page.click('[data-test="checkout"]');
    await page.fill('[data-test="firstName"]', 'Nurul');
    await page.fill('[data-test="lastName"]', 'Luha');
    await page.fill('[data-test="postalCode"]', '60200');
    await page.click('[data-test="continue"]');

    // Confirm final pricing summary page
    await expect(page.locator('.summary_total_label')).toContainText('$32.39');
    await page.click('[data-test="finish"]');

    // Assert final complete state is visible
    await expect(page.locator('.complete-header')).toHaveText('Thank you for your order!');
  });
});
