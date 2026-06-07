import { test, expect } from '../fixtures/test-base';

test.describe('ComboBox', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/uswds/combobox');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders the input with combobox role', async ({ page }) => {
    await expect(page.getByRole('combobox', { name: 'Fruit' })).toBeVisible();
  });

  test('list is hidden on initial render', async ({ page }) => {
    await expect(page.getByRole('listbox')).not.toBeVisible();
  });

  // -- Open / close ------------------------------------------------------------

  test('clicking the input opens the list', async ({ page, checkA11y }) => {
    await page.getByRole('combobox', { name: 'Fruit' }).click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await checkA11y();
  });

  test('toggle button opens the list', async ({ page }) => {
    await page.getByRole('button', { name: 'Toggle options list' }).click();
    await expect(page.getByRole('listbox')).toBeVisible();
  });

  test('Escape closes the list', async ({ page }) => {
    await page.getByRole('combobox', { name: 'Fruit' }).click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.press('Escape');
    await expect(page.getByRole('listbox')).not.toBeVisible();
  });

  test('Tab closes the list', async ({ page }) => {
    await page.getByRole('combobox', { name: 'Fruit' }).click();
    await expect(page.getByRole('listbox')).toBeVisible();
    await page.keyboard.press('Tab');
    await expect(page.getByRole('listbox')).not.toBeVisible();
  });

  // -- Keyboard navigation -----------------------------------------------------

  test('ArrowDown opens the list and highlights the first option', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await expect(page.getByRole('listbox')).toBeVisible();
    const focused = page.locator('.usa-combo-box__list-option--focused');
    await expect(focused).toBeVisible();
    await expect(focused).toHaveText('Apple');
  });

  test('ArrowDown moves highlight down through options', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    const focused = page.locator('.usa-combo-box__list-option--focused');
    await expect(focused).toHaveText('Cherry');
  });

  test('ArrowUp moves highlight up through options', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowUp');
    const focused = page.locator('.usa-combo-box__list-option--focused');
    await expect(focused).toHaveText('Banana');
  });

  test('ArrowUp does not move above the first option', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowUp');
    const focused = page.locator('.usa-combo-box__list-option--focused');
    await expect(focused).toHaveText('Apple');
  });

  test('Enter selects the highlighted option', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Enter');
    await expect(input).toHaveValue('Banana');
    await expect(page.locator('#selected-value')).toHaveText('banana:Banana');
    await expect(page.getByRole('listbox')).not.toBeVisible();
  });

  test('Home key moves highlight to first option', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('Home');
    const focused = page.locator('.usa-combo-box__list-option--focused');
    await expect(focused).toHaveText('Apple');
  });

  test('End key moves highlight to last option', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    await page.keyboard.press('End');
    const focused = page.locator('.usa-combo-box__list-option--focused');
    await expect(focused).toHaveText('Grape');
  });

  // -- Mouse selection ---------------------------------------------------------

  test('clicking an option selects it', async ({ page }) => {
    await page.getByRole('combobox', { name: 'Fruit' }).click();
    await page.getByRole('option', { name: 'Cherry' }).click();
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await expect(input).toHaveValue('Cherry');
    await expect(page.locator('#selected-value')).toHaveText('cherry:Cherry');
    await expect(page.getByRole('listbox')).not.toBeVisible();
  });

  // -- Filtering ---------------------------------------------------------------

  test('typing filters the option list', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.fill('ap');
    await expect(page.getByRole('listbox')).toBeVisible();
    const options = page.getByRole('option');
    await expect(options).toHaveCount(2);
  });

  test('typing with no match shows "No results found" live region', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.fill('zzz');
    await expect(page.locator('[role="status"]')).toHaveText('No results found');
  });

  // -- Clear button ------------------------------------------------------------

  test('clear button appears after selection and resets value', async ({ page }) => {
    await page.getByRole('combobox', { name: 'Fruit' }).click();
    await page.getByRole('option', { name: 'Fig' }).click();
    const clearBtn = page.getByRole('button', { name: 'Clear selection' });
    await expect(clearBtn).toBeVisible();
    await clearBtn.click();
    await expect(page.getByRole('combobox', { name: 'Fruit' })).toHaveValue('');
    await expect(page.locator('#selected-value')).toHaveText(':');
    await expect(clearBtn).not.toBeAttached();
  });

  // -- ARIA --------------------------------------------------------------------

  test('input has aria-expanded=false when list is closed', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await expect(input).toHaveAttribute('aria-expanded', 'false');
  });

  test('input has aria-expanded=true when list is open', async ({ page }) => {
    await page.getByRole('combobox', { name: 'Fruit' }).click();
    await expect(page.getByRole('combobox', { name: 'Fruit' })).toHaveAttribute(
      'aria-expanded', 'true'
    );
  });

  test('aria-activedescendant points to highlighted option', async ({ page }) => {
    const input = page.getByRole('combobox', { name: 'Fruit' });
    await input.focus();
    await page.keyboard.press('ArrowDown');
    const activeDescendant = await input.getAttribute('aria-activedescendant');
    expect(activeDescendant).toBeTruthy();
    const activeOption = page.locator(`#${activeDescendant}`);
    await expect(activeOption).toHaveText('Apple');
  });
});
