let currentRecipeIndex = 0;
let currentMealType = "breakfast";
let currentRecipes = [];
const MEAL_LABELS = { breakfast: 'Snídaně', lunch: 'Oběd', dinner: 'Večeře' };
const recipeLibrary = (window.recipeCatalog && window.recipeCatalog.recipeLibrary) || {};
let useScaled = true;

// Cílové kcal jídla z Kalkulačky živin (pokud ji uživatel vyplnil).
function getMealTarget() {
    try {
        const targets = JSON.parse(localStorage.getItem('mealTargets') || 'null');
        const value = targets && Number(targets[currentMealType]);
        return value > 0 ? value : null;
    } catch (error) {
        return null;
    }
}

function formatNumber(value) {
    return value.toLocaleString('cs-CZ', { maximumFractionDigits: 1 });
}

// "200 g" -> "240 g", "3 ks" -> "3,5 ks"
function scaleAmount(amount, factor) {
    const match = String(amount).match(/^([\d.,]+)\s*(.*)$/);
    if (!match || factor === 1) return amount;
    const base = parseFloat(match[1].replace(',', '.'));
    const unit = match[2];
    let scaled = base * factor;
    scaled = /^(g|ml)$/i.test(unit) ? Math.max(5, Math.round(scaled / 5) * 5) : Math.max(0.5, Math.round(scaled * 2) / 2);
    return `${formatNumber(scaled)} ${unit}`.trim();
}

function toggleScaled() {
    useScaled = !useScaled;
    updateRecipe(currentRecipes[currentRecipeIndex]);
}

function getSelectedMealType() {
    const params = new URLSearchParams(window.location.search);
    const fromUrl = (params.get("meal") || "").toLowerCase();
    const fromStorage = (localStorage.getItem("selectedMealType") || "").toLowerCase();
    const meal = fromUrl || fromStorage || "breakfast";
    if (!["breakfast", "lunch", "dinner"].includes(meal)) return "breakfast";
    return meal;
}

function updateNavButtons() {
    const prevBtn = document.querySelector('.arrow-button[aria-label="Předchozí recept"]');
    const nextBtn = document.querySelector('.arrow-button[aria-label="Další recept"]');
    if (!prevBtn || !nextBtn) return;

    const hasMultiple = currentRecipes.length > 1;
    prevBtn.disabled = !hasMultiple;
    nextBtn.disabled = !hasMultiple;
    prevBtn.style.opacity = hasMultiple ? '1' : '0.5';
    nextBtn.style.opacity = hasMultiple ? '1' : '0.5';
}

function updateRecipe(recipe) {
    const titleEl = document.querySelector('.recipe-title');
    const imageEl = document.querySelector('.recipe-image');
    const metaEl = document.querySelector('.recipe-meta');
    const ingredientsEl = document.querySelector('.ingredients-container');
    const instructionEl = document.querySelector('.instruction');

    if (!titleEl || !imageEl || !metaEl || !ingredientsEl || !instructionEl) return;

    titleEl.textContent = recipe.title;
    imageEl.src = recipe.image;
    imageEl.alt = recipe.title;

    const mealLabel = MEAL_LABELS[currentMealType] || currentMealType;
    const target = getMealTarget();
    const factor = target && useScaled ? Math.min(2.5, Math.max(0.5, target / recipe.kcal)) : 1;
    const kcal = Math.round(recipe.kcal * factor);
    const protein = Math.round(recipe.protein * factor);

    const scaleEl = document.getElementById('portionScale');
    if (scaleEl) {
        if (target) {
            const label = mealLabel.toLowerCase();
            scaleEl.hidden = false;
            scaleEl.innerHTML = useScaled
                ? `Množství je přepočtené na váš cíl pro ${label} (${formatNumber(Math.round(target))} kcal): <strong>${formatNumber(Math.round(factor * 10) / 10)}× porce</strong>. <button type="button" class="link-button" onclick="toggleScaled()">Ukázat původní recept</button>`
                : `Zobrazuje se původní recept. <button type="button" class="link-button" onclick="toggleScaled()">Přepočítat na můj cíl (${formatNumber(Math.round(target))} kcal)</button>`;
        } else {
            scaleEl.hidden = false;
            scaleEl.innerHTML = 'Chcete porci na míru? <a href="kalkulacka.html">Zadejte svůj cíl v Kalkulačce živin</a> a suroviny se přepočítají.';
        }
    }

    metaEl.innerHTML = `
        <span>${mealLabel}</span>
        <span>${kcal} kcal</span>
        <span>${protein} g bílkovin</span>
        <span>${recipe.cookingTime} min</span>
        <span>${recipe.difficulty}</span>
    `;

    ingredientsEl.innerHTML = recipe.ingredients
        .map(
            (ingredient) => `
            <div class="ingredients-item">
                <label>${ingredient.name}</label>
                <span class="ingredient-amount">${scaleAmount(ingredient.amount, factor)}</span>
            </div>
        `
        )
        .join('');

    instructionEl.innerHTML = `
        <p><strong>Postup:</strong></p>
        ${recipe.instructions.map((step, index) => `<p>${index + 1}. ${step}</p>`).join('')}
    `;
}

function prevRecipe() {
    if (currentRecipes.length <= 1) return;
    currentRecipeIndex = (currentRecipeIndex - 1 + currentRecipes.length) % currentRecipes.length;
    updateRecipe(currentRecipes[currentRecipeIndex]);
}

function nextRecipe() {
    if (currentRecipes.length <= 1) return;
    currentRecipeIndex = (currentRecipeIndex + 1) % currentRecipes.length;
    updateRecipe(currentRecipes[currentRecipeIndex]);
}

function toggleDetails(titleElement) {
    const card = titleElement.closest('.recipe-card');
    if (!card) return;
    const details = card.querySelector('.recipe-details');
    if (!details) return;
    details.classList.toggle('open');
}

function setPlanStatus(message) {
    const status = document.getElementById('planStatus');
    if (!status) return;
    status.textContent = message;
}

function addCurrentRecipeToPlan() {
    const recipe = currentRecipes[currentRecipeIndex];
    if (!recipe) return;

    const rawPlan = localStorage.getItem('mealPlanRecipes');
    let mealPlan = {};

    if (rawPlan) {
        try {
            mealPlan = JSON.parse(rawPlan) || {};
        } catch (error) {
            mealPlan = {};
        }
    }

    mealPlan[currentMealType] = {
        title: recipe.title,
        kcal: recipe.kcal,
        protein: recipe.protein,
        difficulty: recipe.difficulty
    };

    localStorage.setItem('mealPlanRecipes', JSON.stringify(mealPlan));
    setPlanStatus(`${recipe.title} – uloženo do jídelníčku (${(MEAL_LABELS[currentMealType] || currentMealType).toLowerCase()}).`);
}

function openMealPlan() {
    window.location.href = 'menu.html';
}

function initRecipes() {
    currentMealType = getSelectedMealType();
    currentRecipes = recipeLibrary[currentMealType] || recipeLibrary.breakfast || [];
    if (currentRecipes.length === 0) {
        setPlanStatus('Žádné recepty nenalezeny. Obnovte stránku nebo vyberte jiné jídlo.');
        return;
    }
    currentRecipeIndex = 0;
    updateRecipe(currentRecipes[currentRecipeIndex]);
    updateNavButtons();
}

initRecipes();



