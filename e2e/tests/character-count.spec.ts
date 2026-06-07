import { test, expect } from '../fixtures/test-base';

test.describe('CharacterCount', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/character-count');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders the labelled input', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Short bio' })).toBeVisible();
  });

  test('renders the labelled textarea', async ({ page }) => {
    await expect(page.getByRole('textbox', { name: 'Long bio' })).toBeVisible();
  });

  // -- USWDS structural conformance --------------------------------------------

  test('@uswds usa-form-group is a descendant of usa-character-count', async ({ page }) => {
    const charCount = page.locator('.usa-character-count').first();
    await expect(charCount.locator('.usa-form-group')).toBeAttached();
  });

  test('@uswds input field carries usa-character-count__field class', async ({ page }) => {
    const charCount = page.locator('.usa-character-count').first();
    await expect(charCount.locator('.usa-character-count__field')).toBeAttached();
  });

  test('@uswds status message carries usa-character-count__message class', async ({ page }) => {
    const charCount = page.locator('.usa-character-count').first();
    await expect(charCount.locator('.usa-character-count__message')).toBeAttached();
  });

  test('@uswds textarea variant: usa-form-group inside usa-character-count', async ({ page }) => {
    const charCounts = page.locator('.usa-character-count');
    const textareaCount = charCounts.nth(1);
    await expect(textareaCount.locator('.usa-form-group')).toBeAttached();
    await expect(textareaCount.locator('.usa-character-count__field')).toBeAttached();
  });

  // -- Initial status message --------------------------------------------------

  test('@uswds initial status message is instructional', async ({ page }) => {
    await expect(
      page.locator('.usa-character-count__message').first()
    ).toHaveText('You can enter up to 25 characters');
  });

  // -- Counter updates ---------------------------------------------------------

  test('counter decrements as user types', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Short bio' });
    await input.fill('Hello');
    await expect(
      page.locator('.usa-character-count__message').first()
    ).toContainText('20 characters remaining');
  });

  test('counter shows over-limit text when value exceeds maxLength', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Short bio' });
    await input.fill('This string is way too long for the limit');
    await expect(
      page.locator('.usa-character-count__message').first()
    ).toContainText('over limit');
  });

  // -- Accessibility -----------------------------------------------------------

  test('status message has aria-live="polite"', async ({ page, checkA11y }) => {
    await expect(
      page.locator('.usa-character-count__message--sr-only').first()
    ).toHaveAttribute('aria-live', 'polite');
    await checkA11y();
  });

  test('input is described by the status message', async ({ page }) => {
    const input = page.getByRole('textbox', { name: 'Short bio' });
    const describedBy = await input.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    const statusId = await page
      .locator('.usa-character-count__message--sr-only').first()
      .getAttribute('id');
    expect(describedBy).toContain(statusId);
  });
});
