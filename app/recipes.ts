export type Recipe = {
  slug: string;
  title: string;
  duration: string;
  category: string;
  image: string;
  height: string;
  accent: string;
  summary: string;
  ingredients: string[];
  instructions: string[];
};

export const recipes: Recipe[] = [
  {
    slug: "butter-chicken-white-basmati-rice",
    title: "Butter Chicken & White Basmati Rice",
    duration: "35 min",
    category: "Dinner",
    image: "/images/butter-chicken.png",
    height: "h-[28rem]",
    accent: "bg-amber-100 text-amber-800",
    summary:
      "Tender chicken in a creamy tomato-spice sauce with fluffy basmati rice, lime, and fresh coriander.",
    ingredients: [
      "1 lb chicken thighs, cubed",
      "1 cup basmati rice",
      "1 cup crushed tomatoes",
      "1/2 cup heavy cream",
      "2 tbsp butter",
      "2 garlic cloves, minced",
      "1 tbsp garam masala",
      "Fresh coriander and lime wedges"
    ],
    instructions: [
      "Rinse the rice, then cook until fluffy and keep warm.",
      "Sear chicken in butter until golden on the edges.",
      "Add garlic, garam masala, and tomatoes; simmer until the chicken is cooked through.",
      "Stir in cream, spoon beside the rice, and finish with coriander and lime."
    ]
  },
  {
    slug: "cauliflower-onion-swiss-cheese-frittata",
    title: "Cauliflower, Onion & Swiss Cheese Frittata",
    duration: "30 min",
    category: "Brunch",
    image: "/images/frittata.png",
    height: "h-[24rem]",
    accent: "bg-emerald-100 text-emerald-800",
    summary:
      "A bronzed skillet frittata with tender cauliflower, sweet onion, herbs, and a deeply savory Swiss cheese top.",
    ingredients: [
      "8 large eggs",
      "2 cups cauliflower florets, finely chopped",
      "1 yellow onion, sliced",
      "3/4 cup shredded Swiss cheese",
      "2 tbsp olive oil",
      "1/4 cup milk",
      "Fresh parsley",
      "Sea salt and cracked black pepper"
    ],
    instructions: [
      "Saute cauliflower and onion in an oven-safe skillet until tender and lightly golden.",
      "Whisk eggs with milk, salt, pepper, parsley, and half the Swiss cheese.",
      "Pour the eggs into the skillet and cook gently until the edges begin to set.",
      "Top with remaining cheese and bake until puffed, golden, and sliceable."
    ]
  },
  {
    slug: "crispy-steak-birria-tacos",
    title: "Crispy Steak Birria Tacos",
    duration: "32 min",
    category: "Tacos",
    image: "/images/steak-tacos.png",
    height: "h-[25rem]",
    accent: "bg-rose-100 text-rose-800",
    summary:
      "Golden folded tacos packed with juicy steak, melted cheese, onion, coriander, lime, and a glossy chile consomme.",
    ingredients: [
      "12 corn tortillas",
      "1 lb cooked steak or shredded beef",
      "1 cup Oaxaca or mozzarella cheese",
      "1 cup chile consomme",
      "1/3 cup diced white onion",
      "Fresh coriander",
      "1 lime, cut into wedges",
      "Neutral oil for crisping"
    ],
    instructions: [
      "Warm the steak with a splash of consomme until juicy.",
      "Dip tortillas lightly in consomme, then fill with steak and cheese.",
      "Pan-sear folded tacos until crisp, golden, and melted inside.",
      "Serve with onion, coriander, lime, and a small bowl of consomme."
    ]
  },
  {
    slug: "steakhouse-rigatoni-ribeye",
    title: "Steakhouse Rigatoni & Ribeye",
    duration: "42 min",
    category: "Pasta",
    image: "/images/rigatoni-ribeye.png",
    height: "h-[30rem]",
    accent: "bg-sky-100 text-sky-800",
    summary:
      "Charred ribeye over glossy parmesan rigatoni with parsley, cracked pepper, and steakhouse polish.",
    ingredients: [
      "12 oz rigatoni",
      "1 ribeye steak",
      "2 tbsp olive oil",
      "2 garlic cloves, thinly sliced",
      "1/2 cup parmesan",
      "1/2 cup pasta water",
      "2 tbsp butter",
      "Parsley and cracked pepper"
    ],
    instructions: [
      "Boil rigatoni until al dente, reserving pasta water.",
      "Sear ribeye to desired doneness, rest, and slice thickly.",
      "Bloom garlic in olive oil, then add pasta, butter, parmesan, and pasta water.",
      "Plate the glossy rigatoni with sliced ribeye, parsley, parmesan, and black pepper."
    ]
  },
  {
    slug: "katsu-curry-my-way",
    title: "Katsu Curry My Way",
    duration: "38 min",
    category: "Japanese",
    image: "/images/KATSU CURRY MY WAY.png",
    height: "h-[29rem]",
    accent: "bg-amber-100 text-amber-800",
    summary:
      "Crisp golden cutlets, steamed rice, spring onion, sesame, and a glossy curry sauce with gentle heat.",
    ingredients: [
      "3 breaded chicken or vegetable cutlets",
      "1 cup jasmine or basmati rice",
      "1 onion, finely diced",
      "2 carrots, grated",
      "2 tbsp curry powder",
      "2 cups vegetable or chicken stock",
      "1 tbsp soy sauce",
      "Sesame seeds, spring onion, and red chilli"
    ],
    instructions: [
      "Cook the rice until fluffy and keep it covered.",
      "Bake or fry the breaded cutlets until deeply golden and crisp.",
      "Soften onion and carrot, then stir in curry powder, stock, and soy sauce.",
      "Simmer until glossy, then plate with rice, cutlets, sesame, spring onion, and chilli."
    ]
  },
  {
    slug: "marinated-chickpeas-tenderstem-broccoli-tzatziki",
    title: "Marinated Chickpeas, Tenderstem Broccoli & Tzatziki",
    duration: "25 min",
    category: "Vegetarian",
    image: "/images/MARINATED CHICKPEAS, TENDERSTEM BROCCOLI + TZATZIKI.png",
    height: "h-[27rem]",
    accent: "bg-emerald-100 text-emerald-800",
    summary:
      "Charred tenderstem broccoli over cool cucumber tzatziki with lemony chickpeas, herbs, chilli, and olive oil.",
    ingredients: [
      "1 can chickpeas, drained",
      "8 oz tenderstem broccoli",
      "1 cup Greek yogurt",
      "1/2 cucumber, grated and squeezed dry",
      "1 small red onion, finely diced",
      "1 lemon, zested and juiced",
      "2 tbsp extra-virgin olive oil",
      "Parsley, mint, chilli flakes, salt, and pepper"
    ],
    instructions: [
      "Mix yogurt, cucumber, lemon zest, salt, and a little olive oil for the tzatziki.",
      "Toss chickpeas with lemon juice, red onion, herbs, chilli, olive oil, salt, and pepper.",
      "Griddle the broccoli until tender with charred edges.",
      "Spread tzatziki onto a plate, then layer broccoli, chickpeas, herbs, and olive oil."
    ]
  },
  {
    slug: "spring-tomato-pasta-olives-griddled-asparagus",
    title: "Spring Tomato Pasta with Olives & Griddled Asparagus",
    duration: "30 min",
    category: "Pasta",
    image: "/images/SPRING TOMATO PASTA WITH OLIVES + GRIDDLED ASPARAGUS.png",
    height: "h-[24rem]",
    accent: "bg-rose-100 text-rose-800",
    summary:
      "A bright tomato spaghetti tossed with green olives, lemony parmesan, and smoky griddled asparagus.",
    ingredients: [
      "12 oz spaghetti",
      "2 cups crushed tomatoes",
      "1 bunch asparagus",
      "1/2 cup green olives, sliced",
      "2 garlic cloves, minced",
      "1/3 cup parmesan, finely grated",
      "1 lemon, zested",
      "Olive oil, chilli flakes, salt, and pepper"
    ],
    instructions: [
      "Cook spaghetti until al dente, reserving a cup of pasta water.",
      "Simmer garlic, tomatoes, olives, chilli flakes, and olive oil into a loose sauce.",
      "Griddle asparagus until blistered and tender.",
      "Toss pasta through the sauce with pasta water, then finish with asparagus, parmesan, and lemon zest."
    ]
  },
  {
    slug: "sweet-potato-peanut-butter-soup",
    title: "Sweet Potato & Peanut Butter Soup",
    duration: "34 min",
    category: "Soup",
    image: "/images/SWEET POTATO + PEANUT BUTTER SOUP.png",
    height: "h-[31rem]",
    accent: "bg-orange-100 text-orange-800",
    summary:
      "Velvety sweet potato soup enriched with peanut butter, lime, chilli oil, roasted cubes, and fresh coriander.",
    ingredients: [
      "3 medium sweet potatoes, peeled and cubed",
      "1 onion, chopped",
      "2 garlic cloves, minced",
      "1 tbsp grated ginger",
      "3 cups vegetable stock",
      "1/3 cup peanut butter",
      "1 lime, juiced",
      "Chilli oil, roasted peanuts, and coriander"
    ],
    instructions: [
      "Roast a handful of sweet potato cubes for garnish, then set aside.",
      "Soften onion, garlic, and ginger in a pot with olive oil.",
      "Add remaining sweet potato and stock, then simmer until tender.",
      "Blend with peanut butter and lime, then top with roasted cubes, chilli oil, peanuts, and coriander."
    ]
  },
  {
    slug: "thai-coconut-noodle-soup",
    title: "Thai Coconut Noodle Soup",
    duration: "32 min",
    category: "Noodles",
    image: "/images/THAI COCONUT NOODLE SOUP.png",
    height: "h-[28rem]",
    accent: "bg-sky-100 text-sky-800",
    summary:
      "A creamy coconut curry noodle bowl with roasted broccoli, tofu, sesame, coriander, and fresh chilli.",
    ingredients: [
      "8 oz ramen or wheat noodles",
      "1 can coconut milk",
      "2 tbsp Thai red curry paste",
      "2 cups vegetable stock",
      "8 oz firm tofu, cubed",
      "1 bunch tenderstem broccoli",
      "1 tbsp soy sauce",
      "Coriander, sesame seeds, lime, and red chilli"
    ],
    instructions: [
      "Roast tofu and broccoli until the edges are browned.",
      "Simmer curry paste with coconut milk, stock, and soy sauce.",
      "Cook noodles separately until just tender.",
      "Ladle broth over noodles and finish with tofu, broccoli, coriander, sesame, chilli, and lime."
    ]
  },
  {
    slug: "wild-garlic-rigatoni",
    title: "Wild Garlic Rigatoni",
    duration: "22 min",
    category: "Pasta",
    image: "/images/WILD GARLIC RIGATONI.png",
    height: "h-[26rem]",
    accent: "bg-emerald-100 text-emerald-800",
    summary:
      "Rigatoni coated in a vivid wild garlic sauce with lemon zest, olive oil, chilli flakes, and crisp crumbs.",
    ingredients: [
      "12 oz rigatoni",
      "2 cups wild garlic or baby spinach",
      "1/2 cup basil leaves",
      "1/3 cup parmesan or pecorino",
      "1 lemon, zested",
      "1/3 cup olive oil",
      "1/2 cup toasted breadcrumbs",
      "Chilli flakes, salt, and black pepper"
    ],
    instructions: [
      "Boil rigatoni until al dente, reserving pasta water.",
      "Blend wild garlic, basil, cheese, lemon zest, olive oil, salt, and pepper.",
      "Toss the hot pasta with sauce and a splash of pasta water until glossy.",
      "Serve with breadcrumbs, chilli flakes, extra lemon zest, and olive oil."
    ]
  },
  {
    slug: "brothy-chickpea-rice-soup",
    title: "Brothy Chickpea & Rice Soup",
    duration: "33 min",
    category: "Soup",
    image: "/images/BROTHY CHICKPEA + RICE SOUP.png",
    height: "h-[28rem]",
    accent: "bg-amber-100 text-amber-800",
    summary:
      "A golden, lemony chickpea and rice soup with carrot, coriander, red chilli, and a peppery olive oil finish.",
    ingredients: [
      "1 can chickpeas, drained",
      "3/4 cup short-grain rice",
      "1 carrot, finely diced",
      "1 onion, finely chopped",
      "2 garlic cloves, minced",
      "5 cups vegetable stock",
      "1 lemon, juiced",
      "Coriander, red chilli, olive oil, salt, and pepper"
    ],
    instructions: [
      "Soften onion, carrot, and garlic in olive oil until fragrant.",
      "Add chickpeas, rice, and stock, then simmer until the rice is tender.",
      "Mash a few chickpeas into the broth to thicken it slightly.",
      "Finish with lemon juice, coriander, chilli, black pepper, and a drizzle of olive oil."
    ]
  },
  {
    slug: "caramelised-onion-sun-dried-tomato-brown-butter-pasta",
    title: "Caramelised Onion, Sun-Dried Tomato & Brown Butter Pasta",
    duration: "36 min",
    category: "Pasta",
    image: "/images/CARAMELISED ONION, SUN-DRIED TOMATO + BROWN BUTTER PASTA.png",
    height: "h-[31rem]",
    accent: "bg-orange-100 text-orange-800",
    summary:
      "Ruffled pasta folded through jammy onions, sun-dried tomatoes, brown butter, herbs, and parmesan.",
    ingredients: [
      "12 oz mafaldine or pappardelle",
      "2 yellow onions, thinly sliced",
      "1/2 cup sun-dried tomatoes, chopped",
      "4 tbsp butter",
      "2 garlic cloves, minced",
      "1/2 cup parmesan",
      "1/2 cup reserved pasta water",
      "Parsley, black pepper, and flaky salt"
    ],
    instructions: [
      "Caramelise onions slowly in olive oil until deep golden and sweet.",
      "Brown the butter in a wide pan, then add garlic and sun-dried tomatoes.",
      "Boil pasta until al dente and reserve pasta water.",
      "Toss pasta with onions, brown butter, tomatoes, parmesan, and pasta water until glossy."
    ]
  },
  {
    slug: "creamy-tom-yum",
    title: "Creamy Tom Yum",
    duration: "29 min",
    category: "Seafood",
    image: "/images/CREAMY TOM YUM.png",
    height: "h-[29rem]",
    accent: "bg-rose-100 text-rose-800",
    summary:
      "A silky, spicy-sour tom yum with prawns, mushrooms, cherry tomatoes, lime leaves, coriander, and coconut cream.",
    ingredients: [
      "12 large prawns, peeled",
      "1 cup mushrooms, sliced",
      "1 cup cherry tomatoes, halved",
      "2 tbsp tom yum paste",
      "1 can coconut milk",
      "2 cups seafood or vegetable stock",
      "3 makrut lime leaves",
      "Lemongrass, lime juice, coriander, and red chilli"
    ],
    instructions: [
      "Simmer tom yum paste, lemongrass, lime leaves, stock, and coconut milk.",
      "Add mushrooms and tomatoes, then cook until just softened.",
      "Add prawns and simmer gently until pink and tender.",
      "Balance with lime juice, then finish with coriander and sliced red chilli."
    ]
  },
  {
    slug: "french-onion-butter-bean-soup",
    title: "French Onion & Butter Bean Soup",
    duration: "48 min",
    category: "Soup",
    image: "/images/FRENCH ONION + BUTTER BEAN SOUP.png",
    height: "h-[30rem]",
    accent: "bg-amber-100 text-amber-800",
    summary:
      "Deeply caramelised onions and creamy butter beans under toasted bread, melted cheese, parsley, and black pepper.",
    ingredients: [
      "4 yellow onions, thinly sliced",
      "1 can butter beans, drained",
      "4 cups vegetable or beef stock",
      "2 tbsp butter",
      "1 tbsp balsamic vinegar",
      "4 slices baguette",
      "1 cup grated Gruyere or mature cheddar",
      "Parsley, thyme, salt, and black pepper"
    ],
    instructions: [
      "Cook onions slowly in butter until soft, sticky, and deeply caramelised.",
      "Add thyme, balsamic vinegar, butter beans, and stock, then simmer until rich.",
      "Toast baguette slices and top with grated cheese.",
      "Float the cheesy toast over the soup and broil until bubbling, then finish with parsley."
    ]
  }
];

export const getRecipe = (slug: string) => recipes.find((recipe) => recipe.slug === slug);
