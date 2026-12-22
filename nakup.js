// Nákupní seznam: z cílů kalkulačky sestaví jídelníček na 1–7 dní,
// spočítá makra a kolik čeho koupit. U položek je odkaz na hledání na Rohlik.cz.

// Hodnoty na 100 g syrové/suché potraviny. pack = orientační balení v g,
// piece = váha 1 ks (u zboží, které se kupuje na kusy).
const FOODS = {
    jogurt:    { name: 'Řecký jogurt bílý', q: 'řecký jogurt bílý', kcal: 59, p: 10, s: 4, t: 0.4, pack: 400 },
    skyr:      { name: 'Skyr bílý', q: 'skyr bílý', kcal: 63, p: 11, s: 4, t: 0.2, pack: 400 },
    tvaroh:    { name: 'Tvaroh polotučný', q: 'tvaroh polotučný', kcal: 100, p: 12, s: 3.5, t: 4.5, pack: 250 },
    cottage:   { name: 'Cottage sýr', q: 'cottage', kcal: 98, p: 11, s: 3, t: 4.5, pack: 180 },
    kure:      { name: 'Kuřecí prsa', q: 'kuřecí prsní řízky', kcal: 110, p: 23, s: 0, t: 1.5, pack: 500 },
    kruta:     { name: 'Krůtí prsa', q: 'krůtí prsa', kcal: 107, p: 24, s: 0, t: 1, pack: 500 },
    hovezi:    { name: 'Libové hovězí (zadní)', q: 'hovězí zadní', kcal: 130, p: 21, s: 0, t: 5, pack: 500 },
    losos:     { name: 'Losos filet', q: 'losos filet', kcal: 208, p: 20, s: 0, t: 13, pack: 250 },
    treska:    { name: 'Treska filet', q: 'treska filety', kcal: 82, p: 18, s: 0, t: 0.7, pack: 400 },
    tunak:     { name: 'Tuňák ve vlastní šťávě', q: 'tuňák ve vlastní šťávě', kcal: 116, p: 26, s: 0, t: 1, pack: 112 },
    vlocky:    { name: 'Ovesné vločky', q: 'ovesné vločky', kcal: 370, p: 13, s: 60, t: 7, pack: 500 },
    ryze:      { name: 'Rýže basmati (suchá)', q: 'rýže basmati', kcal: 350, p: 7.5, s: 78, t: 0.6, pack: 1000 },
    testoviny: { name: 'Celozrnné těstoviny (suché)', q: 'celozrnné těstoviny', kcal: 350, p: 13, s: 65, t: 2.5, pack: 500 },
    brambory:  { name: 'Brambory', q: 'brambory', kcal: 77, p: 2, s: 17, t: 0.1, pack: 2000 },
    kuskus:    { name: 'Kuskus (suchý)', q: 'kuskus', kcal: 360, p: 12, s: 72, t: 1.5, pack: 500 },
    quinoa:    { name: 'Quinoa (suchá)', q: 'quinoa', kcal: 368, p: 14, s: 64, t: 6, pack: 500 },
    chleb:     { name: 'Celozrnný chléb', q: 'celozrnný chléb', kcal: 240, p: 9, s: 42, t: 3, pack: 500 },
    chlebicky: { name: 'Rýžové chlebíčky', q: 'rýžové chlebíčky', kcal: 380, p: 8, s: 80, t: 3, pack: 130 },
    olej:      { name: 'Olivový olej', q: 'olivový olej extra panenský', kcal: 884, p: 0, s: 0, t: 100, pack: 500, step: 1 },
    orechy:    { name: 'Vlašské ořechy', q: 'vlašské ořechy', kcal: 654, p: 15, s: 7, t: 65, pack: 100, step: 1 },
    mandle:    { name: 'Mandle', q: 'mandle', kcal: 579, p: 21, s: 10, t: 50, pack: 100, step: 1 },
    arasidy:   { name: 'Arašídové máslo', q: 'arašídové máslo', kcal: 600, p: 25, s: 16, t: 50, pack: 350, step: 1 },
    avokado:   { name: 'Avokádo', q: 'avokádo', kcal: 160, p: 2, s: 2, t: 15, piece: 150 },
    boruvky:   { name: 'Borůvky', q: 'borůvky', kcal: 50, p: 0.7, s: 12, t: 0.3, pack: 125 },
    banan:     { name: 'Banán', q: 'banány', kcal: 89, p: 1, s: 22, t: 0.3, piece: 120 },
    jablko:    { name: 'Jablko', q: 'jablka', kcal: 52, p: 0.3, s: 12, t: 0.2, piece: 180 },
    rajcata:   { name: 'Rajčata', q: 'rajčata', kcal: 18, p: 0.9, s: 3, t: 0.2, pack: 500 },
    brokolice: { name: 'Brokolice', q: 'brokolice', kcal: 34, p: 2.8, s: 4, t: 0.4, piece: 400 },
    paprika:   { name: 'Paprika červená', q: 'paprika červená', kcal: 31, p: 1, s: 5, t: 0.3, piece: 150 },
    mrkev:     { name: 'Mrkev', q: 'mrkev', kcal: 41, p: 0.9, s: 8, t: 0.2, pack: 1000 },
    salat:     { name: 'Ledový salát', q: 'ledový salát', kcal: 14, p: 1, s: 2, t: 0.1, piece: 300 },
    cuketa:    { name: 'Cuketa', q: 'cuketa', kcal: 17, p: 1.2, s: 2.2, t: 0.3, piece: 300 },
    zelenina:  { name: 'Zeleninová směs mražená', q: 'zeleninová směs mražená', kcal: 45, p: 2.5, s: 6, t: 0.4, pack: 400 }
};

// Každé jídlo: zdroj bílkovin, sacharidů a tuků (dopočítávají se), plus pevná porce zeleniny/ovoce.
const TEMPLATES = {
    snidane: [
        { title: 'Jogurt s vločkami a ořechy', p: 'jogurt', s: 'vlocky', t: 'orechy', fixed: [['boruvky', 80]] },
        { title: 'Chléb s cottage a avokádem', p: 'cottage', s: 'chleb', t: 'avokado', fixed: [['rajcata', 100]] },
        { title: 'Tvaroh s vločkami a banánem', p: 'tvaroh', s: 'vlocky', t: 'arasidy', fixed: [['banan', 120]] }
    ],
    svacina: [
        { title: 'Skyr s chlebíčky a mandlemi', p: 'skyr', s: 'chlebicky', t: 'mandle', fixed: [['jablko', 180]] },
        { title: 'Cottage s chlebem a zeleninou', p: 'cottage', s: 'chleb', t: 'orechy', fixed: [['paprika', 100]] }
    ],
    obed: [
        { title: 'Kuře s rýží a brokolicí', p: 'kure', s: 'ryze', t: 'olej', fixed: [['brokolice', 150]] },
        { title: 'Krůtí s těstovinami a paprikou', p: 'kruta', s: 'testoviny', t: 'olej', fixed: [['paprika', 150]] },
        { title: 'Hovězí s brambory a mrkví', p: 'hovezi', s: 'brambory', t: 'olej', fixed: [['mrkev', 150]] },
        { title: 'Tuňák s kuskusem a zeleninou', p: 'tunak', s: 'kuskus', t: 'olej', fixed: [['zelenina', 150]] }
    ],
    vecere: [
        { title: 'Losos s brambory a salátem', p: 'losos', s: 'brambory', t: 'olej', fixed: [['salat', 100]] },
        { title: 'Treska s rýží a cuketou', p: 'treska', s: 'ryze', t: 'olej', fixed: [['cuketa', 200]] },
        { title: 'Kuře s quinoou a zeleninou', p: 'kure', s: 'quinoa', t: 'olej', fixed: [['zelenina', 200]] }
    ]
};

const MEAL_ORDER = [['snidane', 'Snídaně'], ['svacina', 'Svačina'], ['obed', 'Oběd'], ['vecere', 'Večeře']];
const DEFAULT_SHARES = { snidane: 0.25, svacina: 0.15, obed: 0.35, vecere: 0.25 };

const $ = (id) => document.getElementById(id);
const fmt = (n) => Math.round(n).toLocaleString('cs-CZ');
const rohlikUrl = (q) => 'https://www.rohlik.cz/hledat?q=' + encodeURIComponent(q) + '&companyId=1';

/* ---------- cíle z kalkulačky ---------- */

function readJson(key) {
    try { return JSON.parse(localStorage.getItem(key) || 'null'); } catch (e) { return null; }
}

function loadTargets() {
    const meals = readJson('mealMacros');
    if (meals && Object.keys(meals).length) return { meals, fromCalc: true };

    const plan = readJson('macroPlan') || { calories: 2000, protein: 150, carbs: 200, fat: 67 };
    const out = {};
    for (const [key, share] of Object.entries(DEFAULT_SHARES)) {
        out[key] = { kcal: plan.calories * share, protein: plan.protein * share, carbs: plan.carbs * share, fat: plan.fat * share };
    }
    return { meals: out, fromCalc: !!readJson('macroPlan') };
}

/* ---------- výpočet množství ---------- */

// Řeší soustavu A·x = b Gaussovou eliminací (malé matice).
function solve(A, b) {
    const n = b.length;
    const M = A.map((row, i) => [...row, b[i]]);
    for (let c = 0; c < n; c++) {
        let piv = c;
        for (let r = c + 1; r < n; r++) if (Math.abs(M[r][c]) > Math.abs(M[piv][c])) piv = r;
        if (Math.abs(M[piv][c]) < 1e-9) return null;
        [M[c], M[piv]] = [M[piv], M[c]];
        for (let r = 0; r < n; r++) {
            if (r === c) continue;
            const f = M[r][c] / M[c][c];
            for (let k = c; k <= n; k++) M[r][k] -= f * M[c][k];
        }
    }
    return M.map((row, i) => row[n] / row[i]);
}

// Gramy tří potravin, aby jídlo co nejlépe sedělo na B/S/T. Chyba se váží kaloriemi
// (1 g B/S = 4 kcal, 1 g T = 9 kcal) a hledá se jen nezáporné řešení.
function portionGrams(foods, target) {
    const w = [4, 4, 9];
    const cols = foods.map((f) => [f.p / 100 * w[0], f.s / 100 * w[1], f.t / 100 * w[2]]);
    const b = [target.p * w[0], target.s * w[1], target.t * w[2]];
    let best = null;

    for (let mask = 1; mask < 8; mask++) {
        const idx = [0, 1, 2].filter((i) => mask & (1 << i));
        // normální rovnice (CᵀC) x = Cᵀb pro vybrané sloupce
        const A = idx.map((i) => idx.map((j) => cols[i].reduce((s, v, r) => s + v * cols[j][r], 0)));
        const rhs = idx.map((i) => cols[i].reduce((s, v, r) => s + v * b[r], 0));
        const x = solve(A, rhs);
        if (!x || x.some((v) => v < 0)) continue;

        const grams = [0, 0, 0];
        idx.forEach((i, k) => { grams[i] = x[k]; });
        const err = b.reduce((s, v, r) => {
            const got = grams.reduce((g, gi, i) => g + gi * cols[i][r], 0);
            return s + (v - got) ** 2;
        }, 0);
        if (!best || err < best.err) best = { grams, err };
    }
    return best ? best.grams : [0, 0, 0];
}

function roundGrams(food, g) {
    const step = food.step || 5;
    return Math.max(0, Math.round(g / step) * step);
}

function macrosOf(food, g) {
    const f = g / 100;
    return { kcal: food.kcal * f, p: food.p * f, s: food.s * f, t: food.t * f };
}

function addMacros(a, b) {
    return { kcal: a.kcal + b.kcal, p: a.p + b.p, s: a.s + b.s, t: a.t + b.t };
}

const ZERO = { kcal: 0, p: 0, s: 0, t: 0 };

function buildMeal(key, target, dayIndex) {
    const list = TEMPLATES[key];
    const tpl = list[dayIndex % list.length];
    const items = tpl.fixed.map(([id, g]) => ({ id, g }));
    const fixedM = items.reduce((m, it) => addMacros(m, macrosOf(FOODS[it.id], it.g)), ZERO);

    const rest = {
        p: Math.max(0, target.protein - fixedM.p),
        s: Math.max(0, target.carbs - fixedM.s),
        t: Math.max(0, target.fat - fixedM.t)
    };
    const ids = [tpl.p, tpl.s, tpl.t];
    const grams = portionGrams(ids.map((id) => FOODS[id]), rest);
    ids.forEach((id, i) => {
        const g = roundGrams(FOODS[id], grams[i]);
        if (g > 0) items.unshift({ id, g });
    });
    // pevné položky na konec, dopočítané v pořadí B, S, T
    items.sort((a, b) => order(a.id, tpl) - order(b.id, tpl));

    const total = items.reduce((m, it) => addMacros(m, macrosOf(FOODS[it.id], it.g)), ZERO);
    return { key, title: tpl.title, items, total };
}

function order(id, tpl) {
    const i = [tpl.p, tpl.s, tpl.t].indexOf(id);
    return i === -1 ? 3 : i;
}

function buildPlan(days, mealTargets) {
    const plan = [];
    for (let d = 0; d < days; d++) {
        const meals = MEAL_ORDER
            .filter(([key]) => mealTargets[key])
            .map(([key]) => buildMeal(key, mealTargets[key], d));
        const total = meals.reduce((m, meal) => addMacros(m, meal.total), ZERO);
        plan.push({ day: d + 1, meals, total });
    }
    return plan;
}

function shoppingList(plan) {
    const sums = {};
    for (const day of plan) for (const meal of day.meals) for (const it of meal.items) {
        sums[it.id] = (sums[it.id] || 0) + it.g;
    }
    return Object.entries(sums)
        .map(([id, g]) => {
            const f = FOODS[id];
            const buy = f.piece
                ? { count: Math.ceil(g / f.piece), label: 'ks' }
                : { count: Math.ceil(g / f.pack), label: '× ' + fmtPack(f.pack) };
            return { id, food: f, grams: g, buy };
        })
        .sort((a, b) => a.food.name.localeCompare(b.food.name, 'cs'));
}

function fmtPack(g) {
    return g >= 1000 ? (g / 1000).toLocaleString('cs-CZ') + ' kg' : g + ' g';
}

/* ---------- vykreslení ---------- */

function mealLabel(key) {
    return MEAL_ORDER.find(([k]) => k === key)[1];
}

function macroCells(m) {
    return `<td>${fmt(m.kcal)}</td><td>${fmt(m.p)} g</td><td>${fmt(m.s)} g</td><td>${fmt(m.t)} g</td>`;
}

function render() {
    const days = parseInt($('days').value, 10) || 3;
    const { meals: targets, fromCalc } = loadTargets();
    $('calc-note').hidden = fromCalc;

    const target = Object.values(targets).reduce((m, t) => addMacros(m, { kcal: t.kcal, p: t.protein, s: t.carbs, t: t.fat }), ZERO);
    const plan = buildPlan(days, targets);
    const avg = plan.reduce((m, d) => addMacros(m, d.total), ZERO);
    ['kcal', 'p', 's', 't'].forEach((k) => { avg[k] /= days; });

    $('summary').innerHTML = `
        <thead><tr><th scope="col"></th><th scope="col">kcal</th><th scope="col">Bílkoviny</th><th scope="col">Sacharidy</th><th scope="col">Tuky</th></tr></thead>
        <tbody>
            <tr><th scope="row">Cíl na den</th>${macroCells(target)}</tr>
            <tr><th scope="row">Jídelníček průměrně</th>
                <td id="avgKcal">${fmt(avg.kcal)}</td><td id="avgP">${fmt(avg.p)} g</td><td id="avgS">${fmt(avg.s)} g</td><td id="avgT">${fmt(avg.t)} g</td></tr>
        </tbody>`;

    $('plan').innerHTML = plan.map((day) => `
        <details class="day" ${day.day === 1 ? 'open' : ''}>
            <summary><strong>Den ${day.day}</strong> <span>${fmt(day.total.kcal)} kcal · B ${fmt(day.total.p)} g · S ${fmt(day.total.s)} g · T ${fmt(day.total.t)} g</span></summary>
            <div class="table-wrap" tabindex="0" role="region" aria-label="Jídelníček na den ${day.day}"><table class="meal-table">
                <thead><tr><th scope="col">Jídlo</th><th scope="col">Suroviny</th><th scope="col">kcal</th><th scope="col">B</th><th scope="col">S</th><th scope="col">T</th></tr></thead>
                <tbody>${day.meals.map((m) => `
                    <tr><td><strong>${mealLabel(m.key)}</strong><br><small>${m.title}</small></td>
                        <td>${m.items.map((it) => `${FOODS[it.id].name} ${it.g} g`).join('<br>')}</td>
                        ${macroCells(m.total)}</tr>`).join('')}
                </tbody>
            </table></div>
        </details>`).join('');

    const list = shoppingList(plan);
    const hotovo = loadDone();
    $('shop').innerHTML = `
        <thead><tr><th scope="col">V košíku</th><th scope="col">Potravina</th><th scope="col">Celkem</th><th scope="col">Koupit</th><th scope="col">Rohlik.cz</th></tr></thead>
        <tbody>${list.map((r, i) => `
            <tr${hotovo[r.food.name] ? ' class="is-done"' : ''}>
                <td><input type="checkbox" id="kosik-${i}" data-name="${r.food.name}"${hotovo[r.food.name] ? ' checked' : ''}><label class="sr-only" for="kosik-${i}">${r.food.name} je v košíku</label></td>
                <td>${r.food.name}</td><td>${fmt(r.grams)} g</td><td>${r.buy.count} ${r.buy.label}</td>
                <td><a href="${rohlikUrl(r.food.q)}" target="_blank" rel="noopener">Hledat<span class="sr-only"> ${r.food.name} na Rohlíku</span></a></td></tr>`).join('')}
        </tbody>`;

    $('shop').querySelectorAll('input[type="checkbox"]').forEach((cb) => {
        cb.addEventListener('change', () => {
            const d = loadDone();
            if (cb.checked) d[cb.dataset.name] = true; else delete d[cb.dataset.name];
            saveDone(d);
            cb.closest('tr').classList.toggle('is-done', cb.checked);
            renderProgress(list);
        });
    });

    $('copy').onclick = () => copyList(list, days);
    $('open-next').onclick = () => openNext(list);
    renderProgress(list);
}

/* ---------- postupné otevírání na Rohlíku ---------- */

const DONE_KEY = 'nakupVKosiku';
let lastOpened = -1;

function loadDone() {
    try { return JSON.parse(localStorage.getItem(DONE_KEY)) || {}; } catch (e) { return {}; }
}

function saveDone(d) {
    localStorage.setItem(DONE_KEY, JSON.stringify(d));
}

function renderProgress(list) {
    const d = loadDone();
    const left = list.filter((r) => !d[r.food.name]).length;
    $('open-next').disabled = left === 0;
    $('shop-progress').textContent = left === 0
        ? 'Všechno je v košíku.'
        : `V košíku ${list.length - left} z ${list.length}.`;
}

// Otevře hledání další neodškrtnuté položky (každým kliknutím další v pořadí).
function openNext(list) {
    const d = loadDone();
    const n = list.length;
    for (let k = 1; k <= n; k++) {
        const i = (lastOpened + k) % n;
        if (d[list[i].food.name]) continue;
        lastOpened = i;
        window.open(rohlikUrl(list[i].food.q), '_blank', 'noopener');
        $('copy-status').textContent = `Otevřeno: ${list[i].food.name}. Po přidání do košíku ji odškrtněte.`;
        return;
    }
}

function copyList(list, days) {
    const text = `Nákupní seznam na ${days} ${days === 1 ? 'den' : days < 5 ? 'dny' : 'dní'}:\n` +
        list.map((r) => `- ${r.food.name}: ${fmt(r.grams)} g (koupit ${r.buy.count} ${r.buy.label})`).join('\n');
    const done = () => { $('copy-status').textContent = 'Seznam je zkopírovaný.'; };
    if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => fallbackCopy(text, done));
    else fallbackCopy(text, done);
}

function fallbackCopy(text, done) {
    const ta = document.createElement('textarea');
    ta.value = text;
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* nic */ }
    ta.remove();
}

document.addEventListener('DOMContentLoaded', () => {
    $('days').addEventListener('change', render);
    render();
});
