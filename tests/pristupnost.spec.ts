import { test, expect } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

// Hlavní stránky aplikace – kontrola přístupnosti podle WCAG 2.1 A a AA.
const STRANKY = [
  { nazev: 'Úvod', url: '/' },
  { nazev: 'Kalkulačka', url: '/kalkulacka.html' },
  { nazev: 'Odhad podle těla', url: '/input.html' },
  { nazev: 'Jídelníček', url: '/menu.html' },
  { nazev: 'Recepty', url: '/recipe.html' },
  { nazev: 'Denní plán', url: '/my-planner.html' },
  { nazev: 'Nákupní seznam', url: '/nakup.html' },
  { nazev: 'Vybrat jídlo', url: '/choosemeal.html' },
  { nazev: 'Přidat jídlo', url: '/addfood.html' },
  { nazev: 'Moje recepty', url: '/my-recipes.html' },
  { nazev: 'Kalendář', url: '/my-calendar.html' },
];

// Stránky s přepínačem tmavého režimu se kontrolují i v tmavém režimu.
const TMAVE = STRANKY.filter((s) => !['/', '/input.html'].includes(s.url));

const pripady = [
  ...STRANKY.map((s) => ({ ...s, tmavy: false })),
  ...TMAVE.map((s) => ({ ...s, tmavy: true })),
];

for (const { nazev, url, tmavy } of pripady) {
  test(`přístupnost: ${nazev}${tmavy ? ' (tmavý režim)' : ''}`, async ({ page }) => {
    if (tmavy) await page.addInitScript(() => localStorage.setItem('appTheme', 'dark'));
    await page.goto(url);
    // Počkat na doběhnutí úvodních animací (fade-in), jinak axe měří poloprůhledné prvky.
    await page.evaluate(() => Promise.all(document.getAnimations().map((a) => a.finished)));
    const vysledek = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa'])
      .analyze();
    const chyby = vysledek.violations.map(
      (v) => `${v.id} (${v.impact}): ${v.help} – ${v.nodes.map((n) => n.target.join(' ')).join(', ')}`
    );
    expect(chyby, chyby.join('\n')).toEqual([]);
  });
}
