// General ingredient guide for each menu item, built from the item name and the
// café's menu description. These are not official recipes or allergen lists.
// The café does not publish a full ingredient list; ask the café for allergens.
export const ingredientsById: Record<string, string> = {
  // Protien Series
  "protien-series--banana-bulk": "Banana, milk, peanut butter, whey protein, honey",
  "protien-series--mango-muscle": "Mango, milk, whey protein, honey",
  "protien-series--pb-power": "Peanut butter, banana, milk, whey protein",

  // Kombucha
  "kombucha--classic-kombucha": "Fermented tea, cane sugar, live kombucha cultures",
  "kombucha--ginger-kombucha": "Kombucha base, fresh ginger",
  "kombucha--rose-kombucha": "Kombucha base, rose syrup, rose petals",

  // Classics Hot Coffee
  "classics-hot-coffee--americano": "Espresso, hot water",
  "classics-hot-coffee--bullet-americano": "Espresso, hot water, butter, coconut oil",
  "classics-hot-coffee--cafe-latte": "Espresso, steamed milk, thin milk foam",
  "classics-hot-coffee--cafe-mocha": "Espresso, steamed milk, chocolate sauce",
  "classics-hot-coffee--cappuccino": "Espresso, steamed milk, thick milk foam",
  "classics-hot-coffee--citrus-espresso": "Espresso, citrus juice, citrus peel",
  "classics-hot-coffee--cortado": "Espresso, warm milk",
  "classics-hot-coffee--espresso": "Finely ground coffee, water",
  "classics-hot-coffee--flat-white": "Espresso, steamed milk, thin microfoam",
  "classics-hot-coffee--machiato": "Espresso, milk foam",

  // Iced Black Brews
  "iced-black-brews--american-sunrise": "Espresso, chilled water, ice",
  "iced-black-brews--cig-espresso": "Iced espresso blend, ice (ask the café for the full recipe)",
  "iced-black-brews--coconut-cloud-espresso": "Espresso, coconut milk, ice",
  "iced-black-brews--cold-brew": "Coarse-ground coffee, cold water, ice",
  "iced-black-brews--green-apple-espresso": "Espresso, green apple syrup, ice",
  "iced-black-brews--iced-americano": "Espresso, cold water, ice",
  "iced-black-brews--iced-spanish-latte": "Espresso, condensed milk, milk, ice",
  "iced-black-brews--iced-vietnamese": "Strong coffee, condensed milk, ice",
  "iced-black-brews--long-black": "Espresso, cold water, ice",
  "iced-black-brews--peach-sparkle-kick": "Espresso, peach syrup, sparkling water, ice",
  "iced-black-brews--ruby-affair": "Espresso, cranberry syrup, soda, ice",

  // Artisan Coffee
  "artisan-coffee--diet-coke-espresso": "Espresso, cola soft drink, ice",
  "artisan-coffee--french-press": "Coarse-ground coffee, hot water",
  "artisan-coffee--pour-over": "Freshly ground coffee, hot water",
  "artisan-coffee--tonic-espresso": "Espresso, tonic water, ice, citrus peel",

  // Classics Cold Coffee
  "classics-cold-coffee--classic-cold-coffee": "Coffee, milk, sugar, ice",
  "classics-cold-coffee--hazelnut-mocha-cold-coffee": "Coffee, milk, hazelnut syrup, chocolate, ice",
  "classics-cold-coffee--mocha-cold-coffee": "Coffee, milk, chocolate sauce, ice",

  // Frappe
  "frappe--java-chip-frappeccino": "Coffee, milk, ice, chocolate chips, whipped cream",
  "frappe--marble-frappuccino": "Coffee, milk, ice, chocolate sauce, whipped cream",
  "frappe--oreo-cookie-frappuccino": "Coffee, milk, ice, cocoa cookies, whipped cream",
  "frappe--santa-claus": "Milk, sweet syrup, ice, whipped cream",

  // Tea
  "tea--chamomile-lavender-tea": "Chamomile flowers, lavender buds, hot water",
  "tea--hot-honey-lime-tea": "Black tea, honey, lime, hot water",

  // Chai Latte
  "chai-latte--chai-hazelnut-latte": "Chai brew, milk, hazelnut syrup",
  "chai-latte--chai-latte-premium": "Chai brew, milk, ginger and whole spices",
  "chai-latte--chai-rose-latte": "Chai brew, milk, rose syrup, rose petals",
  "chai-latte--chai-vanilla-latte": "Chai brew, milk, vanilla syrup",

  // Hot Chocolates
  "hot-chocolates--belgium-dark-melody": "Belgian dark chocolate, milk",
  "hot-chocolates--belgium-meets-glazed": "Belgian chocolate, milk, sweet glaze syrup",
  "hot-chocolates--cinnamon-twist": "Belgian chocolate, milk, cinnamon",
  "hot-chocolates--cranberry-mocha-medley": "Chocolate, coffee, milk, cranberry syrup",
  "hot-chocolates--dark-meets-glazed": "Dark chocolate, milk, sweet glaze syrup",
  "hot-chocolates--deep-dark-fantasy": "Extra-dark chocolate, milk, cocoa",
  "hot-chocolates--gingerbread-delight": "Chocolate, milk, gingerbread spices",
  "hot-chocolates--xtra-dark-sliky-hot-chocolate": "Dark chocolate, milk, cocoa",

  // Thick Shakes
  "thick-shakes--apple-butterscotch": "Vanilla ice cream, milk, butterscotch sauce, apple",
  "thick-shakes--oreo-dark-chocolate": "Vanilla ice cream, milk, dark chocolate, cocoa cookies",
  "thick-shakes--strawberry-chocolate": "Vanilla ice cream, milk, strawberry, chocolate",
  "thick-shakes--vanilla-rose": "Vanilla ice cream, milk, rose syrup",

  // Real Fruit Smoothies
  "real-fruit-smoothies--avocado-honey-smoothie": "Avocado, milk, honey, ice",
  "real-fruit-smoothies--blueberry-almond-smoothie": "Blueberries, almonds, milk, honey",
  "real-fruit-smoothies--choco-banana-blast-smoothie": "Banana, milk, chocolate, cocoa",
  "real-fruit-smoothies--mango-smoothie": "Mango, milk, honey, ice",
  "real-fruit-smoothies--strawberry-silk-smoothie": "Strawberries, milk, sugar, ice",

  // Iced Tea
  "iced-tea--blueberry-ice-tea": "Tea, blueberry syrup, mango, mint, ice",
  "iced-tea--cranberry-ice-tea": "Tea, cranberry syrup, ice",
  "iced-tea--lemon-ice-tea": "Black tea, lemon, sugar, ice",
  "iced-tea--peach-ice-tea": "Tea, peach syrup, ice",
  "iced-tea--watermelon-ice-tea": "Tea, watermelon syrup, ice",

  // Ceremonial Matcha
  "ceremonial-matcha--hot-matcha": "Ceremonial-grade matcha, hot water, milk",
  "ceremonial-matcha--iced-matcha": "Ceremonial matcha, milk, ice",
  "ceremonial-matcha--iced-shaken-oat-milk-matcha": "Ceremonial matcha, oat milk, ice",

  // TCB Special
  "tcb-special--chicory-velvet": "House TCB blend (ask the café for the full recipe)",
  "tcb-special--mumbai-meri-jaan": "House TCB blend (ask the café for the full recipe)",
  "tcb-special--ocean-latte": "House TCB blend (ask the café for the full recipe)",
  "tcb-special--purani-jeans": "House TCB blend (ask the café for the full recipe)",

  // Burgers
  "burgers--korean-delight-cheese-burger": "Veggie patty, cheese, bun, lettuce, Korean-style sauce",
  "burgers--paneer-korean-smash-burger": "Paneer patty, bun, cheese, spicy Korean-style sauce, onion",
  "burgers--veg-cheese-loaded-burger": "Veggie patty, cheese, bun, lettuce, tomato, sauces",

  // Fries
  "fries--large-french-fries": "Potato fries, salt",
  "fries--loaded-hash-browns": "Potato hash browns, cheese, sauce, seasoning",

  // Garlic Bread
  "garlic-bread--cheese-stuffed-garlic-bread": "Bread, garlic butter, cheese, herbs",
  "garlic-bread--guacamole-with-toast": "Avocado, toasted bread, onion, tomato, lime",
  "garlic-bread--hummus-with-pita-bread": "Chickpea hummus, pita bread, olive oil",
  "garlic-bread--quesadilla": "Tortilla, cheese, vegetables, salsa",

  // Protien Bowls
  "protien-bowls--almond-raisins-bowl": "Oats, milk, almonds, raisins",
  "protien-bowls--nuts-n-seeds-power-bowl": "Oats, milk, mixed nuts, seeds",
  "protien-bowls--walnut-cranberry-bowl": "Oats, milk, walnuts, cranberries",
  "protien-bowls--yogurt-banana-n-seeds": "Yogurt, banana, mixed seeds",
  "protien-bowls--yogurt-cranberry-n-seeds": "Yogurt, cranberries, mixed seeds",
  "protien-bowls--yogurt-nuts-n-seeds": "Yogurt, mixed nuts, mixed seeds",

  // Sandwich
  "sandwich--jalapeno-mushroom-toast": "Toast, mushrooms, jalapeño, cheese",
  "sandwich--pesto-paneer-toast": "Toast, paneer, basil pesto, cheese",
  "sandwich--vert": "House grilled sandwich (ask the café for the filling)",

  // Nachos
  "nachos--cheesy-loaded-nachos": "Corn nachos, melted cheese, salsa, jalapeño",
  "nachos--spicy-dhamaka-nachos": "Corn nachos, cheese, spicy salsa, jalapeño, spices",

  // Dessert
  "dessert--almond-n-walnut-chocolate-ooze": "Dark chocolate, butter, flour, sugar, almonds, walnuts",
  "dessert--chocoholic-cookie": "Flour, butter, sugar, chocolate",
  "dessert--chocolate-ooze": "Dark chocolate, butter, flour, sugar",
  "dessert--walnut-banana-cake": "Banana, flour, butter, sugar, walnuts",
  "dessert--walnut-chocolate-ooze": "Dark chocolate, butter, flour, sugar, walnuts",
};
