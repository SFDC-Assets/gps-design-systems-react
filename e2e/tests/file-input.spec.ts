import { test, expect } from '../fixtures/test-base';

test.describe('FileInput', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/file-input');
  });

  // -- Rendering ---------------------------------------------------------------

  test('@uswds file input wrapper has usa-file-input class', async ({ page }) => {
    await expect(page.locator('.usa-file-input').first()).toBeVisible();
  });

  test('@uswds input has type="file"', async ({ page }) => {
    const input = page.locator('.usa-file-input__input').first();
    await expect(input).toHaveAttribute('type', 'file');
  });

  test('label is associated with input', async ({ page }) => {
    const input = page.locator('.usa-file-input__input').first();
    const inputId = await input.getAttribute('id');
    const label = page.locator(`label[for="${inputId}"]`);
    await expect(label).toBeAttached();
  });

  test('@uswds drag zone area is present', async ({ page }) => {
    await expect(page.locator('.usa-file-input__target').first()).toBeVisible();
  });

  // -- Interaction -------------------------------------------------------------

  test('selecting a file updates the file name display', async ({ page }) => {
    const input = page.locator('.usa-file-input__input').first();
    await input.setInputFiles({
      name: 'test-file.pdf',
      mimeType: 'application/pdf',
      buffer: Buffer.from('fake content'),
    });
    await expect(page.locator('[data-testid="result"]')).toContainText('test-file.pdf');
  });

  test('multiple file input accepts multiple files', async ({ page }) => {
    const section = page.locator('section[aria-label="Multiple files"]');
    const input = section.locator('.usa-file-input__input');
    await input.setInputFiles([
      { name: 'file1.txt', mimeType: 'text/plain', buffer: Buffer.from('a') },
      { name: 'file2.txt', mimeType: 'text/plain', buffer: Buffer.from('b') },
    ]);
    await expect(page.locator('[data-testid="result"]')).toContainText('file1.txt');
    await expect(page.locator('[data-testid="result"]')).toContainText('file2.txt');
  });

  // -- Disabled state ----------------------------------------------------------

  test('disabled file input has disabled attribute', async ({ page, checkA11y }) => {
    const section = page.locator('section[aria-label="Disabled file input"]');
    const input = section.locator('.usa-file-input__input');
    await expect(input).toBeDisabled();
    await checkA11y();
  });

  // -- Accept attribute --------------------------------------------------------

  test('accept attribute limits file types', async ({ page }) => {
    const section = page.locator('section[aria-label="Image only"]');
    const input = section.locator('.usa-file-input__input');
    const accept = await input.getAttribute('accept');
    expect(accept).toContain('image');
  });
});
