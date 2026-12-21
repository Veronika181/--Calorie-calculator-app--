import { test, expect } from '@playwright/test';

test.describe('Nákupní seznam', () => {
  test('jídelníček sedí na cíl z kalkulačky a seznam má odkazy na Rohlík', async ({ page }) => {
    // Nastavíme cíle v kalkulačce: 2000 kcal, 30/40/30 → B 150 g, S 200 g, T 67 g
    await page.goto('/kalkulacka.html');
    await expect(page.locator('#gP')).toHaveText('150 g');

    await page.goto('/nakup.html');
    await page.getByLabel('Počet dní').selectOption('3');

    // Průměr jídelníčku do ±5 % od cíle (2000 kcal ± 100)
    const kcal = Number((await page.locator('#avgKcal').innerText()).replace(/\s/g, ''));
    expect(kcal).toBeGreaterThanOrEqual(1900);
    expect(kcal).toBeLessThanOrEqual(2100);
    const protein = parseInt(await page.locator('#avgP').innerText(), 10);
    expect(Math.abs(protein - 150)).toBeLessThanOrEqual(8);

    await expect(page.locator('details.day')).toHaveCount(3);

    const link = page.getByRole('link', { name: /kuřecí prsa na rohlíku/i });
    await expect(link).toHaveAttribute('href', /^https:\/\/www\.rohlik\.cz\/hledat\?q=.+&companyId=1$/);
  });

  test('bez nastavených cílů ukáže odkaz na kalkulačku', async ({ page }) => {
    await page.goto('/nakup.html');
    await expect(page.getByRole('link', { name: 'Nastavit cíle v kalkulačce' })).toBeVisible();
  });
});
