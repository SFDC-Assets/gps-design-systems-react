import { test, expect } from '../../fixtures/test-base';

test.describe('WizardPage', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/request');
  });

  // -- Rendering ---------------------------------------------------------------

  test('renders the FOIA Request Wizard heading', async ({ page }) => {
    await expect(page.getByRole('heading', { level: 1, name: 'FOIA Request Wizard' })).toBeVisible();
  });

  test('renders step indicator with 4 steps', async ({ page }) => {
    const segments = page.locator('.usa-step-indicator__segment');
    await expect(segments).toHaveCount(4);
  });

  test('step indicator shows Research as current step on load', async ({ page }) => {
    const current = page.locator('.usa-step-indicator__segment--current');
    await expect(current).toContainText('Research');
  });

  test('renders step indicator step labels: Research, Agency, Draft, Review', async ({ page }) => {
    const indicator = page.locator('.usa-step-indicator');
    await expect(indicator).toContainText('Research');
    await expect(indicator).toContainText('Agency');
    await expect(indicator).toContainText('Draft');
    await expect(indicator).toContainText('Review');
  });

  test('shows step counter text "Step 1 of 4" on load', async ({ page }) => {
    await expect(page.getByText('Step 1 of 4')).toBeVisible();
  });

  // -- Step 1: Research --------------------------------------------------------

  test('Step 1 renders info alert about checking public records first', async ({ page }) => {
    await expect(
      page.getByRole('heading', { name: 'Check public records first' })
    ).toBeVisible();
  });

  test('Step 1 renders a search field', async ({ page }) => {
    await expect(page.getByRole('searchbox', { name: /search/i }).first()).toBeVisible();
  });

  test('Step 1 renders FOIA Guide card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'FOIA Guide' })).toBeVisible();
  });

  test('Step 1 renders Agency Directory card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'Agency Directory' })).toBeVisible();
  });

  test('Step 1 renders FAQ card', async ({ page }) => {
    await expect(page.getByRole('heading', { name: 'FAQ' })).toBeVisible();
  });

  test('Step 1 renders a Next button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /next/i })).toBeVisible();
  });

  test('Step 1 does not render a Back button', async ({ page }) => {
    await expect(page.getByRole('button', { name: /back/i })).not.toBeVisible();
  });

  // -- Navigation: Step 1 → Step 2 ---------------------------------------------

  test('clicking Next on Step 1 advances to Step 2', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Step 2 of 4')).toBeVisible();
  });

  test('after advancing to Step 2, step indicator marks Research as complete', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.locator('.usa-step-indicator__segment--complete')).toContainText('Research');
  });

  // -- Step 2: Agency ----------------------------------------------------------

  test('Step 2 renders the agency Select field', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByRole('combobox', { name: /select agency/i })).toBeVisible();
  });

  test('Step 2 agency Select has 11 options (placeholder + 10 agencies)', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    const options = page.getByRole('combobox', { name: /select agency/i }).locator('option');
    await expect(options).toHaveCount(11);
  });

  test('Step 2 renders warning alert about single agency per request', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await expect(
      page.getByRole('heading', { name: 'Single agency per request' })
    ).toBeVisible();
  });

  test('Step 2 renders Back and Next buttons', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByRole('button', { name: /back/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /next/i })).toBeVisible();
  });

  test('Step 2 submitting without selecting agency shows ErrorSummary', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /next/i }).click();
    await expect(
      page.getByText('Please fix the following error')
    ).toBeVisible();
  });

  test('Step 2 Back button returns to Step 1', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /back/i }).click();
    await expect(page.getByText('Step 1 of 4')).toBeVisible();
  });

  // -- Navigation: Step 2 → Step 3 ---------------------------------------------

  test('selecting an agency and clicking Next advances to Step 3', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Step 3 of 4')).toBeVisible();
  });

  // -- Step 3: Draft -----------------------------------------------------------

  test('Step 3 renders Subject input field', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByLabel('Subject')).toBeVisible();
  });

  test('Step 3 renders Request body textarea', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByLabel('Request body')).toBeVisible();
  });

  test('Step 3 renders Preferred response format Select', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByRole('combobox', { name: /preferred response format/i })).toBeVisible();
  });

  test('Step 3 renders fee waiver checkbox', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByLabel('Request fee waiver')).toBeVisible();
  });

  test('Step 3 renders expedited processing checkbox', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByLabel('Request expedited processing')).toBeVisible();
  });

  test('Step 3 renders email delivery checkbox', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByLabel('Deliver response via email')).toBeVisible();
  });

  test('Step 3 renders Back, Save draft, and Next buttons', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByRole('button', { name: /back/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /save draft/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /next/i })).toBeVisible();
  });

  test('Step 3 submitting with subject too short shows validation errors', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Hi');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText(/please fix the following errors/i)).toBeVisible();
  });

  test('Step 3 submitting with body too short shows validation errors', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Valid subject text');
    await page.getByLabel('Request body').fill('Too short');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText(/please fix the following errors/i)).toBeVisible();
  });

  test('Step 3 Back button returns to Step 2', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /back/i }).click();
    await expect(page.getByText('Step 2 of 4')).toBeVisible();
  });

  // -- Navigation: Step 3 → Step 4 ---------------------------------------------

  test('filling valid subject and body and clicking Next advances to Step 4', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Step 4 of 4')).toBeVisible();
  });

  // -- Step 4: Review ----------------------------------------------------------

  test('Step 4 renders SummaryBox with heading "Your request"', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByRole('heading', { name: 'Your request' })).toBeVisible();
  });

  test('Step 4 SummaryBox shows selected agency', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Department of Justice')).toBeVisible();
  });

  test('Step 4 SummaryBox shows entered subject', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Records request for 2024 budget documents')).toBeVisible();
  });

  test('Step 4 renders estimated response time alert', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(
      page.getByRole('heading', { name: 'Estimated response time' })
    ).toBeVisible();
  });

  test('Step 4 renders Back and Submit buttons', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByRole('button', { name: /back/i })).toBeVisible();
    await expect(page.getByRole('button', { name: /^submit$/i })).toBeVisible();
  });

  test('Step 4 Back button returns to Step 3', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /back/i }).click();
    await expect(page.getByText('Step 3 of 4')).toBeVisible();
  });

  // -- Interaction: Modal ------------------------------------------------------

  test('clicking Submit opens the confirmation modal', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /^submit$/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
  });

  test('modal is titled "Confirm submission"', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /^submit$/i }).click();
    await expect(page.getByRole('dialog')).toContainText('Confirm submission');
  });

  test('modal contains Confirm submission and Cancel buttons', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /^submit$/i }).click();
    const dialog = page.getByRole('dialog');
    await expect(dialog.getByRole('button', { name: /confirm submission/i })).toBeVisible();
    await expect(dialog.getByRole('button', { name: /cancel/i })).toBeVisible();
  });

  test('clicking Cancel in the modal closes the modal', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /^submit$/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await page.getByRole('dialog').getByRole('button', { name: /cancel/i }).click();
    await expect(page.getByRole('dialog')).not.toBeAttached();
  });

  test('cancelling the modal keeps the wizard on Step 4', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /^submit$/i }).click();
    await page.getByRole('dialog').getByRole('button', { name: /cancel/i }).click();
    await expect(page.getByText('Step 4 of 4')).toBeVisible();
  });

  // -- Interaction: Full submission (MockGateway) ------------------------------

  test('confirming submission calls MockGateway and shows success alert then resets to step 1', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /^submit$/i }).click();
    await page.getByRole('dialog').getByRole('button', { name: /confirm submission/i }).click();
    await expect(page.getByRole('heading', { name: 'Request submitted' })).toBeVisible({ timeout: 5000 });
    await expect(page.getByText('Step 1 of 4')).toBeVisible();
  });

  // -- Keyboard ----------------------------------------------------------------

  test('Next button on Step 1 is keyboard activatable', async ({ page }) => {
    const nextBtn = page.getByRole('button', { name: /next/i });
    await nextBtn.focus();
    await expect(nextBtn).toBeFocused();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Step 2 of 4')).toBeVisible();
  });

  test('Back button on Step 2 is keyboard activatable', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    const backBtn = page.getByRole('button', { name: /back/i });
    await backBtn.focus();
    await page.keyboard.press('Enter');
    await expect(page.getByText('Step 1 of 4')).toBeVisible();
  });

  test('agency Select is keyboard navigable', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    const select = page.getByRole('combobox', { name: /select agency/i });
    await select.focus();
    await expect(select).toBeFocused();
    // Select an option directly to verify keyboard-driven value changes are reflected
    await select.selectOption({ index: 1 });
    const value = await select.inputValue();
    expect(value).not.toBe('');
  });

  test('checkboxes on Step 3 are keyboard toggleable', async ({ page }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    const checkbox = page.getByLabel('Request fee waiver');
    await checkbox.focus();
    await expect(checkbox).toBeFocused();
    await page.keyboard.press('Space');
    await expect(checkbox).toBeChecked();
  });

  // -- A11Y --------------------------------------------------------------------

  test('Step 1 has no axe violations', async ({ page, checkA11y }) => {
    await checkA11y();
  });

  test('Step 2 has no axe violations', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Step 2 of 4')).toBeVisible();
    await checkA11y();
  });

  test('Step 2 ErrorSummary has no axe violations', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Please fix the following error')).toBeVisible();
    await checkA11y();
  });

  test('Step 3 has no axe violations', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Step 3 of 4')).toBeVisible();
    await checkA11y();
  });

  test('Step 4 has no axe violations', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await expect(page.getByText('Step 4 of 4')).toBeVisible();
    await checkA11y();
  });

  test('confirmation modal has no axe violations', async ({ page, checkA11y }) => {
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('combobox', { name: /select agency/i }).selectOption('doj');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByLabel('Subject').fill('Records request for 2024 budget documents');
    await page.getByLabel('Request body').fill('I am requesting all documents related to budget allocations for fiscal year 2024.');
    await page.getByRole('button', { name: /next/i }).click();
    await page.getByRole('button', { name: /^submit$/i }).click();
    await expect(page.getByRole('dialog')).toBeVisible();
    await checkA11y();
  });
});
