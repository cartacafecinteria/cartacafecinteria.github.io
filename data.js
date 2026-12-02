/* =========================================================
   CAFÉ CINTERÍA — datos de la carta y funcionamiento
   Para cambiar un precio o producto, edita solo el bloque MENU.
   Precio: número (2.40), o [media, entera] para panes y extras.
   ========================================================= */

const MENU = [
  {
    id: "cafes", tab: { es: "Cafés", en: "Coffee" }, img: "assets/latte-art.jpg", icon: "cup",
    cats: [
      { title: { es: "Café de Especialidad", en: "Specialty Coffee" },
        note: { es: "Nuestros Cafés son de granos 100% Arábica", en: "Our coffees are 100% Arabica beans" },
        items: [
          { n: { es: "Café", en: "Coffee" }, d: { es: "(Solo, con leche, espresso, americano, etc...)", en: "(Black, with milk, espresso, americano, etc...)" }, p: 1.60 },
          { n: { es: "Café XL", en: "XL Coffee" }, d: { es: "(Tu café preferido en la taza más grande)", en: "(Your favourite coffee in the biggest cup)" }, p: 1.90 },
          { n: { es: "Doble Espresso", en: "Double Espresso" }, d: { es: "(Mejor que un espresso, uno doble)", en: "(Better than one espresso: a double)" }, p: 2.20 },
          { n: { es: "Flat White", en: "Flat White" }, d: { es: "(Doble espresso con leche vaporizada)", en: "(Double espresso with steamed milk)" }, p: 2.40 },
          { n: { es: "Café Invitado", en: "Guest Coffee" }, d: { es: "Cada semana un café de origen nuevo. Pídelo con tu elaboración preferida por +0,20€", en: "A new single-origin coffee every week. Order it any way you like for +€0.20" }, extra: 0.20 },
          { n: { es: "Capuccino", en: "Cappuccino" }, d: { es: "(Shot de espresso y leche montada al vapor)", en: "(Espresso shot and steam-frothed milk)" }, p: 2.00 }
        ],
        tip: { es: "Todos los cafés que tomas aquí, te los puedes llevar a casa para la cafetera que prefieras.", en: "Every coffee you drink here, you can take home for the coffee maker of your choice." } },
      { title: { es: "Cafés Especiales", en: "Special Coffees" },
        items: [
          { n: { es: "Carajillo", en: "Carajillo" }, p: 2.00 },
          { n: { es: "Capuccino Aroma", en: "Flavoured Cappuccino" }, d: { es: "(Vainilla, cacao, canela o caramelo)", en: "(Vanilla, cocoa, cinnamon or caramel)" }, p: 2.50 },
          { n: { es: "Moka", en: "Mocha" }, d: { es: "(Combinación de leche, café y chocolate)", en: "(A mix of milk, coffee and chocolate)" }, p: 3.00 },
          { n: { es: "Latte Macchiato", en: "Latte Macchiato" }, d: { es: "(Leche cremada con un toque de café)", en: "(Creamy milk with a touch of coffee)" }, p: 2.40 }
        ],
        after: [
          { n: { es: "Bebida de Avena", en: "Oat Drink" }, p: 0.40 },
          { n: { es: "Bebida de Soja", en: "Soy Drink" }, p: 0.40 },
          { n: { es: "Leche Condensada", en: "Condensed Milk" }, p: 0.10 }
        ] },
      { title: { es: "Café de Filtro", en: "Filter Coffee" },
        note: { es: "Café claro y suave. No necesita azúcar ni leche.", en: "Light and smooth coffee. No sugar or milk needed." },
        items: [
          { n: { es: "Batch Brew", en: "Batch Brew" }, d: { es: "(Nuestro café filtrado preparado fresco a diario)", en: "(Our filter coffee, freshly brewed every day)" }, p: 2.50 }
        ] }
    ]
  },
  {
    id: "bebidas", tab: { es: "Tés y Bebidas", en: "Tea & Drinks" }, img: "assets/cold-brew-calle.jpg", icon: "leaf",
    cats: [
      { title: { es: "Bebidas Calientes", en: "Hot Drinks" },
        note: { es: "Sin café", en: "No coffee" },
        items: [
          { n: { es: "Matcha Ceremonial", en: "Ceremonial Matcha" }, p: 3.50 },
          { n: { es: "Chai Latte", en: "Chai Latte" }, p: 2.80 },
          { n: { es: "Cacao Latte", en: "Cacao Latte" }, d: { es: "Cacao Puro 100% (Natural desgrasado) | Origen Perú", en: "100% Pure Cacao (Natural, defatted) | Origin: Peru" }, p: 2.50 },
          { n: { es: "Colacao", en: "Colacao" }, p: 1.80 },
          { n: { es: "Colacao XL", en: "Colacao XL" }, p: 2.30 }
        ] },
      { title: { es: "Tés e Infusiones", en: "Teas & Infusions" },
        items: [
          { n: { es: "Manzanilla", en: "Chamomile" }, p: 1.70 },
          { n: { es: "Poleo", en: "Pennyroyal Mint" }, p: 1.70 },
          { n: { es: "Tila", en: "Linden" }, p: 1.70 },
          { n: { es: "Té Rojo Pu-Erh", en: "Pu-Erh Red Tea" }, p: 2.00 },
          { n: { es: "Té Rojo Crema de Fresas", en: "Strawberry Cream Red Tea" }, d: { es: "(Trozos de coco y fresas, hojas de fresas y aromas)", en: "(Coconut and strawberry pieces, strawberry leaves and flavourings)" }, p: 2.00 },
          { n: { es: "Té Verde Gun-Powder", en: "Gun-Powder Green Tea" }, p: 2.00 },
          { n: { es: "Té Verde Fruta de la Pasión y Mango", en: "Passion Fruit & Mango Green Tea" }, d: { es: "(Mezcla exótica de sabores tropicales, piña, mango, pétalos de naranja, pétalos de rosa y aroma)", en: "(Exotic blend of tropical flavours, pineapple, mango, orange petals, rose petals and flavouring)" }, p: 2.00 },
          { n: { es: "Té Negro Earl Grey", en: "Earl Grey Black Tea" }, d: { es: "(Clásico inglés: Té negro y aroma natural de bergamota)", en: "(English classic: Black tea with natural bergamot flavour)" }, p: 2.00 },
          { n: { es: "Té Negro Pakistaní", en: "Pakistani Black Tea" }, d: { es: "(Intenso sabor a especias: Canela, jengibre y aroma - Recomendamos tomar con leche)", en: "(Intense spiced flavour: Cinnamon, ginger and flavouring - We recommend it with milk)" }, p: 2.00 },
          { n: { es: "Rooibos Frambuesa y Vainilla", en: "Raspberry & Vanilla Rooibos" }, p: 2.00 },
          { n: { es: "Rooibos Relax", en: "Rooibos Relax" }, d: { es: "(Flor de azahar, valeriana, manzana y aroma)", en: "(Orange blossom, valerian, apple and flavouring)" }, p: 2.00 },
          { n: { es: "Rooibos Alhambra", en: "Rooibos Alhambra" }, p: 2.00 }
        ] },
      { title: { es: "Con Fruta", en: "With Fruit" },
        items: [
          { n: { es: "Smoothie de Fruta Natural", en: "Fresh Fruit Smoothie" }, d: { es: "(Sabores bajo disponibilidad y temporada)", en: "(Flavours subject to availability and season)" }, p: 4.50 },
          { n: { es: "Zumo de Naranja Natural", en: "Fresh Orange Juice" }, p: 2.30 },
          { n: { es: "Zumo de Naranja Nat. XL", en: "Fresh Orange Juice XL" }, p: 3.30 }
        ] },
      { title: { es: "Bebidas Frías", en: "Cold Drinks" },
        note: { es: "Servidas con hielo", en: "Served with ice" },
        items: [
          { n: { es: "Cold Brew", en: "Cold Brew" }, d: { es: "(24h. de maceración) *En temporada", en: "(24h steeping) *In season" }, p: 3.00, img: "assets/cold-brew.jpg" },
          { n: { es: "Iced Latte", en: "Iced Latte" }, p: 2.50 },
          { n: { es: "Iced Latte Aroma", en: "Flavoured Iced Latte" }, d: { es: "(Vainilla o Caramelo)", en: "(Vanilla or Caramel)" }, p: 3.00 },
          { n: { es: "Iced Matcha Latte Ceremonial", en: "Ceremonial Iced Matcha Latte" }, p: 4.00 },
          { n: { es: "Iced Chai Latte", en: "Iced Chai Latte" }, p: 3.00 },
          { n: { es: "Frappé", en: "Frappé" }, p: 4.00 },
          { n: { es: "Frappé Moka", en: "Mocha Frappé" }, p: 4.00 },
          { n: { es: "Affogato", en: "Affogato" }, d: { es: "(Bola de helado de vainilla ahogada en intenso café doble espresso)", en: "(Scoop of vanilla ice cream drowned in an intense double espresso)" }, p: 3.50 }
        ] }
    ]
  },
  {
    id: "desayunos", tab: { es: "Desayunos", en: "Breakfast" }, img: "assets/combo-multicereal.jpg", icon: "bread",
    cats: [
      { title: { es: "Panes", en: "Bread" }, half: true,
        note: { es: "El precio incluye: AOVE, Tomate, Patés, Mantequilla...", en: "Price includes: Extra virgin olive oil, Tomato, Pâtés, Butter..." },
        items: [
          { n: { es: "Viena o Pan", en: "Vienna or Bread" }, p: [1.30, 2.00] },
          { n: { es: "Integral 100%", en: "100% Wholemeal" }, p: [1.40, 2.00] },
          { n: { es: "Chapata Multicereal", en: "Multigrain Ciabatta" }, p: [null, 1.60] },
          { n: { es: "Rebanada (maíz & chía)", en: "Slice (corn & chia)" }, p: [null, 1.70] },
          { n: { es: "Mollete Ecijano", en: "Mollete Ecijano (local soft roll)" }, p: [null, 1.60] },
          { n: { es: "Bagels", en: "Bagels" }, p: [null, 2.10] },
          { n: { es: "Pan (SIN GLUTEN)", en: "Bread (GLUTEN FREE)" }, p: [null, 2.10] }
        ] },
      { title: { es: "Extras", en: "Extras" }, half: true,
        items: [
          { n: { es: "Aguacate", en: "Avocado" }, p: [1.40, 1.80] },
          { n: { es: "Atún", en: "Tuna" }, p: [1.40, 1.60] },
          { n: { es: "Carne Mechá", en: "Carne Mechá (stuffed pork loin)" }, p: [1.70, 2.40] },
          { n: { es: "Jamón York", en: "Cooked Ham" }, p: [0.50, 0.90] },
          { n: { es: "Pechuga de Pavo", en: "Turkey Breast" }, p: [0.60, 1.00] },
          { n: { es: "Lomo de Orza", en: "Lomo de Orza (preserved pork loin)" }, p: [1.40, 2.00] },
          { n: { es: "Jamón Ibérico de Cebo", en: "Iberian Ham (Cebo)" }, p: [1.80, 2.40] },
          { n: { es: "Queso curado de Oveja", en: "Cured Sheep's Cheese" }, p: [1.80, 3.00] },
          { n: { es: "Queso Gouda fundido", en: "Melted Gouda Cheese" }, p: [0.60, 0.80] },
          { n: { es: "Queso Crema", en: "Cream Cheese" }, p: [null, 1.00] },
          { n: { es: "Salmón Ahumado", en: "Smoked Salmon" }, p: [1.80, 3.00] },
          { n: { es: "Huevo Revuelto", en: "Scrambled Egg" }, p: [1.50, 2.00] },
          { n: { es: "Manteca Colorá", en: "Manteca Colorá (spiced pork lard)" }, p: 0.50, portion: true },
          { n: { es: "Mantequilla LORENZANA®", en: "LORENZANA® Butter" }, p: 0.50, portion: true }
        ] },
      { title: { es: "Croissants", en: "Croissants" },
        items: [
          { n: { es: "Simple", en: "Plain" }, p: 2.00, img: "assets/croissants.jpg" },
          { n: { es: "Mixto", en: "Ham & Cheese" }, d: { es: "(York & Queso Fundido)", en: "(Cooked Ham & Melted Cheese)" }, p: 3.50 },
          { n: { es: "Mantequilla y Mermelada", en: "Butter and Jam" }, p: 2.50 },
          { n: { es: "Croissant Dulce", en: "Sweet Croissant" }, d: { es: "(Nutella, Kinder, Pistacho, etc.)", en: "(Nutella, Kinder, Pistachio, etc.)" }, p: 3.50 }
        ] },
      { title: { es: "Desayunos Especiales · Nuestros Combos", en: "Special Breakfasts · Our Combos" },
        note: { es: "CAFÉ O INFUSIÓN + ZUMO DE NARANJA + ... *No incluyen cafés especiales. *No se modifican ingredientes.", en: "COFFEE OR TEA + ORANGE JUICE + ... *Special coffees not included. *Ingredients cannot be changed." },
        combos: [
          { n: 1, t: { es: "Multicereal", en: "Multigrain" }, d: { es: "con Queso crema, Tomate en rodajas y Atún", en: "with Cream cheese, Sliced tomato and Tuna" }, p: 6.00, img: "assets/combo-multicereal.jpg" },
          { n: 2, t: { es: "Bagel", en: "Bagel" }, d: { es: "con Queso crema, Salmón ahumado y Brotes frescos", en: "with Cream cheese, Smoked salmon and Fresh sprouts" }, p: 6.50 },
          { n: 3, t: { es: "Rebanada de Maíz", en: "Corn Bread Slice" }, d: { es: "con Huevo revuelto y Jamón ibérico", en: "with Scrambled egg and Iberian ham" }, p: 6.50 },
          { n: 4, t: { es: "Croissant Mixto", en: "Ham & Cheese Croissant" }, d: { es: "con Jamón York & Queso fundido", en: "with Cooked ham & Melted cheese" }, p: 6.00 },
          { n: 5, t: { es: "Mollete Ecijano", en: "Mollete Ecijano" }, d: { es: "con Lomo de orza y Queso fundido", en: "with Lomo de orza (preserved pork loin) and Melted cheese" }, p: 6.00 },
          { n: 6, t: { es: "Mollete Ecijano", en: "Mollete Ecijano" }, d: { es: "con Jamón ibérico y Queso curado de oveja", en: "with Iberian ham and Cured sheep's cheese" }, p: 6.50 }
        ] }
    ]
  },
  {
    id: "crepes", tab: { es: "Crepes y Gofres", en: "Crepes & Waffles" }, img: "assets/gofre.jpg", icon: "waffle",
    cats: [
      { title: { es: "Crepes, Gofres y Tortitas · A tu Gusto", en: "Crepes, Waffles & Pancakes · Your Way" },
        note: { es: "En desayunos y meriendas (1 crema + 1 topping)", en: "For breakfast and afternoon snack (1 spread + 1 topping)" },
        items: [
          { n: { es: "Gofre", en: "Waffle" }, p: 4.00, img: "assets/gofre.jpg" },
          { n: { es: "Tortitas", en: "Pancakes" }, p: 4.00, img: "assets/tortitas.jpg" },
          { n: { es: "Crepes", en: "Crepes" }, p: 4.00 }
        ],
        chips: [
          { label: { es: "Cremas", en: "Spreads" }, list: { es: ["Nutella", "Chocolate Blanco", "Kinder Bueno", "Pistacho", "Lotus", "Dulce de Leche", "Caramelo", "Miel"], en: ["Nutella", "White Chocolate", "Kinder Bueno", "Pistachio", "Lotus", "Dulce de Leche", "Caramel", "Honey"] } },
          { label: { es: "Toppings", en: "Toppings" }, list: { es: ["Filipinos", "Galleta Lotus", "Oreo", "ChipsAhoy!", "Lacasitos", "Nubes", "Nueces"], en: ["Filipinos", "Lotus Biscuit", "Oreo", "ChipsAhoy!", "Lacasitos", "Marshmallows", "Walnuts"] } }
        ],
        after: [
          { n: { es: "Helado Artesano", en: "Artisan Ice Cream" }, d: { es: "(Vainilla, Chocolate, Pistacho)", en: "(Vanilla, Chocolate, Pistachio)" }, extra: 1.50 },
          { n: { es: "Fruta de Temporada", en: "Seasonal Fruit" }, extra: 1.50 }
        ] },
      { title: { es: "Crepes Salados", en: "Savoury Crepes" },
        items: [
          { n: { es: "Mixto", en: "Ham & Cheese" }, d: { es: "(York & Queso)", en: "(Cooked Ham & Cheese)" }, p: 4.50 },
          { n: { es: "Nórdico", en: "Nordic" }, d: { es: "(Queso crema, Salmón Ahumado y Brotes frescos)", en: "(Cream cheese, Smoked Salmon and Fresh sprouts)" }, p: 5.50 },
          { n: { es: "Holandés", en: "Dutch" }, d: { es: "(Mantequilla, Pavo, Queso Fundido, Huevo y Aguacate)", en: "(Butter, Turkey, Melted Cheese, Egg and Avocado)" }, p: 6.00 }
        ] }
    ]
  }
];

/* Productos destacados (todos son de la carta real) */
const SPECIALS = [
  { img: "assets/combo-multicereal.jpg", n: { es: "Cintería 1", en: "Cintería 1" }, d: { es: "Multicereal con Queso crema, Tomate en rodajas y Atún. Café o infusión + zumo de naranja.", en: "Multigrain with Cream cheese, Sliced tomato and Tuna. Coffee or tea + orange juice." }, p: 6.00 },
  { img: "assets/gofre.jpg", n: { es: "Gofre a tu gusto", en: "Waffle, your way" }, d: { es: "A tu gusto: 1 crema + 1 topping.", en: "Your way: 1 spread + 1 topping." }, p: 4.00 },
  { img: "assets/cold-brew.jpg", n: { es: "Cold brew", en: "Cold brew" }, d: { es: "24h. de maceración. *En temporada", en: "24h steeping. *In season" }, p: 3.00 }
];

/* Reseñas reales de Google (texto exacto, sin cambiar nada) */
const RATING = { value: 4.7, count: 247 }; // comprobar de vez en cuando en Google Maps
const REVIEWS = [
  { name: "Ricardo Ballano", meta: "Local Guide", stars: 5, lang: "es",
    text: "Cafés selectos.\nDulces deliciosos.\nUna atención excelente.\nPregunta por la selección de cafés y llévate alguno.\nLa tartas merecen fotos y adopción !!!!" },
  { name: "Helen Alman", meta: "Local Guide", stars: 5, lang: "en",
    text: "The coffee is so good, I had 5 cups during the course of the day. All of the staff were so friendly and engaging. And the cheesecake was as described in a previous review, so moist and not too sweet. The whole experience is highly recommended" },
  { name: "Sara", meta: "", stars: 5, lang: "es",
    text: "El café más bueno de toda Écija sin duda. El jamón recién cortado está riquísimo y el servicio es un encanto. El olor a dulces artesanos es indescriptible. Sin duda volveremos!!" },
  { name: "Martin Thow", meta: "", stars: 5, lang: "en",
    text: "Best coffee in Écija, José (owner) is very passionate about coffee from buying the best beans available to making the perfect coffee. Check it out for yourself in the centre of Écija" },
  { name: "Juanca Domínguez", meta: "Local Guide", stars: 5, lang: "es",
    text: "Es un gusto poder tomar un buen café de especialidad en el centro de Écija.\n\nPedimos un flat white y un café con leche, ambos fueron perfectamente servidos por el barista.\n\nTambién pudimos degustar un gofre y una cookie de Lotus.\n\nExperiencia 100% recomendable." }
];
const GOOGLE_URL = "https://www.google.com/maps/place/Caf%C3%A9+Cinter%C3%ADa/@37.540359,-5.0794591,17z/data=!4m8!3m7!1s0xd12cb7429750a07:0xf251b5d731585007!8m2!3d37.540359!4d-5.0794591!9m1!1b1!16s%2Fg%2F11rc0h9tz0";

// Abre directamente la ventana de "Escribir una reseña" de la ficha (place ID comprobado)
const WRITE_REVIEW_URL = "https://search.google.com/local/writereview?placeid=ChIJBwp1KXTLEg0RB1BYMde1UfI";

/* Horario (confirmado). 0 = domingo */
const HOURS = [
  { days: [1, 2, 3, 4, 5], label: { es: "Lunes a viernes", en: "Monday to Friday" }, time: "8:00–13:00 · 16:00–20:00" },
  { days: [6], label: { es: "Sábado", en: "Saturday" }, time: "8:30–13:00" },
  { days: [0], label: { es: "Domingo", en: "Sunday" }, time: { es: "Cerrado", en: "Closed" } }
];

/* Aviso de cierre (vacaciones, festivos, obras...). null = sin aviso.
   Ejemplo:
   const CLOSURE = { from: "2027-08-01", to: "2027-08-15",
     note: { es: "Cerramos por vacaciones del 1 al 15 de agosto. ¡Nos vemos a la vuelta!",
             en: "We're closed for holidays from 1 to 15 August. See you when we're back!" } };
   El aviso sale arriba en la web y en la carta desde 14 días antes hasta el último día de cierre,
   y esos días la pastilla de horario dice "Cerrado · abre el 16 de agosto a las 8:00". */
const CLOSURE = null;

/* Textos de la web */
const TEXT = {
  navMenu: { es: "Carta", en: "Menu" },
  navVisit: { es: "Visítanos", en: "Visit" },
  heroTitle: { es: "Café de especialidad<br>en la calle <em>Cintería</em>.", en: "Specialty coffee<br>on <em>Cintería</em> street." },
  heroSub: { es: "Granos 100% arábica, desayunos y dulces en el centro de Écija.", en: "100% Arabica coffee, breakfast and sweet treats in the heart of Écija." },
  ctaMenu: { es: "Ver nuestra carta", en: "See our menu" },
  ctaVisit: { es: "Cómo llegar", en: "Find us" },
  ctaDirections: { es: "Cómo llegar", en: "Get directions" },
  v1: { es: "Granos 100% arábica", en: "100% Arabica beans" },
  v2: { es: "Un café de origen nuevo cada semana", en: "A new single-origin coffee every week" },
  v3: { es: "Llévate tu café favorito a casa", en: "Take your favourite coffee home" },
  specEyebrow: { es: "De nuestra carta", en: "From our menu" },
  specTitle: { es: "Para empezar bien el día", en: "A good way to start the day" },
  menuEyebrow: { es: "Carta", en: "Menu" },
  menuTitle: { es: "Nuestra carta", en: "Our menu" },
  aboutEyebrow: { es: "Sobre nosotros", en: "About us" },
  aboutTitle: { es: "Cintería", en: "Cintería" },
  aboutP1: { es: "Cafetería de especialidad en la calle Cintería, en el centro de Écija. Todos nuestros cafés son de granos 100% arábica, cada semana tenemos un café de origen invitado y cualquier café que pruebes aquí te lo puedes llevar a casa para tu cafetera.", en: "A specialty coffee shop on Cintería street, in the centre of Écija. All our coffee is 100% Arabica, we feature a new single-origin guest coffee every week, and any coffee you try here can be taken home for your own coffee maker." },
  cafecito: { es: "Llevamos nuestro café hasta tu evento. Pídenos información para contratarlo.", en: "We bring our coffee to your event. Ask us for details." },
  visitEyebrow: { es: "Visítanos", en: "Visit us" },
  half: { es: "Media", en: "Half" },
  whole: { es: "Entera", en: "Whole" },
  portion: { es: "porción", en: "portion" },
  extraLabel: { es: "Extra", en: "Extra" },
  combo: { es: "Cintería", en: "Cintería" },
  bandTitle: { es: "La carta,<br><em>en tu móvil.</em>", en: "Our menu,<br><em>on your phone.</em>" },
  bandText: { es: "Cafés, desayunos, crepes y bebidas, en español e inglés.", en: "Coffee, breakfast, crepes and drinks, in Spanish and English." },
  reviewsEyebrow: { es: "Opiniones en Google", en: "Google reviews" },
  reviewsTitle: { es: "Lo que dicen<br>de <em>nosotros.</em>", en: "What people<br><em>say about us.</em>" },
  reviewsSwipe: { es: "Desliza para leer más", en: "Swipe to read more" },
  openMaps: { es: "Abrir en Google Maps", en: "Open in Google Maps" },
  reviewsCount: { es: "reseñas", en: "reviews" },
  reviewsAll: { es: "Ver todas en Google", en: "See all on Google" },
  reviewWrite: { es: "Déjanos tu reseña", en: "Leave us a review" },
  reviewGoogle: { es: "Reseña de Google", en: "Google review" },
  backWeb: { es: "Volver a la web", en: "Back to website" },
  openNow: { es: "Abierto · cierra a las {t}", en: "Open · closes at {t}" },
  opensAt: { es: "Cerrado · abre a las {t}", en: "Closed · opens at {t}" },
  opensDay: { es: "Cerrado · abre {d} a las {t}", en: "Closed · opens {d} at {t}" },
  tomorrow: { es: "mañana", en: "tomorrow" },
  onDay: { es: "el {d}", en: "on {d}" },
  days: { es: ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"], en: ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
  navReviews: { es: "Opiniones", en: "Reviews" },
  navSections: { es: "Secciones", en: "Sections" },
  navCats: { es: "Categorías", en: "Categories" },
  gallery: { es: "Galería", en: "Gallery" },
  prev: { es: "Anterior", en: "Previous" },
  next: { es: "Siguiente", en: "Next" },
  nfTitle: { es: "Esta página<br>no está en <em>la carta.</em>", en: "This page<br>isn't on <em>the menu.</em>" },
  nfText: { es: "Puede que el enlace esté mal escrito o que la página ya no exista.", en: "The link may be mistyped, or the page no longer exists." },
  nfHome: { es: "Ir a la portada", en: "Go to the home page" },
  mapLoad: { es: "Ver mapa", en: "Show map" },
  mapNote: { es: "El mapa es de Google y, al abrirlo, Google puede usar cookies.", en: "The map is provided by Google, which may set cookies when it opens." },
  mapTitle: { es: "Mapa · Café Cintería", en: "Map · Café Cintería" },
  facadeAlt: { es: "Fachada de Café Cintería", en: "Café Cintería from the street" },
  seeWeb: { es: "Conoce Cintería", en: "About Cintería" },
  toTop: { es: "Volver arriba", en: "Back to top" },
  marquee: { es: ["Granos 100% Arábica", "Café invitado cada semana", "Desayunos y meriendas", "Calle Cintería · Écija", "Llévate tu café a casa"], en: ["100% Arabica beans", "A new guest coffee every week", "Breakfast & afternoon treats", "Cintería street · Écija", "Take your coffee home"] }
};
const HTML_KEYS = ["heroTitle", "bandTitle", "reviewsTitle", "nfTitle"];

/* ---------- Utilidades compartidas ---------- */
let lang = "es";
try {
  const saved = localStorage.getItem("cinteria-lang");
  if (saved === "es" || saved === "en") lang = saved;
  else if (!(navigator.language || "es").toLowerCase().startsWith("es")) lang = "en";
} catch (e) {}

const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const tr = (o) => (o && typeof o === "object" && !Array.isArray(o) ? o[lang] : o);
const money = (v) => (lang === "es" ? v.toFixed(2).replace(".", ",") + " €" : "€" + v.toFixed(2));

function setLang(l) {
  lang = l;
  try { localStorage.setItem("cinteria-lang", lang); } catch (e) {}
}

function applyText() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => {
    const k = el.dataset.t;
    if (!TEXT[k]) return;
    if (HTML_KEYS.includes(k)) el.innerHTML = TEXT[k][lang];
    else el.textContent = TEXT[k][lang];
  });
  // Atributos que no se ven pero se leen (lectores de pantalla, títulos, alt)
  document.querySelectorAll("[data-ta]").forEach((el) => {
    el.dataset.ta.split(",").forEach((pair) => {
      const [attr, k] = pair.split(":");
      if (TEXT[k]) el.setAttribute(attr, TEXT[k][lang]);
    });
  });
  document.querySelectorAll(".lang button").forEach((b) => b.classList.toggle("on", b.dataset.lang === lang));
  renderNotice();
}

/* Día y minuto actuales en Écija (aunque el móvil esté en otra zona horaria) */
function nowEcija() {
  const d = new Date();
  try {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "Europe/Madrid", weekday: "short", hour: "numeric", minute: "numeric", hourCycle: "h23" })
      .formatToParts(d).map((x) => [x.type, x.value]));
    return { day: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(p.weekday), min: Number(p.hour) * 60 + Number(p.minute) };
  } catch (e) {
    return { day: d.getDay(), min: d.getHours() * 60 + d.getMinutes() };
  }
}

/* Tramos de un día en minutos: "8:00–13:00 · 16:00–20:00" → [[480,780],[960,1200]] */
function rangesOf(day) {
  const h = HOURS.find((x) => x.days.includes(day));
  if (!h || typeof h.time !== "string") return [];
  return h.time.split("·").map((s) => s.trim().split("–").map((t) => { const [a, b] = t.split(":"); return Number(a) * 60 + Number(b); }));
}
const hhmm = (m) => `${Math.floor(m / 60)}:${String(m % 60).padStart(2, "0")}`;
const fill = (s, o) => s.replace(/\{(\w)\}/g, (_, k) => o[k]);

function hoursHTML() {
  const today = nowEcija().day;
  return HOURS.map((h) => {
    const on = h.days.includes(today) ? ' class="today"' : "";
    return `<dt${on}>${esc(tr(h.label))}</dt><dd${on}>${esc(tr(h.time))}</dd>`;
  }).join("");
}

/* Fechas "AAAA-MM-DD" en Écija, para el aviso de cierre */
function todayEcija() {
  try { return new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()); }
  catch (e) { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; }
}
function addDays(ds, n) { const d = new Date(ds + "T12:00:00Z"); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
const isClosedDate = (ds) => !!CLOSURE && ds >= CLOSURE.from && ds <= CLOSURE.to;
const longDate = (ds) => new Intl.DateTimeFormat(lang === "es" ? "es-ES" : "en-GB", { day: "numeric", month: "long", timeZone: "UTC" }).format(new Date(ds + "T12:00:00Z"));

/* ¿Abierto ahora? Devuelve { open, text } */
function openStatus() {
  const { day, min } = nowEcija();
  const today = todayEcija();
  if (!isClosedDate(today)) {
    const r = rangesOf(day);
    const cur = r.find(([a, b]) => min >= a && min < b);
    if (cur) return { open: true, text: fill(tr(TEXT.openNow), { t: hhmm(cur[1]) }) };
    const later = r.find(([a]) => a > min);
    if (later) return { open: false, text: fill(tr(TEXT.opensAt), { t: hhmm(later[0]) }) };
  }
  for (let i = 1; i <= 120; i++) {
    const ds = addDays(today, i), nd = (day + i) % 7, nr = rangesOf(nd);
    if (!nr.length || isClosedDate(ds)) continue;
    const d = i === 1 ? tr(TEXT.tomorrow)
      : fill(tr(TEXT.onDay), { d: i < 7 ? TEXT.days[lang][nd] : longDate(ds) });
    return { open: false, text: fill(tr(TEXT.opensDay), { d, t: hhmm(nr[0][0]) }) };
  }
  return { open: false, text: "" };
}

/* Franja de aviso arriba (solo si hay CLOSURE y estamos en fechas) */
function renderNotice() {
  let el = document.getElementById("notice");
  const today = todayEcija();
  const show = CLOSURE && today >= addDays(CLOSURE.from, -14) && today <= CLOSURE.to;
  if (!show) { if (el) el.remove(); return; }
  if (!el) {
    el = document.createElement("p");
    el.id = "notice"; el.className = "notice"; el.setAttribute("role", "status");
    const bar = document.querySelector(".topbar");
    bar ? bar.after(el) : document.body.prepend(el);
  }
  el.textContent = tr(CLOSURE.note);
}

function renderToday() {
  const el = document.getElementById("today");
  if (!el) return;
  const s = openStatus();
  el.textContent = s.text;
  el.closest(".today-pill").classList.toggle("closed", !s.open);
}
setInterval(renderToday, 60000);

/* Estrellas (admite decimales: 4,7 rellena el 70% de la quinta) */
function starsHTML(v) {
  const pct = Math.max(0, Math.min(5, v)) / 5 * 100;
  const row = "★★★★★";
  return `<span class="stars" role="img" aria-label="${String(v).replace(".", lang === "es" ? "," : ".")} / 5"><span class="stars-bg">${row}</span><span class="stars-fg" style="width:${pct}%">${row}</span></span>`;
}

/* Aparición suave al hacer scroll */
const revealIO = "IntersectionObserver" in window
  ? new IntersectionObserver((entries) => entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); revealIO.unobserve(en.target); }
    }), { threshold: 0.12, rootMargin: "0px 0px -40px 0px" })
  : null;
function observeReveal(root = document) {
  root.querySelectorAll(".reveal:not(.in)").forEach((el) => (revealIO ? revealIO.observe(el) : el.classList.add("in")));
}

/* Borde de la barra al bajar */
window.addEventListener("scroll", () => { const t = $(".topbar"); if (t) t.classList.toggle("scrolled", window.scrollY > 8); }, { passive: true });
