# CalorieTracker – kalkulačka živin

[![Playwright testy](https://github.com/Veronika181/--Calorie-calculator-app--/actions/workflows/playwright.yml/badge.svg)](https://github.com/Veronika181/--Calorie-calculator-app--/actions/workflows/playwright.yml)

Webová aplikace, která z cíle, který si sama zadáš (denní kalorie a poměr bílkovin, sacharidů a tuků), spočítá, kolik čeho sníst. K tomu nabízí recepty, denní plán jídel a měsíční přehled.

**Živá verze:** https://veronika181.github.io/--Calorie-calculator-app--/

## Co aplikace umí

- **Kalkulačka živin** (`kalkulacka.html`): z denních kalorií a poměru B/S/T spočítá gramy živin a porce. Výsledek s kruhovým grafem je vidět hned vedle nastavení.
- **Volitelný odhad podle těla** (`input.html` → `advanced.html` → `result.html`): pokud cíl neznáš, odhadne denní příjem podle věku, výšky, váhy a aktivity.
- **Moje recepty** (`my-recipes.html`): vlastní recepty s přepočtem živin.
- **Denní plán** (`my-planner.html`): nahoře kolik dnes zbývá, jídla na kartách, přepínání dnů šipkami. **Měsíční přehled** (`my-calendar.html`).
- **Nákupní seznam** (`nakup.html`): z cílů kalkulačky sestaví jídelníček na 1–7 dní, spočítá makra a kolik čeho koupit. Položky jde odškrtávat jako „v košíku“ a tlačítko „Otevřít další na Rohlíku“ otevře hledání další položky. (Vkládat přímo do košíku Rohlík neumožňuje.)
- **Navigace** (`nav.js`): na počítači postranní menu, na mobilu spodní lišta se 4 hlavními stránkami a tlačítkem Více.
- **Tmavý režim**: přepínač v menu, volba se uloží v prohlížeči (`localStorage` klíč `appTheme`).
- Celé česky.

## Ukládání dat

Data se ukládají v prohlížeči. Recepty a plán lze volitelně synchronizovat do GitHub repozitáře přes osobní token:

- Token se drží jen v `sessionStorage`, takže po zavření záložky zmizí a nikam jinam se neposílá.
- Používej **fine-grained token** s přístupem jen k jednomu repozitáři a jen s oprávněním *Contents: Read and write*.

## Spuštění u sebe

Jde o čisté HTML, CSS a JavaScript bez sestavování:

```
python -m http.server 8000
```

Pak otevři http://localhost:8000.

## Testovací strategie

**Co je nejdůležitější:** kalkulačka musí počítat správně, protože z ní berou hodnoty ostatní stránky (Jídelníček, Recepty, Denní plán). Proto má nejvíc testů výpočet a předávání hodnot dál.

| Oblast | Co se ověřuje | Soubor |
| --- | --- | --- |
| Výpočty | gramy živin z kcal a poměru (1 g B/S = 4 kcal, 1 g T = 9 kcal), předvolby, rozdělení do 3–5 jídel | `calorie-app.spec.ts` |
| Validace | kcal mimo 800–6 000, poměr, který nedává 100 % | `calorie-app.spec.ts` |
| Ukládání | nastavení zůstane po obnovení stránky | `calorie-app.spec.ts` |
| Propojení stránek | Denní plán převezme cíle z kalkulačky, i cíle po jídlech | `calorie-app.spec.ts` |
| Přístupnost | 11 stránek podle WCAG 2.1 A/AA (axe-core), včetně kontrastu barev; 9 z nich i v tmavém režimu | `pristupnost.spec.ts` |
| Nákupní seznam | jídelníček sedí na cíl (±5 %), odkazy na Rohlik.cz, odškrtnutí košíku se uloží, „Otevřít další“ otevře hledání (Rohlík se v testu podvrhne) | `nakup.spec.ts` |
| Smoke test | každá HTML stránka se načte a její tlačítka a odkazy jdou proklikat | `click-smoke.spec.ts` |

**Kde testy běží:** desktopový Chrome a mobilní zobrazení (Pixel 7, bez smoke testu). Na GitHubu při každém pushi a pull requestu (`.github/workflows/playwright.yml`).

**Zásady:**
- Lokátory podle role a popisku (`getByRole`), jako je vidí uživatel a čtečka obrazovky; ID jen u vypočtených hodnot.
- Každý test začíná s prázdným `localStorage`, takže na sobě testy nezávisí.
- Očekávané hodnoty jsou spočítané ručně a v testu je u nich vzorec.

**Co se netestuje:** synchronizace s GitHubem (potřebuje skutečný token) a vizuální podoba stránek (kontroluje se ručně v náhledu na počítači i v mobilním zobrazení).

### Spuštění testů

```
npm ci
npx playwright install chromium
npm test
```

Testy si samy spustí lokální server (`tests/server.mjs`).

## Nasazení

Při pushi do `master` web nasadí na GitHub Pages workflow `.github/workflows/static.yml`. Testy spouští `.github/workflows/playwright.yml`.

## Technologie

HTML, CSS, JavaScript (bez frameworku), GitHub Pages, GitHub Actions, Playwright.
