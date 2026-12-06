window.recipeCatalog = {
  mealPreviews: {
    breakfast: [
      { title: 'Miska s řeckým jogurtem', desc: 'Bobulové ovoce + ovesné vločky + semínka', src: 'img/recipes/jogurt-miska.svg' },
      { title: 'Vejce s toustem', desc: 'Vejce + celozrnný toust', src: 'img/recipes/vejce-toust.svg' },
      { title: 'Proteinové palačinky', desc: 'Ovesné vločky + vejce + banán', src: 'img/recipes/palacinky.svg' },
      { title: 'Toust s cottage sýrem', desc: 'Cottage + rajče + toust', src: 'img/recipes/cottage-toust.svg' }
    ],
    lunch: [
      { title: 'Kuřecí miska s rýží', desc: 'Kuře + rýže + zelenina', src: 'img/recipes/kureci-miska.svg' },
      { title: 'Těstovinový salát s tuňákem', desc: 'Tuňák + těstoviny + listová zelenina', src: 'img/recipes/tunak-salat.svg' },
      { title: 'Krůtí wrap', desc: 'Krůta + tortilla + zelenina', src: 'img/recipes/kruti-wrap.svg' },
      { title: 'Hovězí s quinoou', desc: 'Libové hovězí + quinoa + salát', src: 'img/recipes/hovezi-quinoa.svg' }
    ],
    dinner: [
      { title: 'Losos s bramborami', desc: 'Losos + brambory + salát', src: 'img/recipes/losos-brambory.svg' },
      { title: 'Restovaná krůta se zeleninou', desc: 'Krůta + zeleninová směs', src: 'img/recipes/kruta-zelenina.svg' },
      { title: 'Kuře s kuskusem', desc: 'Kuře + kuskus + brokolice', src: 'img/recipes/kure-kuskus.svg' },
      { title: 'Krevety s rýží na pánvi', desc: 'Krevety + rýže + paprika', src: 'img/recipes/krevety-ryze.svg' }
    ]
  },
  recipeLibrary: {
    breakfast: [
      {
        title: 'Miska s řeckým jogurtem',
        image: 'img/recipes/jogurt-miska.svg',
        cookingTime: 8,
        difficulty: 'Snadné',
        kcal: 420,
        protein: 28,
        ingredients: [
          { name: 'Řecký jogurt', amount: '200 g' },
          { name: 'Ovesné vločky', amount: '40 g' },
          { name: 'Bobulové ovoce', amount: '80 g' },
          { name: 'Chia semínka', amount: '10 g' }
        ],
        instructions: [
          'Jogurt dejte do misky a vmíchejte vločky.',
          'Navrch přidejte ovoce a chia semínka.',
          'Nechte 5 minut odpočinout a podávejte.'
        ]
      },
      {
        title: 'Vejce s toustem',
        image: 'img/recipes/vejce-toust.svg',
        cookingTime: 12,
        difficulty: 'Snadné',
        kcal: 470,
        protein: 30,
        ingredients: [
          { name: 'Vejce', amount: '3 ks' },
          { name: 'Celozrnný toust', amount: '2 plátky' },
          { name: 'Avokádo', amount: '70 g' }
        ],
        instructions: [
          'Vejce připravte na nepřilnavé pánvi.',
          'Opečte chléb a potřete ho avokádem.',
          'Vejce podávejte na toustu.'
        ]
      },
      {
        title: 'Proteinové palačinky',
        image: 'img/recipes/palacinky.svg',
        cookingTime: 15,
        difficulty: 'Snadné',
        kcal: 510,
        protein: 32,
        ingredients: [
          { name: 'Ovesné vločky', amount: '60 g' },
          { name: 'Vejce', amount: '2 ks' },
          { name: 'Banán', amount: '1 středně velký' },
          { name: 'Řecký jogurt', amount: '120 g' }
        ],
        instructions: [
          'Vločky, vejce a banán rozmixujte na těsto.',
          'Palačinky smažte na lehce vymazané pánvi.',
          'Podávejte s jogurtem navrchu.'
        ]
      },
      {
        title: 'Toust s cottage sýrem',
        image: 'img/recipes/cottage-toust.svg',
        cookingTime: 10,
        difficulty: 'Snadné',
        kcal: 430,
        protein: 29,
        ingredients: [
          { name: 'Celozrnný toust', amount: '2 plátky' },
          { name: 'Cottage sýr', amount: '170 g' },
          { name: 'Rajče', amount: '1 středně velký' },
          { name: 'Olivový olej', amount: '1 lžička' }
        ],
        instructions: [
          'Opečte plátky chleba.',
          'Navrch dejte cottage sýr a nakrájené rajče.',
          'Ochuťte a pokapejte olivovým olejem.'
        ]
      }
    ],
    lunch: [
      {
        title: 'Kuřecí miska s rýží',
        image: 'img/recipes/kureci-miska.svg',
        cookingTime: 25,
        difficulty: 'Středně náročné',
        kcal: 690,
        protein: 48,
        ingredients: [
          { name: 'Kuřecí prsa', amount: '180 g' },
          { name: 'Vařená rýže', amount: '180 g' },
          { name: 'Zeleninová směs', amount: '150 g' }
        ],
        instructions: [
          'Kuře okořeňte a opečte, až bude propečené.',
          'Zeleninu restujte 4–5 minut.',
          'Servírujte s rýží a nakrájeným kuřetem.'
        ]
      },
      {
        title: 'Těstovinový salát s tuňákem',
        image: 'img/recipes/tunak-salat.svg',
        cookingTime: 20,
        difficulty: 'Snadné',
        kcal: 610,
        protein: 38,
        ingredients: [
          { name: 'Celozrnné těstoviny', amount: '90 g (suché)' },
          { name: 'Tuňák', amount: '120 g' },
          { name: 'Dresink z řeckého jogurtu', amount: '60 g' }
        ],
        instructions: [
          'Uvařte těstoviny a nechte je trochu vychladnout.',
          'Tuňáka smíchejte s jogurtovým dresinkem.',
          'Vše promíchejte a dochuťte podle chuti.'
        ]
      },
      {
        title: 'Krůtí wrap',
        image: 'img/recipes/kruti-wrap.svg',
        cookingTime: 18,
        difficulty: 'Snadné',
        kcal: 580,
        protein: 41,
        ingredients: [
          { name: 'Celozrnná tortilla', amount: '1 velká' },
          { name: 'Krůtí prsa', amount: '150 g' },
          { name: 'Míchaný salát', amount: '80 g' },
          { name: 'Jogurtová omáčka', amount: '50 g' }
        ],
        instructions: [
          'Krůtí nudličky opečte dohotova.',
          'Tortillu naplňte krůtím masem, salátem a omáčkou.',
          'Pevně zarolujte a rozkrojte napůl.'
        ]
      },
      {
        title: 'Hovězí s quinoou',
        image: 'img/recipes/hovezi-quinoa.svg',
        cookingTime: 30,
        difficulty: 'Středně náročné',
        kcal: 720,
        protein: 50,
        ingredients: [
          { name: 'Libové hovězí', amount: '180 g' },
          { name: 'Vařená quinoa', amount: '170 g' },
          { name: 'Pečená zelenina', amount: '180 g' }
        ],
        instructions: [
          'Hovězí opečte do požadovaného propečení.',
          'Ohřejte quinou a upečte zeleninu.',
          'Nakrájené hovězí podávejte na quinoe se zeleninou.'
        ]
      }
    ],
    dinner: [
      {
        title: 'Losos s bramborami',
        image: 'img/recipes/losos-brambory.svg',
        cookingTime: 28,
        difficulty: 'Středně náročné',
        kcal: 640,
        protein: 42,
        ingredients: [
          { name: 'Filet z lososa', amount: '170 g' },
          { name: 'Brambory', amount: '220 g' },
          { name: 'Listový salát', amount: '80 g' }
        ],
        instructions: [
          'Lososa pečte 15–18 minut.',
          'Brambory uvařte nebo upečte domětka.',
          'Podávejte s čerstvým salátem.'
        ]
      },
      {
        title: 'Restovaná krůta se zeleninou',
        image: 'img/recipes/kruta-zelenina.svg',
        cookingTime: 22,
        difficulty: 'Snadné',
        kcal: 560,
        protein: 44,
        ingredients: [
          { name: 'Krůtí nudličky', amount: '180 g' },
          { name: 'Zeleninová směs', amount: '200 g' },
          { name: 'Olivový olej', amount: '1 lžíce' }
        ],
        instructions: [
          'Rozehřejte olej a krůtu opečte dozlatova.',
          'Přidejte zeleninu a restujte 5–6 minut.',
          'Ochuťte a podávejte teplé.'
        ]
      },
      {
        title: 'Kuře s kuskusem',
        image: 'img/recipes/kure-kuskus.svg',
        cookingTime: 24,
        difficulty: 'Snadné',
        kcal: 590,
        protein: 46,
        ingredients: [
          { name: 'Kuřecí prsa', amount: '170 g' },
          { name: 'Kuskus', amount: '85 g (suchý)' },
          { name: 'Brokolice', amount: '150 g' }
        ],
        instructions: [
          'Kuskus připravte podle návodu na obalu.',
          'Kuře opečte na pánvi a brokolici uvařte v páře.',
          'Podávejte společně a dochuťte bylinkami.'
        ]
      },
      {
        title: 'Krevety s rýží na pánvi',
        image: 'img/recipes/krevety-ryze.svg',
        cookingTime: 20,
        difficulty: 'Snadné',
        kcal: 540,
        protein: 39,
        ingredients: [
          { name: 'Krevety', amount: '180 g' },
          { name: 'Vařená rýže', amount: '170 g' },
          { name: 'Paprika', amount: '120 g' },
          { name: 'Česnek', amount: '1 stroužek' }
        ],
        instructions: [
          'Česnek a krevety orestujte 2–3 minuty.',
          'Přidejte papriku a duste, dokud nezměkne.',
          'Vmíchejte rýži, prohřejte a podávejte.'
        ]
      }
    ]
  }
};
