export const LANDING_CONFIG = {
  // Enlace real de pago en Cakto
  CAKTO_CHECKOUT_URL: 'https://pay.cakto.com.br/hjbpkbo_1463774',
  // Pega aquí la URL embed de tu Mini-VSL (ej: "https://www.youtube.com/embed/VIDEO_ID?autoplay=1")
  // Déjalo vacío "" para mostrar la vista previa interactiva con imagen cálida de cocina
  VSL_EMBED_URL: 'https://www.youtube.com/embed/uPMbf-QbKiM?rel=0',
  IMAGES: {
    vslPoster: '/src/assets/images/vsl_kitchen_poster_1796579621544.jpg',
    kitchenWoman: '/src/assets/images/hero_kitchen_woman_1796579622035.jpg',
    chicken: '/src/assets/images/recipe_crispy_chicken_1796579622092.jpg',
    salmon: '/src/assets/images/recipe_lemon_salmon_1796579623136.jpg',
    brownie: '/src/assets/images/recipe_sugarfree_brownie_1796579623275.jpg',
    cheesecake: '/src/assets/images/recipe_vanilla_cheesecake_1796579623547.jpg',
  },
};

export interface RecipePreview {
  id: string;
  category: 'salada' | 'postre';
  categoryLabel: string;
  title: string;
  sugar: string;
  timeMinutes: number;
  tempCelsius: number;
  image: string;
  summary: string;
  ingredients: string[];
  steps: string[];
}

export const RECIPES: RecipePreview[] = [
  {
    id: 'pollo-parmesano',
    category: 'salada',
    categoryLabel: 'Plato salado',
    title: 'Pollo crujiente con parmesano y hierbas',
    sugar: '0 g azúcar añadida',
    timeMinutes: 14,
    tempCelsius: 190,
    image: LANDING_CONFIG.IMAGES.chicken,
    summary: 'Tiras jugosas por dentro y doradas por fuera, sin harinas refinadas ni pan rallado.',
    ingredients: [
      '300 g de pechuga o muslo de pollo en tiras',
      '40 g de queso parmesano rallado fino',
      '1 cucharada de harina de almendras o linaza dorada',
      'Romero fresco, ajo en polvo, sal y aceite de oliva',
    ],
    steps: [
      'Mezcla el parmesano con la harina de almendras, romero y una pizca de sal.',
      'Pasa el pollo ligeramente pincelado con aceite de oliva por la mezcla.',
      'Lleva a la airfryer a 190 °C durante 14 minutos, girando a la mitad.',
    ],
  },
  {
    id: 'salmon-limon',
    category: 'salada',
    categoryLabel: 'Plato salado',
    title: 'Salmón tierno al limón y eneldo',
    sugar: '0 g azúcar añadida',
    timeMinutes: 10,
    tempCelsius: 185,
    image: LANDING_CONFIG.IMAGES.salmon,
    summary: 'Listo en diez minutos, con bordes dorados, espárragos asados y un toque cítrico fresco.',
    ingredients: [
      '2 filetes de salmón fresco con piel',
      '1 manojo de espárragos verdes tiernos',
      'Rodajas finas de limón, eneldo fresco y pimienta',
      '1 cucharada de aceite de oliva virgen extra',
    ],
    steps: [
      'Seca suavemente los filetes y sazona con sal, pimienta y eneldo.',
      'Coloca los espárragos alrededor del salmón en la cesta de la airfryer.',
      'Cocina a 185 °C durante 10 minutos con rodajas de limón encima.',
    ],
  },
  {
    id: 'brownie-intenso',
    category: 'postre',
    categoryLabel: 'Postre dulce',
    title: 'Brownie intenso de cacao sin culpa',
    sugar: '0 g azúcar añadida',
    timeMinutes: 13,
    tempCelsius: 170,
    image: LANDING_CONFIG.IMAGES.brownie,
    summary: 'Centro húmedo de chocolate oscuro y borde firme para acompañar el café de la tarde.',
    ingredients: [
      '2 huevos a temperatura ambiente',
      '3 cucharadas de cacao puro sin azúcar',
      '3 cucharadas de eritritol o fruto del monje',
      '40 g de mantequilla derretida o aceite de coco + 3 cdas de harina de almendra',
    ],
    steps: [
      'Bate los huevos con el endulzante hasta integrar bien.',
      'Incorpora el cacao, la harina de almendra y la mantequilla tibia.',
      'Vierte en un molde pequeño apto y cocina 13 minutos a 170 °C.',
    ],
  },
  {
    id: 'cheesecake-vainilla',
    category: 'postre',
    categoryLabel: 'Postre dulce',
    title: 'Cheesecake cremoso de vainilla y moras',
    sugar: '0 g azúcar añadida',
    timeMinutes: 15,
    tempCelsius: 165,
    image: LANDING_CONFIG.IMAGES.cheesecake,
    summary: 'Textura suave de pastelería casera con base de almendra tostada y frutos rojos frescos.',
    ingredients: [
      '200 g de queso crema natural',
      '1 huevo y 1 cucharadita de extracto de vainilla natural',
      '2 cucharadas de eritritol pulverizado',
      'Base: 3 cucharadas de almendra molida y 1 de mantequilla',
    ],
    steps: [
      'Presiona la base de almendra en el fondo de un molde individual.',
      'Mezcla el queso crema, huevo, vainilla y endulzante hasta lograr una crema lisa.',
      'Hornea en airfryer a 165 °C por 15 minutos, deja enfriar y decora con moras.',
    ],
  },
];

export interface BenefitItem {
  number: string;
  title: string;
  description: string;
}

export const BENEFITS: BenefitItem[] = [
  {
    number: '01',
    title: 'Comidas estables sin sustos después de comer',
    description:
      'Cada plato está pensado sin azúcares añadidos ni harinas blancas que disparen la glucosa de golpe.',
  },
  {
    number: '02',
    title: 'Un equilibrio real que se sostiene en el tiempo',
    description:
      'Cuando disfrutas lo que tienes en el plato, cuidarse deja de ser una dieta temporal y se vuelve parte de tu rutina.',
  },
  {
    number: '03',
    title: 'Postres de verdad para los momentos dulces',
    description:
      'Brownies, cheesecakes y bocaditos tibios hechos en pocos minutos para compartir el café sin culpas.',
  },
  {
    number: '04',
    title: 'Platos salados dorados y llenos de jugo',
    description:
      'Carnes, pollos, pescados y vegetales con esa textura crujiente que da gusto servir en la mesa.',
  },
  {
    number: '05',
    title: 'Adiós a la comida aburrida de siempre',
    description:
      'Se acabó repetir solo ensalada y pechuga seca; tienes 250 ideas variadas para no aburrirte nunca.',
  },
  {
    number: '06',
    title: 'Todo listo en menos de 15 minutos',
    description:
      'Menos tiempo frente a ollas y sartenes, y casi nada que lavar después de almorzar o cenar.',
  },
  {
    number: '07',
    title: 'Saciedad tranquila entre comidas',
    description:
      'Buenas proteínas y grasas nobles que te dejan satisfecha de verdad, reduciendo las ganas de picotear.',
  },
  {
    number: '08',
    title: 'Ingredientes sencillos del súper de tu barrio',
    description:
      'Nada de polvos imposibles ni compras costosas: cocinas con alimentos cotidianos fáciles de encontrar.',
  },
  {
    number: '09',
    title: 'Tardes más livianas y con mejor ánimo',
    description:
      'Al evitar los altibajos bruscos después de comer, desaparece esa pesadez y sueño pesado de media tarde.',
  },
  {
    number: '10',
    title: 'Una sola comida para toda la familia',
    description:
      'No tendrás que cocinar aparte para ti; tus hijos y tu pareja van a querer repetir del mismo plato.',
  },
];

export interface TestimonialSlot {
  id: string;
  name: string;
  location: string;
  context: string;
  before: string;
  outcome: string;
  favoriteRecipe: string;
  dateLabel: string;
}

export const TESTIMONIALS: TestimonialSlot[] = [
  {
    id: 'testimonio-1',
    name: 'Carmen Morales',
    location: 'Bogotá · Compradora verificada',
    context: 'Cocina para ella y su esposo',
    before: 'Antes sentía que cada cena era repetir lo mismo y terminaba con antojo de algo dulce a las nueve de la noche.',
    outcome: 'Ahora preparamos el salmón o el pollo con parmesano en 14 minutos y los fines de semana hacemos el brownie tibio sin azúcar.',
    favoriteRecipe: 'Brownie intenso en 13 min',
    dateLabel: 'Experiencia autorizada',
  },
  {
    id: 'testimonio-2',
    name: 'Roberto Salgado',
    location: 'Guadalajara · Comprador verificado',
    context: 'Usa su airfryer a diario',
    before: 'Llegaba cansado del trabajo y por falta de ideas terminaba pidiendo comida rápida que me dejaba muy pesado.',
    outcome: 'Tener el temporizador dentro de la app y saber exactamente qué ingredientes usar me ahorró muchísimo tiempo en la cocina.',
    favoriteRecipe: 'Pollo crujiente con hierbas',
    dateLabel: 'Experiencia autorizada',
  },
  {
    id: 'testimonio-3',
    name: 'Elena Navarro',
    location: 'Madrid · Compradora verificada',
    context: 'Comparte las recetas en familia',
    before: 'Pensé que cuidarme significaba despedirme de las meriendas ricas cuando venían mis nietos a casa.',
    outcome: 'Hicimos juntas el cheesecake de vainilla con moras y nadie notó que no llevaba azúcar. Se volvió nuestro favorito del domingo.',
    favoriteRecipe: 'Cheesecake cremoso de vainilla',
    dateLabel: 'Experiencia autorizada',
  },
];

export const FAQ_ITEMS = [
  {
    q: '¿Cómo recibo la App después de hacer el pago?',
    a: 'Apenas completas tu compra en Cakto, recibes un correo automático con tu enlace de acceso inmediato. La abres directamente desde tu celular, tablet o computadora sin descargar archivos pesados.',
  },
  {
    q: '¿Necesito ingredientes raros o costosos para preparar las recetas?',
    a: 'Para nada. Todas las recetas fueron pensadas con alimentos frescos y cotidianos que consigues en el mercado o supermercado de tu barrio, además de incluir una tabla simple de sustituciones.',
  },
  {
    q: '¿Sirve para cualquier marca o tamaño de Airfryer?',
    a: 'Sí. Incluimos temperaturas y rangos de tiempo claros que funcionan en cualquier freidora de aire doméstica, junto con un temporizador práctico integrado dentro de cada receta.',
  },
  {
    q: '¿Es una suscripción mensual o un pago único?',
    a: 'Es un único pago de $9.90 USD (con conversión automática a tu moneda local al pagar) y conservas acceso vitalicio a las 250 recetas y a los dos bonos incluidos, además de 7 días de garantía.',
  },
];

export const APP_PREVIEW_TABS = [
  {
    id: 'almuerzos',
    label: 'Almuerzos',
    count: '110 recetas',
    sampleTitle: 'Muslos dorados al romero y limón',
    sampleTemp: 190,
    sampleMinutes: 14,
    note: 'Cero harina · Proteína jugosa en 1 paso',
  },
  {
    id: 'postres',
    label: 'Postres',
    count: '85 recetas',
    sampleTitle: 'Brownie húmedo de cacao puro',
    sampleTemp: 170,
    sampleMinutes: 13,
    note: 'Endulzado naturalmente · Sin picos bruscos',
  },
  {
    id: 'desayunos',
    label: 'Desayunos',
    count: '55 recetas',
    sampleTitle: 'Muffins salados de huevo y espinaca',
    sampleTemp: 175,
    sampleMinutes: 10,
    note: 'Listos mientras preparas el café',
  },
];
