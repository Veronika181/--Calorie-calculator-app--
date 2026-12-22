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

  test('odškrtnutí položky se uloží a „Otevřít další“ otevře hledání na Rohlíku', async ({ page, context }) => {
    // Rohlík se v testu nenačítá doopravdy.
    await context.route('https://www.rohlik.cz/**', (route) => route.fulfill({ body: 'ok' }));
    await page.goto('/nakup.html');

    const progress = page.locator('#shop-progress');
    const total = await page.locator('#shop tbody tr').count();
    await expect(progress).toHaveText(`V košíku 0 z ${total}.`);

    await page.getByLabel('Kuřecí prsa je v košíku').check();
    await expect(progress).toHaveText(`V košíku 1 z ${total}.`);
    await page.reload();
    await expect(page.getByLabel('Kuřecí prsa je v košíku')).toBeChecked();

    const popupPromise = page.waitForEvent('popup');
    await page.getByRole('button', { name: 'Otevřít další na Rohlíku' }).click();
    const popup = await popupPromise;
    expect(popup.url()).toMatch(/^https:\/\/www\.rohlik\.cz\/hledat\?q=/);
    await expect(page.locator('#copy-status')).toContainText('Otevřeno:');
  });
});
