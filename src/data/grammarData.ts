import { GrammarStep, ExerciseItem } from '../types';

export const GRAMMAR_STEPS: GrammarStep[] = [
  {
    id: 1,
    title: 'Paso 1: Da una Orden Simple — El Imperativo',
    subtitle: 'La base de todo tutorial e instrucción en inglés',
    whyImportant:
      'Sin esta estructura, tus instrucciones sonarán como afirmaciones confusas en vez de pasos claros. Es la base de TODO tutorial.',
    formula: '[Verbo Base] + [Objeto]',
    explanation:
      'El sujeto "you" NUNCA se escribe en imperativo. La oración empieza directamente con el verbo en su forma base (sin -s, sin -ing, sin to).',
    goldenRule: {
      incorrect: 'You open the door / You wait here.',
      correct: 'Open the door / Wait here.',
      note: 'Decir "You open" suena a una afirmación de lo que haces, no a una orden directa.',
    },
    examples: [
      { en: 'Open the door.', es: 'Abre la puerta.' },
      { en: 'Close the window.', es: 'Cierra la ventana.' },
      { en: 'Press the button.', es: 'Presiona el botón.' },
      { en: 'Cut the paper.', es: 'Corta el papel.' },
      { en: 'Wait a moment.', es: 'Espera un momento.' },
      { en: 'Turn on the light.', es: 'Enciende la luz.' },
      { en: 'Check the time.', es: 'Revisa la hora.' },
      { en: 'Hold the handle.', es: 'Sostén la manija.' },
    ],
    usefulPhrases: [
      { phrase: 'Just press the button.', translation: 'Solo presiona el botón (suena más amigable).' },
      { phrase: 'Simply open the box.', translation: 'Simplemente abre la caja.' },
      { phrase: 'Go ahead and take it out.', translation: 'Adelante, sácalo.' },
    ],
  },
  {
    id: 2,
    title: 'Paso 2: Pon tus Instrucciones en Orden — Los Conectores',
    subtitle: 'Palabras de secuencia que guían a la persona paso a paso',
    whyImportant:
      'Sin conectores, tus instrucciones suenan como una lista de oraciones sueltas. Los conectores son el hilo conductor.',
    formula: '[Conector], + [Instrucción en Imperativo]',
    explanation:
      'Usa conectores como First, Then, Next, After that, Once you..., Before you..., Finally para ordenar el tiempo.',
    goldenRule: {
      incorrect: 'First open the box.',
      correct: 'First, open the box.',
      note: 'Los conectores al inicio de la oración SIEMPRE llevan una coma (,) justo después.',
    },
    examples: [
      { en: 'First, wash your hands.', es: 'Primero, lávate las manos.' },
      { en: 'Then, cut the vegetables.', es: 'Luego, corta los vegetales.' },
      { en: 'Next, add the salt.', es: 'Después, agrega la sal.' },
      { en: 'After that, mix everything.', es: 'Después de eso, mezcla todo.' },
      { en: 'Once you\'re done, turn off the stove.', es: 'Una vez que termines, apaga la estufa.' },
      { en: 'Finally, serve the food.', es: 'Finalmente, sirve la comida.' },
    ],
    usefulPhrases: [
      { phrase: 'Once that\'s done,...', translation: 'Una vez hecho eso,...' },
      { phrase: 'Right after that,...', translation: 'Justo después de eso,...' },
      { phrase: 'The next step is to [verb]...', translation: 'El siguiente paso es [verbo]...' },
    ],
  },
  {
    id: 3,
    title: 'Paso 3: Explica el Proceso con "You"',
    subtitle: 'Narración cercana en presente simple para videos e instrucciones habladas',
    whyImportant:
      'Un tutorial con puras órdenes secas puede sonar frío. Hablar con "You" + presente simple hace que suenes cercano.',
    formula: 'You + verbo (SIN "s")',
    explanation:
      'No reemplaza al imperativo, lo complementa en contextos hablados e informales como guiar a un amigo o narrar un video.',
    goldenRule: {
      incorrect: 'You opens the app.',
      correct: 'You open the app.',
      note: 'La "s" al final del verbo solo se usa con He/She/It. NUNCA con You.',
    },
    examples: [
      { en: 'You open the app.', es: 'Abres la aplicación.' },
      { en: 'You select your city.', es: 'Seleccionas tu ciudad.' },
      { en: 'You press the green button.', es: 'Presionas el botón verde.' },
      { en: 'You wait a few seconds.', es: 'Esperas unos segundos.' },
      { en: 'You see the result.', es: 'Ves el resultado.' },
      { en: 'You type your password.', es: 'Escribes tu contraseña.' },
    ],
    usefulPhrases: [
      { phrase: 'All you have to do is [verb]...', translation: 'Todo lo que tienes que hacer es...' },
      { phrase: 'You just need to [verb]...', translation: 'Solo necesitas...' },
      { phrase: 'It\'s as simple as [verb-ing]...', translation: 'Es tan simple como...' },
    ],
  },
  {
    id: 4,
    title: 'Paso 4: Advertencias y Consejos',
    subtitle: 'Protege al usuario de errores y accidentes',
    whyImportant:
      'Un tutorial que solo dice qué hacer pero no qué evitar puede causar errores o accidentes.',
    formula: 'Don\'t + [verbo] / Be careful / You should + [verbo] / Make sure that...',
    explanation:
      'Don\'t / Never es una prohibición fuerte. Be careful pide atención. You should recomienda. Make sure pide verificar.',
    goldenRule: {
      incorrect: 'Don\'t opens the box.',
      correct: 'Don\'t open the box.',
      note: 'Después de Don\'t o Never, el verbo va en su forma base pura.',
    },
    examples: [
      { en: 'Don\'t touch the wires.', es: 'No toques los cables.' },
      { en: 'Don\'t forget to save it.', es: 'No olvides guardarlo.' },
      { en: 'Be careful when cutting.', es: 'Ten cuidado al cortar.' },
      { en: 'You should wear gloves.', es: 'Deberías usar guantes.' },
      { en: 'Make sure you turn off the stove.', es: 'Asegúrate de apagar la estufa.' },
    ],
    usefulPhrases: [
      { phrase: 'Just a heads-up: ...', translation: 'Un aviso rápido: ...' },
      { phrase: 'One thing to keep in mind is...', translation: 'Una cosa a tener en cuenta es...' },
      { phrase: 'It\'s a good idea to [verb]...', translation: 'Es una buena idea...' },
    ],
  },
  {
    id: 5,
    title: 'Paso 5: ¿Dónde Va Cada Cosa? Preposiciones',
    subtitle: 'Precisión exacta de movimiento vs. posición',
    whyImportant:
      'Muchos tutoriales fallan porque el usuario no sabe EXACTAMENTE dónde va cada objeto.',
    formula: 'Movimiento: into / onto | Posición: in / on / under / next to',
    explanation:
      'Into = movimiento hacia adentro. In = ya está adentro. Onto = movimiento a superficie. On = ya está encima.',
    goldenRule: {
      incorrect: 'Put the batteries in the compartment. (Si hay movimiento)',
      correct: 'Put the batteries INTO the compartment.',
      note: 'Tip fácil: into/onto = movimiento. in/on = posición estática.',
    },
    examples: [
      { en: 'Put the batteries into the compartment.', es: 'Pon las baterías dentro del compartimento.' },
      { en: 'Place the pan on the stove.', es: 'Coloca la sartén en la estufa.' },
      { en: 'Put the box under the table.', es: 'Pon la caja debajo de la mesa.' },
      { en: 'Place the mouse next to the keyboard.', es: 'Coloca el mouse al lado del teclado.' },
    ],
  },
  {
    id: 6,
    title: 'Paso 6: Dale Precisión — Cómo y Cuánto',
    subtitle: 'Adverbios y cuantificadores para el detalle exacto',
    whyImportant:
      'Decir "mix it" no es lo mismo que "mix it slowly". Evita que la persona lo haga demasiado rápido o con cantidad equivocada.',
    formula: '[Instrucción] + [Adverbio al final] / [Cantidad] + [Sustantivo]',
    explanation:
      'Adverbios comunes: carefully, quickly, slowly, gently, evenly. Cantidades: a little (incontables), a few (contables).',
    goldenRule: {
      incorrect: 'Mix slowly it.',
      correct: 'Mix it slowly.',
      note: 'El adverbio casi siempre va al FINAL de la instrucción.',
    },
    examples: [
      { en: 'Mix it slowly.', es: 'Mézclalo lentamente.' },
      { en: 'Cut it carefully.', es: 'Córtalo con cuidado.' },
      { en: 'Add a little salt.', es: 'Agrega un poco de sal.' },
      { en: 'Wait a few minutes.', es: 'Espera unos minutos.' },
    ],
  },
  {
    id: 7,
    title: 'Paso 7: Cierra tu Tutorial con Estilo',
    subtitle: 'Confirma el resultado y genera sensación de logro',
    whyImportant:
      'Un tutorial sin un buen cierre deja a la persona con la duda de si terminó bien o no.',
    formula: 'Frases de cierre + Confirmación con "will"',
    explanation:
      'Confirma que el proceso terminó correctamente y deja una impresión amigable y profesional.',
    goldenRule: {
      incorrect: '(Terminar sin decir nada)',
      correct: 'And that\'s it! Now you\'re ready to enjoy your coffee.',
      note: 'Cierra dando ánimos y felicitando por completar el proceso.',
    },
    examples: [
      { en: 'And that\'s it!', es: '¡Y eso es todo!' },
      { en: 'Now you\'re ready!', es: '¡Ahora estás listo!' },
      { en: 'You\'re done!', es: '¡Ya terminaste!' },
      { en: 'Easy, right?', es: 'Fácil, ¿verdad?' },
      { en: 'Enjoy your coffee!', es: '¡Disfruta tu café!' },
    ],
  },
];

export const EXERCISE_BANK: ExerciseItem[] = [
  // Paso 1 exercises
  {
    id: 'ex_1_1',
    stepId: 1,
    promptEs: 'Cierra la ventana.',
    sentenceWithBlank: '_____ the window.',
    correctAnswer: 'Close',
    options: ['Close', 'You close', 'To close', 'Closing'],
    explanation: 'El imperativo empieza directamente con el verbo base "Close".',
    type: 'choose-option',
  },
  {
    id: 'ex_1_2',
    stepId: 1,
    promptEs: 'Presiona el botón dos veces.',
    sentenceWithBlank: '_____ the button twice.',
    correctAnswer: 'Press',
    options: ['Pressing', 'Press', 'You press', 'To press'],
    explanation: 'Usa el verbo base "Press" sin la palabra "You".',
    type: 'choose-option',
  },
  {
    id: 'ex_1_3',
    stepId: 1,
    promptEs: 'Espera cinco minutos.',
    sentenceWithBlank: '_____ five minutes.',
    correctAnswer: 'Wait',
    options: ['Wait', 'Waiting', 'Waits', 'To wait'],
    explanation: 'En el imperativo el verbo no lleva "s" ni "-ing".',
    type: 'choose-option',
  },
  {
    id: 'ex_1_4',
    stepId: 1,
    promptEs: 'Corrige la oración: "Press button."',
    sentenceWithBlank: '_____',
    correctAnswer: 'Press the button.',
    explanation: 'Casi todos los objetos en inglés necesitan un artículo como "the".',
    type: 'fill-blank',
  },
  {
    id: 'ex_1_5',
    stepId: 1,
    promptEs: 'Reemplaza entre corchetes: Close [the window].',
    sentenceWithBlank: 'Close _____.',
    correctAnswer: 'it',
    options: ['it', 'them', 'her', 'him'],
    explanation: '"The window" es objeto singular inanimado, se reemplaza por el pronombre "it".',
    type: 'choose-option',
  },

  // Paso 2 exercises
  {
    id: 'ex_2_1',
    stepId: 2,
    promptEs: 'Selecciona el conector correcto con su coma:',
    sentenceWithBlank: '_____, wash your hands.',
    correctAnswer: 'First',
    options: ['First', 'Last', 'Then that', 'Before'],
    explanation: '"First" indica el primer paso y siempre lleva coma.',
    type: 'choose-option',
  },
  {
    id: 'ex_2_2',
    stepId: 2,
    promptEs: 'Completa para el paso final:',
    sentenceWithBlank: '_____, enjoy your meal!',
    correctAnswer: 'Finally',
    options: ['First', 'Then', 'Finally', 'Once'],
    explanation: '"Finally" se utiliza para cerrar el tutorial.',
    type: 'choose-option',
  },

  // Paso 3 exercises
  {
    id: 'ex_3_1',
    stepId: 3,
    promptEs: 'Traduce al inglés con "You": Abres la aplicación.',
    sentenceWithBlank: 'You _____ the app.',
    correctAnswer: 'open',
    options: ['open', 'opens', 'opening', 'opened'],
    explanation: 'Con el pronombre "You" el verbo no lleva la letra "s".',
    type: 'choose-option',
  },
  {
    id: 'ex_3_2',
    stepId: 3,
    promptEs: 'Traduce: Escribes tu contraseña.',
    sentenceWithBlank: 'You _____ your password.',
    correctAnswer: 'type',
    options: ['types', 'type', 'typing', 'typed'],
    explanation: 'Usamos la forma base "type".',
    type: 'choose-option',
  },

  // Paso 4 exercises
  {
    id: 'ex_4_1',
    stepId: 4,
    promptEs: 'Completa la prohibición: No toques los cables.',
    sentenceWithBlank: '_____ touch the wires.',
    correctAnswer: "Don't",
    options: ["Don't", "Doesn't", "Not", "No"],
    explanation: 'Para prohibir directamente en inglés usas "Don\'t".',
    type: 'choose-option',
  },
  {
    id: 'ex_4_2',
    stepId: 4,
    promptEs: 'Selecciona la recomendación: Deberías usar guantes.',
    sentenceWithBlank: 'You _____ wear gloves.',
    correctAnswer: 'should',
    options: ['should', 'shoulds', 'shoulding', 'musts'],
    explanation: '"Should" expresa una recomendación amable.',
    type: 'choose-option',
  },

  // Paso 5 exercises
  {
    id: 'ex_5_1',
    stepId: 5,
    promptEs: 'Movimiento hacia dentro: Pon el pan en la tostadora.',
    sentenceWithBlank: 'Put the bread _____ the toaster.',
    correctAnswer: 'into',
    options: ['into', 'on', 'under', 'next to'],
    explanation: 'Cuando hay movimiento hacia adentro de un objeto se usa "into".',
    type: 'choose-option',
  },
  {
    id: 'ex_5_2',
    stepId: 5,
    promptEs: 'Posición encima: Coloca el plato en la mesa.',
    sentenceWithBlank: 'Place the plate _____ the table.',
    correctAnswer: 'on',
    options: ['on', 'into', 'under', 'through'],
    explanation: 'Si el objeto descansa sobre la superficie, usamos "on".',
    type: 'choose-option',
  },

  // Paso 6 exercises
  {
    id: 'ex_6_1',
    stepId: 6,
    promptEs: 'Adverbio al final: Mézclalo lentamente.',
    sentenceWithBlank: 'Mix it _____.',
    correctAnswer: 'slowly',
    options: ['slowly', 'slow', 'gently', 'quickly'],
    explanation: '"Slowly" significa lentamente y se ubica al final.',
    type: 'choose-option',
  },
  {
    id: 'ex_6_2',
    stepId: 6,
    promptEs: 'Cantidad incontable: Agrega un poco de sal (un toque).',
    sentenceWithBlank: 'Add _____ salt.',
    correctAnswer: 'a little',
    options: ['a little', 'a few', 'many', 'few'],
    explanation: 'La sal es incontable, por lo que usas "a little".',
    type: 'choose-option',
  },

  // Paso 7 exercises
  {
    id: 'ex_7_1',
    stepId: 7,
    promptEs: 'Completa la frase de cierre: ¡Y eso es todo!',
    sentenceWithBlank: 'And _____ it!',
    correctAnswer: "that's",
    options: ["that's", "this is", "there is", "it's"],
    explanation: '"And that\'s it!" es la frase nativa clásica para concluir.',
    type: 'choose-option',
  },
];
