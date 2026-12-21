// Kalkulačka živin: z denních kcal a poměru živin spočítá gramy
// bílkovin, sacharidů a tuků na den i na jídlo a dopočítá porce potravin.

const STORAGE_KEY = 'nutritionCalc';
const KCAL_PER_G = { p: 4, s: 4, t: 9 };

// Průměrné hodnoty na 100 g: bílkoviny, sacharidy, tuky (přílohy vařené).
const FOODS = {
    p: [
        ['Kuřecí prsa', 23, 0, 1.5],
        ['Krůtí prsa', 24, 0, 1],
        ['Libové hovězí', 22, 0, 6],
        ['Losos', 20, 0, 13],
        ['Tuňák ve vlastní šťávě', 25, 0, 1],
        ['Vejce', 13, 1, 10],
        ['Tvaroh polotučný', 17, 3, 4.5],
        ['Řecký jogurt bílý', 10, 3.6, 0.4],
        ['Tofu', 13, 2, 7],
        ['Čočka vařená', 9, 20, 0.4]
    ],
    s: [
        ['Rýže vařená', 2.7, 28, 0.3],
        ['Těstoviny vařené', 5.8, 31, 0.9],
        ['Brambory vařené', 1.9, 20, 0.1],
        ['Quinoa vařená', 4.4, 21, 1.9],
        ['Kuskus vařený', 3.8, 23, 0.2],
        ['Ovesné vločky', 13, 60, 7],
        ['Celozrnný chléb', 13, 41, 3.4],
        ['Banán', 1.1, 23, 0.3],
        ['Jablko', 0.3, 14, 0.2]
    ],
    t: [
        ['Olivový olej', 0, 0, 100],
        ['Máslo', 0.9, 0.1, 81],
        ['Avokádo', 2, 9, 15],
        ['Mandle', 21, 22, 50],
        ['Vlašské ořechy', 15, 14, 65],
        ['Arašídové máslo', 25, 20, 50],
        ['Eidam 30 %', 30, 0, 16]
    ]
};

const MEAL_SETS = {
    3: [['snidane', 'Snídaně', 30], ['obed', 'Oběd', 40], ['vecere', 'Večeře', 30]],
    4: [['snidane', 'Snídaně', 25], ['svacina1', 'Svačina', 10], ['obed', 'Oběd', 40], ['vecere', 'Večeře', 25]],
    5: [['snidane', 'Snídaně', 25], ['svacina1', 'Dopolední svačina', 10], ['obed', 'Oběd', 30],
        ['svacina2', 'Odpolední svačina', 10], ['vecere', 'Večeře', 25]]
};

// Výchozí potraviny (názvy) pro každé jídlo: [bílkoviny, sacharidy, tuky].
const DEFAULT_FOODS = {
    snidane: ['Řecký jogurt bílý', 'Ovesné vločky', 'Mandle'],
    svacina1: ['Tvaroh polotučný', 'Banán', 'Arašídové máslo'],
    obed: ['Kuřecí prsa', 'Rýže vařená', 'Olivový olej'],
    svacina2: ['Vejce', 'Celozrnný chléb', 'Avokádo'],
    vecere: ['Losos', 'Brambory vařené', 'Olivový olej']
};

const $ = (id) => document.getElementById(id);
const fmt = (n, d = 0) => Number(n).toLocaleString('cs-CZ', { maximumFractionDigits: d, minimumFractionDigits: d });

let state = loadState();

function loadState() {
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(STORAGE_KEY)) || {}; } catch (e) { saved = {}; }

    const urlKcal = parseInt(new URLSearchParams(location.search).get('kcal') || '', 10);
    const tdee = parseInt(localStorage.getItem('TDEE') || '', 10);
    const kcal = urlKcal > 0 ? urlKcal : (saved.kcal || (tdee > 0 ? tdee : 2000));
    const n = MEAL_SETS[saved.n] ? saved.n : 4;

    return {
        kcal,
        p: saved.p ?? 30,
        s: saved.s ?? 40,
        t: saved.t ?? 30,
        n,
        shares: Array.isArray(saved.shares) && saved.shares.length === MEAL_SETS[n].length
            ? saved.shares : MEAL_SETS[n].map((m) => m[2]),
        foods: saved.foods || {}
    };
}

function saveState(daily, meals) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    if (!daily) return;

    // Klíče, které používají další stránky aplikace.
    localStorage.setItem('totalCalories', String(Math.round(state.kcal)));
    localStorage.setItem('proteinGrams', String(Math.round(daily.p)));
    localStorage.setItem('carbsGrams', String(Math.round(daily.s)));
    localStorage.setItem('fatGrams', String(Math.round(daily.t)));
    localStorage.setItem('macroPlan', JSON.stringify({
        calories: Math.round(state.kcal), protein: Math.round(daily.p),
        carbs: Math.round(daily.s), fat: Math.round(daily.t)
    }));

    // Kalorie na snídani, oběd a večeři pro přepočet receptů.
    const byKey = Object.fromEntries(meals.map((m) => [m.key, m.kcal]));
    localStorage.setItem('mealTargets', JSON.stringify({
        breakfast: byKey.snidane, lunch: byKey.obed, dinner: byKey.vecere
    }));

    // Cíle po jídlech pro Denní plán (obě svačiny sečtené do jedné).
    const perMeal = {};
    for (const m of meals) {
        const k = m.key.startsWith('svacina') ? 'svacina' : m.key;
        const t = perMeal[k] || (perMeal[k] = { kcal: 0, protein: 0, carbs: 0, fat: 0 });
        t.kcal += m.kcal; t.protein += m.p; t.carbs += m.s; t.fat += m.t;
    }
    for (const t of Object.values(perMeal)) {
        t.kcal = Math.round(t.kcal); t.protein = Math.round(t.protein);
        t.carbs = Math.round(t.carbs); t.fat = Math.round(t.fat);
    }
    localStorage.setItem('mealMacros', JSON.stringify(perMeal));
}

/* ---------- výpočty ---------- */

function dailyGrams() {
    return {
        p: state.kcal * state.p / 100 / KCAL_PER_G.p,
        s: state.kcal * state.s / 100 / KCAL_PER_G.s,
        t: state.kcal * state.t / 100 / KCAL_PER_G.t
    };
}

function findFood(group, name) {
    return FOODS[group].find((f) => f[0] === name) || FOODS[group][0];
}

// Řešení soustavy Ax = b Gaussovou eliminací (malé matice).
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

// Gramy tří potravin, aby co nejlépe pokryly cílové živiny jídla.
// Nezáporné nejmenší čtverce přes všechny podmnožiny potravin, chyba v kcal.
function portionFor(foods, target) {
    const w = [KCAL_PER_G.p, KCAL_PER_G.s, KCAL_PER_G.t];
    const tgt = [target.p, target.s, target.t];
    // cols[j][i] = gramy živiny i v 1 g potraviny j
    const cols = foods.map((f) => [f[1] / 100, f[2] / 100, f[3] / 100]);
    let best = { grams: [0, 0, 0], err: Infinity };

    for (let mask = 1; mask < 8; mask++) {
        const idx = [0, 1, 2].filter((j) => mask & (1 << j));
        const ATA = idx.map((a) => idx.map((b) => [0, 1, 2].reduce((s, i) => s + w[i] * w[i] * cols[a][i] * cols[b][i], 0)));
        const ATb = idx.map((a) => [0, 1, 2].reduce((s, i) => s + w[i] * w[i] * cols[a][i] * tgt[i], 0));
        const x = solve(ATA, ATb);
        if (!x || x.some((v) => v < 0)) continue;

        const grams = [0, 0, 0];
        idx.forEach((j, k) => { grams[j] = x[k]; });
        const err = [0, 1, 2].reduce((s, i) => {
            const got = grams.reduce((g, gj, j) => g + gj * cols[j][i], 0);
            return s + (w[i] * (got - tgt[i])) ** 2;
        }, 0);
        if (err < best.err) best = { grams, err };
    }
    return best.grams;
}

function roundGrams(g) {
    if (g < 1) return 0;
    return g < 30 ? Math.round(g) : Math.round(g / 5) * 5;
}

/* ---------- vykreslení ---------- */

function renderRatio(daily) {
    for (const k of ['p', 's', 't']) {
        const K = k.toUpperCase();
        $('g' + K).textContent = `${fmt(daily[k])} g`;
        $('k' + K).textContent = `${fmt(state.kcal * state[k] / 100)} kcal`;
        document.querySelector('.bar-' + k).style.width = `${Math.min(100, Math.max(0, state[k]))}%`;
    }
    document.querySelectorAll('.preset').forEach((b) => {
        const on = +b.dataset.p === state.p && +b.dataset.s === state.s && +b.dataset.t === state.t;
        b.classList.toggle('active', on);
        b.setAttribute('aria-pressed', String(on));
    });
    renderRing();
}

// Kruhový graf: tři oblouky podle procent, uprostřed denní kcal.
function renderRing() {
    const C = 2 * Math.PI * 64;
    const sum = Math.max(100, state.p + state.s + state.t);
    let offset = 0;
    for (const k of ['p', 's', 't']) {
        const len = C * Math.max(0, state[k]) / sum;
        const el = $('ring' + k.toUpperCase());
        el.setAttribute('stroke-dasharray', `${len} ${C}`);
        el.setAttribute('stroke-dashoffset', String(-offset));
        offset += len;
    }
    $('ringKcal').textContent = fmt(state.kcal);
    $('ringLabel').textContent = `Poměr živin: bílkoviny ${state.p} %, sacharidy ${state.s} %, tuky ${state.t} %`;
}

function mealList(daily) {
    return MEAL_SETS[state.n].map(([key, label], i) => {
        const share = state.shares[i] / 100;
        return {
            key, label, share: state.shares[i], kcal: state.kcal * share,
            p: daily.p * share, s: daily.s * share, t: daily.t * share
        };
    });
}

function renderMeals(meals) {
    const body = $('mealRows');
    body.innerHTML = meals.map((m, i) => `
        <tr>
            <th scope="row">${m.label}</th>
            <td><input type="number" min="0" max="100" step="5" value="${m.share}" data-i="${i}" aria-label="Podíl jídla ${m.label} v procentech"> %</td>
            <td>${fmt(m.kcal)}</td>
            <td class="c-p">${fmt(m.p)} g</td>
            <td class="c-s">${fmt(m.s)} g</td>
            <td class="c-t">${fmt(m.t)} g</td>
        </tr>`).join('');

    const sum = (k) => meals.reduce((s, m) => s + m[k], 0);
    const shareSum = sum('share');
    $('shareSum').textContent = `${fmt(shareSum)} %`;
    $('sumK').textContent = fmt(sum('kcal'));
    $('sumP').textContent = `${fmt(sum('p'))} g`;
    $('sumS').textContent = `${fmt(sum('s'))} g`;
    $('sumT').textContent = `${fmt(sum('t'))} g`;
    $('shareError').textContent = shareSum === 100 ? '' : `Podíly jídel dávají dohromady ${fmt(shareSum)} %, mají dát 100 %.`;

    body.querySelectorAll('input').forEach((inp) => {
        inp.addEventListener('change', () => {
            state.shares[+inp.dataset.i] = Math.max(0, Math.min(100, Math.round(+inp.value || 0)));
            update();
        });
    });
    document.querySelectorAll('.meals-btn').forEach((b) => {
        b.classList.toggle('active', +b.dataset.n === state.n);
        b.setAttribute('aria-pressed', String(+b.dataset.n === state.n));
    });
}

function foodSelect(group, selected, mealKey, label) {
    const cls = { p: 'macro-p', s: 'macro-s', t: 'macro-t' }[group];
    const opts = FOODS[group].map((f) => `<option${f[0] === selected ? ' selected' : ''}>${f[0]}</option>`).join('');
    return `<select class="${cls}" data-meal="${mealKey}" data-group="${group}" aria-label="${label}">${opts}</select>`;
}

function renderPortions(meals) {
    const groupLabels = { p: 'Zdroj bílkovin', s: 'Zdroj sacharidů', t: 'Zdroj tuků' };
    $('portions').innerHTML = meals.map((m) => {
        const names = state.foods[m.key] || DEFAULT_FOODS[m.key];
        const foods = ['p', 's', 't'].map((g, i) => findFood(g, names[i]));
        const grams = portionFor(foods, m).map(roundGrams);

        const got = { p: 0, s: 0, t: 0 };
        foods.forEach((f, j) => {
            got.p += f[1] * grams[j] / 100;
            got.s += f[2] * grams[j] / 100;
            got.t += f[3] * grams[j] / 100;
        });
        const gotKcal = got.p * 4 + got.s * 4 + got.t * 9;
        const diff = Math.abs(gotKcal - m.kcal);
        const fit = m.kcal > 0 && diff / m.kcal <= 0.08;

        const rows = ['p', 's', 't'].map((g, j) => `
            <div class="food-row">
                ${foodSelect(g, foods[j][0], m.key, `${groupLabels[g]} – ${m.label}`)}
                <span class="grams${grams[j] ? '' : ' none'}">${grams[j] ? `${grams[j]} g` : 'není potřeba'}</span>
            </div>`).join('');

        return `
            <article class="portion-card">
                <h3>${m.label} <small>${fmt(m.kcal)} kcal</small></h3>
                ${rows}
                <div class="portion-total">
                    Vyjde: ${fmt(gotKcal)}&nbsp;kcal · B&nbsp;${fmt(got.p)}&nbsp;g · S&nbsp;${fmt(got.s)}&nbsp;g · T&nbsp;${fmt(got.t)}&nbsp;g<br>
                    ${fit
                        ? '<span class="ok">Sedí na cíl jídla.</span>'
                        : '<span class="off">S touto kombinací se cíl trefí jen přibližně, zkuste jinou potravinu.</span>'}
                </div>
            </article>`;
    }).join('');

    $('portions').querySelectorAll('select').forEach((sel) => {
        sel.addEventListener('change', () => {
            const key = sel.dataset.meal;
            const current = state.foods[key] ? [...state.foods[key]] : [...DEFAULT_FOODS[key]];
            current[{ p: 0, s: 1, t: 2 }[sel.dataset.group]] = sel.value;
            state.foods[key] = current;
            update();
        });
    });
}

function update() {
    const kcalOk = state.kcal >= 800 && state.kcal <= 6000;
    $('kcalError').textContent = kcalOk ? '' : 'Zadejte hodnotu mezi 800 a 6 000 kcal.';
    const sum = state.p + state.s + state.t;
    $('ratioError').textContent = sum === 100 ? '' : `Procenta dávají dohromady ${sum} %, mají dát 100 %.`;
    $('ratioOk').hidden = sum !== 100;

    const daily = dailyGrams();
    const meals = mealList(daily);
    renderRatio(daily);
    renderMeals(meals);
    renderPortions(meals);
    saveState(kcalOk && sum === 100 ? daily : null, meals);
}

/* ---------- události ---------- */

function init() {
    $('kcal').value = state.kcal;
    $('pctP').value = state.p;
    $('pctS').value = state.s;
    $('pctT').value = state.t;

    $('kcal').addEventListener('input', () => {
        state.kcal = Math.round(+$('kcal').value || 0);
        update();
    });

    // Tlačítka −/+ mění kcal po 50 v rozsahu 800–6000.
    const stepKcal = (d) => {
        const base = Math.round((state.kcal || 2000) / 50) * 50;
        state.kcal = Math.min(6000, Math.max(800, base + d));
        $('kcal').value = state.kcal;
        update();
    };
    $('kcalDown').addEventListener('click', () => stepKcal(-50));
    $('kcalUp').addEventListener('click', () => stepKcal(50));

    for (const k of ['p', 's', 't']) {
        $('pct' + k.toUpperCase()).addEventListener('input', (e) => {
            state[k] = Math.max(0, Math.min(100, Math.round(+e.target.value || 0)));
            update();
        });
    }

    document.querySelectorAll('.preset').forEach((b) => b.addEventListener('click', () => {
        state.p = +b.dataset.p; state.s = +b.dataset.s; state.t = +b.dataset.t;
        $('pctP').value = state.p; $('pctS').value = state.s; $('pctT').value = state.t;
        update();
    }));

    document.querySelectorAll('.meals-btn').forEach((b) => b.addEventListener('click', () => {
        state.n = +b.dataset.n;
        state.shares = MEAL_SETS[state.n].map((m) => m[2]);
        update();
    }));

    update();
}

init();
