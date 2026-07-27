import { TutorialSample } from '../types';

export const SAMPLE_TUTORIALS: TutorialSample[] = [
  {
    id: 'tut_coffee',
    title: 'How to Make a Cup of Coffee',
    titleEs: 'Cómo hacer una taza de café',
    category: 'Cocina',
    intro: {
      en: "Okay, so today I'm going to show you how to make a cup of coffee. It's super easy — let's get started!",
      es: 'Bueno, hoy te voy a mostrar cómo hacer una taza de café. Es súper fácil, ¡empecemos!',
    },
    steps: [
      {
        number: 1,
        en: 'First, boil some water in a kettle. While you wait, go ahead and get a clean cup, then put one spoon of coffee into it.',
        es: 'Primero, hierve agua en una pava. Mientras esperas, consigue una taza limpia y pon una cucharada de café dentro de ella.',
        audioText: 'First, boil some water in a kettle. While you wait, get a clean cup, then put one spoon of coffee into it.',
      },
      {
        number: 2,
        en: 'Once the water is hot, pour it into the cup slowly. Add a little sugar if you like it sweet, and stir it gently for a few seconds.',
        es: 'Una vez que el agua esté caliente, viértela en la taza lentamente. Agrega un poco de azúcar si te gusta dulce, y revuélvelo suavemente por unos segundos.',
        audioText: 'Once the water is hot, pour it into the cup slowly. Add a little sugar if you like it sweet, and stir it gently.',
      },
      {
        number: 3,
        en: "Be careful — the water is really hot! Don't touch the kettle without a towel, and make sure you turn off the stove after you finish.",
        es: '¡Ten cuidado, el agua está muy caliente! No toques la pava sin una toalla, y asegúrate de apagar la estufa al terminar.',
        audioText: "Be careful — the water is really hot! Don't touch the kettle without a towel, and make sure you turn off the stove.",
      },
      {
        number: 4,
        en: "Finally, add some milk if you want, and that's it! Now you're ready to enjoy your coffee. Pretty simple, huh?",
        es: 'Finalmente, agrega un poco de leche si quieres, ¡y eso es todo! Ahora estás listo para disfrutar tu café. Bastante simple, ¿no?',
        audioText: "Finally, add some milk if you want, and that's it! Now you're ready to enjoy your coffee.",
      },
    ],
    closing: {
      en: "And that's a wrap! Enjoy your coffee.",
      es: '¡Y listo! Disfruta tu café.',
    },
  },
  {
    id: 'tut_phone',
    title: 'How to Charge Your Phone',
    titleEs: 'Cómo cargar tu teléfono',
    category: 'Tecnología',
    intro: {
      en: "Alright, let's talk about how to charge your phone — this one's about as easy as it gets.",
      es: 'Bien, hablemos de cómo cargar tu teléfono; este es de lo más fácil que hay.',
    },
    steps: [
      {
        number: 1,
        en: 'First, find your charger and plug it into the wall. Then, go ahead and connect the small end to your phone.',
        es: 'Primero, encuentra tu cargador y enchúfalo en la pared. Luego, conecta el extremo pequeño a tu teléfono.',
        audioText: 'First, find your charger and plug it into the wall. Then, connect the small end to your phone.',
      },
      {
        number: 2,
        en: "Once it's connected, you'll see a battery icon on the screen. Don't disconnect it too soon — you'll want to wait until the battery is full.",
        es: 'Una vez conectado, verás un ícono de batería en la pantalla. No lo desconectes muy pronto; querrás esperar hasta que la batería esté llena.',
        audioText: "Once it's connected, you will see a battery icon. Don't disconnect it too soon.",
      },
      {
        number: 3,
        en: 'Be careful with the cable, and make sure your hands are dry before you plug it in.',
        es: 'Ten cuidado con el cable y asegúrate de que tus manos estén secas antes de enchufarlo.',
        audioText: 'Be careful with the cable, and make sure your hands are dry before you plug it in.',
      },
      {
        number: 4,
        en: "Finally, unplug it when it's done, and boom, you're all set. That's all there is to it!",
        es: 'Finalmente, desenchúfalo cuando termine, y ¡listo!, estás preparado. ¡Eso es todo lo que hay que hacer!',
        audioText: "Finally, unplug it when it's done, and boom, you're all set. That's all there is to it!",
      },
    ],
    closing: {
      en: "Boom, you're done! That's all there is to it.",
      es: '¡Listo, ya terminaste! Eso es todo.',
    },
  },
  {
    id: 'tut_hands',
    title: 'How to Wash Your Hands Correctly',
    titleEs: 'Cómo lavarte las manos correctamente',
    category: 'Limpieza / Salud',
    intro: {
      en: 'Hi everyone! Today I will show you how to wash your hands step by step.',
      es: '¡Hola a todos! Hoy les mostraré cómo lavarse las manos paso a paso.',
    },
    steps: [
      {
        number: 1,
        en: 'First, wet your hands with warm water. Then, add some liquid soap to your palms.',
        es: 'Primero, mójate las manos con agua tibia. Luego, agrega un poco de jabón líquido a tus palmas.',
        audioText: 'First, wet your hands with warm water. Then, add some liquid soap to your palms.',
      },
      {
        number: 2,
        en: 'Next, rub your hands together for at least 20 seconds. Make sure to clean between your fingers and under your nails.',
        es: 'Después, frótate las manos durante al menos 20 segundos. Asegúrate de limpiar entre tus dedos y debajo de tus uñas.',
        audioText: 'Next, rub your hands together for 20 seconds. Clean between your fingers.',
      },
      {
        number: 3,
        en: 'After that, rinse off all the soap with clean running water.',
        es: 'Después de eso, enjuágate todo el jabón con agua limpia corriendo.',
        audioText: 'After that, rinse off all the soap with clean running water.',
      },
      {
        number: 4,
        en: "Finally, dry your hands thoroughly with a clean towel. And that's it! Easy, right?",
        es: 'Finalmente, sécate las manos completamente con una toalla limpia. ¡Y eso es todo! Fácil, ¿verdad?',
        audioText: "Finally, dry your hands thoroughly with a clean towel. And that's it!",
      },
    ],
    closing: {
      en: 'And that is it! Clean hands in under a minute.',
      es: '¡Y eso es todo! Manos limpias en menos de un minuto.',
    },
  },
  {
    id: 'tut_sandwich',
    title: 'How to Make a Quick Sandwich',
    titleEs: 'Cómo hacer un sándwich rápido',
    category: 'Cocina',
    intro: {
      en: "Here's what you'll need: two slices of bread, mayonnaise, and your favorite filling. Let's make it!",
      es: 'Esto es lo que necesitarás: dos rebanadas de pan, mayonesa y tu relleno favorito. ¡Hagámoslo!',
    },
    steps: [
      {
        number: 1,
        en: 'First, get two slices of fresh bread and place them on a clean plate.',
        es: 'Primero, consigue dos rebanadas de pan fresco y colócalas en un plato limpio.',
        audioText: 'First, get two slices of fresh bread and place them on a clean plate.',
      },
      {
        number: 2,
        en: 'Then, spread some mayonnaise or butter evenly on one side of each slice.',
        es: 'Luego, unta un poco de mayonesa o mantequilla de manera uniforme en un lado de cada rebanada.',
        audioText: 'Then, spread some mayonnaise evenly on one side of each slice.',
      },
      {
        number: 3,
        en: 'Next, add your favorite filling — like cheese, ham, tomato, and lettuce.',
        es: 'Después, agrega tu relleno favorito, como queso, jamón, tomate y lechuga.',
        audioText: 'Next, add your favorite filling, like cheese, ham, tomato, and lettuce.',
      },
      {
        number: 4,
        en: 'Finally, put the two slices together, cut the sandwich in half, and enjoy!',
        es: 'Finalmente, junta las dos rebanadas, corta el sándwich a la mitad, ¡y disfruta!',
        audioText: 'Finally, put the two slices together, cut the sandwich in half, and enjoy!',
      },
    ],
    closing: {
      en: "Piece of cake, right? Enjoy your lunch!",
      es: 'Pan comido, ¿verdad? ¡Disfruta tu almuerzo!',
    },
  },
];
