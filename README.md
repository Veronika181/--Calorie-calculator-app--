# CalorieTracker – kalkulačka živin

Webová aplikace, která z cíle, který si sama zadáš (denní kalorie a poměr bílkovin, sacharidů a tuků), spočítá, kolik čeho sníst. K tomu nabízí recepty, denní plán jídel a měsíční přehled.

**Živá verze:** https://veronika181.github.io/--Calorie-calculator-app--/

## Co aplikace umí

- **Kalkulačka živin** (`kalkulacka.html`): z denních kalorií a poměru B/S/T spočítá gramy živin a porce.
- **Volitelný odhad podle těla** (`input.html` → `advanced.html` → `result.html`): pokud cíl neznáš, odhadne denní příjem podle věku, výšky, váhy a aktivity.
- **Moje recepty** (`my-recipes.html`): vlastní recepty s přepočtem živin.
- **Denní plán** (`my-planner.html`) a **měsíční přehled** (`my-calendar.html`).
- **Profil a nastavení**: přihlášení, registrace, cíle a oznámení.
- Světlý a tmavý režim, česky.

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

## Testy

Testy jsou v Playwrightu ve složce `tests/`:

- `calorie-app.spec.ts`: úvodní stránka a kalkulačka (výpočet gramů, předvolby, chybové hlášky, počet jídel, uložení nastavení). Běží v desktopovém Chromu i v mobilním zobrazení.
- `click-smoke.spec.ts`: projde všechny HTML stránky a proklikne jejich tlačítka a odkazy.

```
npm ci
npx playwright install chromium
npm test
```

Testy si samy spustí lokální server (`tests/server.mjs`). Na GitHubu běží při každém pushi a pull requestu (`.github/workflows/playwright.yml`).

## Nasazení

Při pushi do `master` web nasadí na GitHub Pages workflow `.github/workflows/static.yml`. Testy spouští `.github/workflows/playwright.yml`.

## Technologie

HTML, CSS, JavaScript (bez frameworku), GitHub Pages, GitHub Actions, Playwright.
