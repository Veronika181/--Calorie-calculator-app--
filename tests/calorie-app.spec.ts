import { test, expect } from '@playwright/test';

test.describe('Úvodní stránka', () => {
  test('tlačítko otevře kalkulačku', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('button', { name: /otevřít kalkulačku/i }).click();
    await expect(page).toHaveURL(/kalkulacka\.html$/);
    await expect(page.getByRole('heading', { name: 'Kalkulačka živin' })).toBeVisible();
  });

  test('odkaz na odhad vede na zadání údajů', async ({ page }) => {
    await page.goto('/');
    await page.getByRole('link', { name: /odhadnout/i }).click();
    await expect(page).toHaveURL(/input\.html$/);
  });
});

test.describe('Kalkulačka živin', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/kalkulacka.html');
  });

  test('výchozí 2000 kcal a 30/40/30 dává správné gramy', async ({ page }) => {
    await expect(page.locator('#kcal')).toHaveValue('2000');
    // 2000 kcal: bílkoviny 30 % / 4 = 150 g, sacharidy 40 % / 4 = 200 g, tuky 30 % / 9 ≈ 67 g
    await expect(page.locator('#gP')).toHaveText('150 g');
    await expect(page.locator('#gS')).toHaveText('200 g');
    await expect(page.locator('#gT')).toHaveText('67 g');
  });

  test('změna kalorií přepočítá gramy', async ({ page }) => {
    await page.locator('#kcal').fill('2400');
    await expect(page.locator('#gP')).toHaveText('180 g');
    await expect(page.locator('#gS')).toHaveText('240 g');
    await expect(page.locator('#gT')).toHaveText('80 g');
  });

  test('předvolba nastaví poměr živin', async ({ page }) => {
    await page.getByRole('button', { name: 'Sportovní' }).click();
    await expect(page.locator('#pctP')).toHaveValue('20');
    await expect(page.locator('#pctS')).toHaveValue('55');
    await expect(page.locator('#pctT')).toHaveValue('25');
    await expect(page.getByRole('button', { name: 'Sportovní' })).toHaveClass(/active/);
  });

  test('procenta mimo 100 % ukážou chybu', async ({ page }) => {
    await page.locator('#pctP').fill('50');
    await expect(page.locator('#ratioError')).toContainText('mají dát 100 %');
  });

  test('kalorie mimo rozsah ukážou chybu', async ({ page }) => {
    await page.locator('#kcal').fill('500');
    await expect(page.locator('#kcalError')).toContainText('mezi 800 a 6 000 kcal');
  });

  test('počet jídel změní rozdělení', async ({ page }) => {
    await page.getByRole('button', { name: '3 jídla' }).click();
    await expect(page.locator('#mealRows tr')).toHaveCount(3);
    await page.getByRole('button', { name: '5 jídel' }).click();
    await expect(page.locator('#mealRows tr')).toHaveCount(5);
  });

  test('nastavení zůstane po obnovení stránky', async ({ page }) => {
    await page.locator('#kcal').fill('2400');
    await expect(page.locator('#gP')).toHaveText('180 g');
    await page.reload();
    await expect(page.locator('#kcal')).toHaveValue('2400');
  });
});

test.describe('Denní plán a kalkulačka', () => {
  test('bez spočítaných hodnot je převzetí vypnuté', async ({ page }) => {
    await page.goto('/my-planner.html');
    await expect(page.locator('#calc-info')).toContainText('Zatím nemáte nic spočítané');
    await expect(page.getByRole('button', { name: 'Převzít z kalkulačky' })).toBeDisabled();
    await expect(page.locator('#goal-kcal')).toHaveValue('');
  });

  test('cíle se samy vyplní z kalkulačky, i po jídlech', async ({ page }) => {
    await page.goto('/kalkulacka.html');
    await page.locator('#kcal').fill('2500');
    await page.getByRole('button', { name: '5 jídel' }).click();
    await expect(page.locator('#gP')).toHaveText('188 g');

    await page.goto('/my-planner.html');
    await expect(page.locator('#calc-info')).toContainText('2500 kcal');
    await expect(page.locator('#goal-kcal')).toHaveValue('2500');
    await expect(page.locator('#goal-protein')).toHaveValue('188');
    await expect(page.locator('#goal-carbs')).toHaveValue('250');
    await expect(page.locator('#goal-fat')).toHaveValue('83');
    // Obě svačiny (2 × 10 %) se sečtou do jedné.
    await expect(page.locator('#subtotal-svacina')).toContainText('Cíl z kalkulačky: 500 kcal');
    await expect(page.locator('#total-kcal-label')).toHaveText('0 / 2500 kcal');
  });

  test('tlačítko přepíše vlastní cíle hodnotami z kalkulačky', async ({ page }) => {
    await page.goto('/kalkulacka.html');
    await page.locator('#kcal').fill('2400');
    await expect(page.locator('#gP')).toHaveText('180 g');

    await page.goto('/my-planner.html');
    await page.locator('#goal-kcal').fill('1800');
    await page.getByRole('button', { name: 'Uložit cíle' }).click();
    await expect(page.locator('#total-kcal-label')).toHaveText('0 / 1800 kcal');

    await page.getByRole('button', { name: 'Převzít z kalkulačky' }).click();
    await expect(page.locator('#calc-msg')).toHaveText('Cíle převzaty a uloženy.');
    await expect(page.locator('#goal-kcal')).toHaveValue('2400');
    await expect(page.locator('#total-kcal-label')).toHaveText('0 / 2400 kcal');

    await page.reload();
    await expect(page.locator('#goal-kcal')).toHaveValue('2400');
  });
});
