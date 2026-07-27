import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini Client server-side
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY environment variable is missing.");
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// Local rule-based fallback evaluation when Gemini API is rate-limited or unavailable
function generateFallbackCorrection(sentence: string, verbTarget?: string, contextType?: string) {
  const trimmed = sentence.trim();
  const lower = trimmed.toLowerCase();
  const words = lower.split(/\s+/);

  const errors: string[] = [];
  const tips: string[] = [];
  let score = 100;

  // 1. Detect spanish / non-english / gibberish
  const spanishDictionary: Record<string, string> = {
    'abrir': 'open',
    'cerrar': 'close',
    'presionar': 'press',
    'apretar': 'press',
    'mezclar': 'mix',
    'limpiar': 'clean',
    'doblar': 'fold',
    'cortar': 'cut',
    'poner': 'put',
    'agregar': 'add',
    'encender': 'turn on',
    'apagar': 'turn off',
    'seleccionar': 'select',
    'el': 'the',
    'la': 'the',
    'los': 'the',
    'las': 'the',
    'un': 'a',
    'una': 'a',
    'con': 'with',
    'para': 'for',
    'por': 'by',
    'que': 'that',
    'como': 'like',
    'hacer': 'make',
    'yo': 'I',
    'tu': 'you',
    'esta': 'this',
    'este': 'this'
  };

  const spanishFound = words.map(w => w.replace(/[^a-z]/g, '')).filter(w => spanishDictionary[w]);

  if (spanishFound.length >= 2 || (words.length > 2 && spanishFound.length / words.length > 0.3)) {
    return {
      originalSentence: trimmed,
      isCorrect: false,
      score: 35,
      identifiedErrors: spanishFound.map(w => `Palabra en español detectada: "${w}" -> usar "${spanishDictionary[w]}" en inglés`),
      correctedSentence: verbTarget ? `${verbTarget.charAt(0).toUpperCase() + verbTarget.slice(1)} the items carefully.` : 'Follow the step carefully.',
      explanationEs: 'Has escrito palabras en español dentro de tu oración. Para dar instrucciones en inglés debes traducir todos los elementos.',
      grammarTips: [
        'Usa verbos imperativos en inglés: Open, Mix, Press, Turn on, Clean, Fold.',
        'Evita traducir palabras sueltas desde el español.'
      ],
      nativeAlternative: verbTarget ? `First, ${verbTarget} the items.` : 'First, follow the instructions carefully.',
      encouragingMessage: '¡No te preocupes! Intenta cambiar las palabras en español al inglés y vuelve a comprobar. 💡'
    };
  }

  const isGibberish = trimmed.length < 3 || /^[a-z]{1,2}$/i.test(trimmed) || /^([^aeiou\s]{5,})$/i.test(trimmed);
  if (isGibberish) {
    return {
      originalSentence: trimmed,
      isCorrect: false,
      score: 20,
      identifiedErrors: ['Texto incomprobable o demasiado corto. Se requiere una oración estructurada.'],
      correctedSentence: verbTarget ? `${verbTarget.charAt(0).toUpperCase() + verbTarget.slice(1)} the button.` : 'Press the button.',
      explanationEs: 'El texto ingresado no parece ser una oración o instrucción comprensible en inglés.',
      grammarTips: [
        'Escribe una oración completa en inglés, por ejemplo: "Open the door" o "Mix the ingredients".'
      ],
      nativeAlternative: 'First, follow the steps correctly.',
      encouragingMessage: '¡Escribe una frase clara en inglés para analizar tu gramática! ✍️'
    };
  }

  // Common spelling fixes dictionary for A2 instruction verbs and objects
  const spellingFixes: Record<string, string> = {
    'opne': 'open',
    'opnen': 'open',
    'cleen': 'clean',
    'klean': 'clean',
    'flod': 'fold',
    'pres': 'press',
    'presss': 'press',
    'mikx': 'mix',
    'miks': 'mix',
    'tuch': 'touch',
    'tuoch': 'touch',
    'kat': 'cut',
    'kutt': 'cut',
    'putt': 'put',
    'addd': 'add',
    'turnon': 'turn on',
    'turnoff': 'turn off',
    'clik': 'click',
    'selct': 'select',
    'prepar': 'prepare',
    'insrt': 'insert',
    'remov': 'remove',
    'botton': 'button',
    'butom': 'button',
    'ingrediets': 'ingredients',
    'scrren': 'screen',
    'mesage': 'message'
  };

  let corrected = trimmed;

  // Check spelling
  const tokens = corrected.split(/\s+/);
  const correctedTokens = tokens.map(tok => {
    const cleanTok = tok.toLowerCase().replace(/[^a-z]/g, '');
    if (spellingFixes[cleanTok]) {
      const fixed = spellingFixes[cleanTok];
      errors.push(`Error de ortografía: "${tok}" debe escribirse como "${fixed}"`);
      tips.push(`Revisa la ortografía de la palabra "${tok}" -> "${fixed}".`);
      score -= 15;
      return tok.replace(new RegExp(cleanTok, 'i'), fixed);
    }
    return tok;
  });
  corrected = correctedTokens.join(' ');

  // Rule: Removal of "You" or "You should" or "You must" for direct commands
  if (/^you\s+(should|must|have to)\s+/i.test(corrected)) {
    corrected = corrected.replace(/^you\s+(should|must|have to)\s+/i, '');
    errors.push('Uso de "You should/must" en imperativos directos. En modo imperativo se inicia directamente con el verbo.');
    tips.push('Para dar órdenes e instrucciones directas, no uses "You should" ni "You must". Comienza directo con el verbo.');
    score -= 15;
  } else if (/^you\s+/i.test(corrected)) {
    corrected = corrected.replace(/^you\s+/i, '');
    errors.push('Uso innecesario del pronombre "You" al dar instrucciones.');
    tips.push('Al dar instrucciones en inglés (modo imperativo), se omite el sujeto "You". Ej: "Open the box", no "You open the box".');
    score -= 15;
  }

  // Rule: Removal of "To" at start
  if (/^to\s+/i.test(corrected)) {
    corrected = corrected.replace(/^to\s+/i, '');
    errors.push('Uso de "To" antes del verbo imperativo (infinitivo no permitido al dar órdenes).');
    tips.push('No coloques "To" antes del verbo en imperativo. Usa la forma base del verbo.');
    score -= 15;
  }

  // Rule: Incorrect verb form (-ing or -ed or -s) at start
  const firstWordMatch = corrected.match(/^([a-zA-Z]+)/);
  if (firstWordMatch) {
    const fw = firstWordMatch[1].toLowerCase();
    const nonSequencers = !['first', 'then', 'next', 'finally', 'after', 'before', 'be', 'don\'t', 'dont', 'make', 'once'].includes(fw);

    if (nonSequencers) {
      if (fw.endsWith('ing') && fw.length > 5) {
        const base = fw.replace(/ing$/, '');
        corrected = corrected.replace(new RegExp(`^${fw}`, 'i'), base);
        errors.push(`Verbo en gerundio ("${fw}") en lugar de imperativo base ("${base}")`);
        tips.push(`Usa la forma base del verbo ("${base}"), no la forma -ing ("${fw}"), para dar instrucciones.`);
        score -= 20;
      } else if (fw.endsWith('ed') && fw.length > 4) {
        const base = fw.replace(/ed$/, '');
        corrected = corrected.replace(new RegExp(`^${fw}`, 'i'), base);
        errors.push(`Verbo en pasado ("${fw}") en lugar de imperativo base ("${base}")`);
        tips.push(`Las instrucciones no se dan en pasado. Usa la forma presente/base del verbo.`);
        score -= 20;
      } else if (fw.endsWith('s') && !['press', 'pass', 'miss', 'focus', 'express', 'address'].includes(fw)) {
        const base = fw.replace(/s$/, '');
        corrected = corrected.replace(new RegExp(`^${fw}`, 'i'), base);
        errors.push(`Verbo con "s" de tercera persona ("${fw}"). El imperativo no lleva "s".`);
        tips.push(`En imperativo no se agrega "s" al verbo (usa "${base}" en vez de "${fw}").`);
        score -= 15;
      }
    }
  }

  // Rule: Missing comma after sequencers (First, Then, Next, Finally)
  const sequencerMatch = corrected.match(/^(first|then|next|finally|after that)(?!\s*,)(\s+)/i);
  if (sequencerMatch) {
    const seq = sequencerMatch[1];
    corrected = corrected.replace(new RegExp(`^${seq}\\s+`, 'i'), `${seq}, `);
    errors.push(`Falta una coma (,) después del conector de secuencia "${seq}".`);
    tips.push(`Coloca siempre una coma después de conectores de secuencia como "${seq},".`);
    score -= 10;
  }

  // Capitalization check
  if (corrected.length > 0 && corrected.charAt(0) !== corrected.charAt(0).toUpperCase()) {
    corrected = corrected.charAt(0).toUpperCase() + corrected.slice(1);
    errors.push('La oración no inicia con letra mayúscula.');
    tips.push('Inicia siempre tus oraciones con letra mayúscula.');
    score -= 5;
  }

  // Punctuation check
  if (!/[.!?]$/.test(corrected)) {
    corrected += '.';
    errors.push('Falta el punto final (.) al terminar la instrucción.');
    tips.push('Añade punto final (.) al terminar tu oración.');
    score -= 5;
  }

  // Target verb check
  if (verbTarget) {
    const vLower = verbTarget.toLowerCase();
    if (!corrected.toLowerCase().includes(vLower)) {
      errors.push(`No se incluyó el verbo objetivo "${verbTarget}".`);
      tips.push(`Asegúrate de incluir el verbo a practicar: "${verbTarget}".`);
      score -= 20;
    }
  }

  score = Math.max(20, Math.min(100, score));
  const isCorrect = errors.length === 0 && score >= 85;

  const explanation = isCorrect
    ? '¡Excelente! Tu oración cumple perfectamente con la estructura imperativa, ortografía y puntuación en inglés A2.'
    : `Se han identificado ${errors.length} detalle(s) para corregir en tu oración. Revisa la lista para mejorar tu inglés.`;

  return {
    originalSentence: trimmed,
    isCorrect,
    score,
    identifiedErrors: errors.length > 0 ? errors : ['Ningún error gramatical detectado. ¡Excelente redacción!'],
    correctedSentence: corrected,
    explanationEs: explanation,
    grammarTips: tips.length > 0 ? tips.slice(0, 3) : ['Añade adjetivos o adverbios (carefully, gently) para enriquecer tus instrucciones.'],
    nativeAlternative: corrected.startsWith('First,') ? `Next, ${corrected.slice(7)}` : `First, ${corrected.toLowerCase()}`,
    encouragingMessage: isCorrect
      ? '¡Perfecto! Demuestras un excelente dominio de las instrucciones en inglés. 🌟'
      : '¡Buen intento! Aplica las correcciones señaladas para afinar tu fluidez al dar instrucciones. 💪'
  };
}

// API Endpoint for Live Sentence & Tutorial Correction
app.post("/api/correct", async (req, res) => {
  try {
    const { sentence, verbTarget, contextType } = req.body;

    if (!sentence || typeof sentence !== "string" || sentence.trim().length === 0) {
      return res.status(400).json({ error: "Por favor escribe una oración o tutorial para analizar." });
    }

    const systemInstruction = `
You are VerbMaster AI, a friendly, highly encouraging English grammar tutor specialized in teaching action verbs, instructions, and tutorials to Spanish-speaking learners.
Your goal is to evaluate their written sentence or multi-step tutorial based on the "GIVE INSTRUCTIONS" framework:
1. Imperative form ([Verb] + [Object], no "you", no "to", no "-ing" when giving a direct command).
2. Sequencers (First, Then, Next, After that, Once you, Before you, Finally) followed by a comma.
3. Informational "You" + Present Simple (You open the app, You select...).
4. Warnings & Tips (Don't + verb, Be careful when..., You should..., Make sure that...).
5. Prepositions of position and movement (into, in, onto, on, under, next to, before/after).
6. Precision (Adverbs like carefully, gently, quickly, slowly, evenly; Quantities like a little, a few, enough, too much).
7. Closing phrases (And that's it!, Now you're ready!, Enjoy your...!).

Be warm, friendly, and constructive. Provide explanations in SPANISH so the user easily understands.
If the input target verb is provided (${verbTarget || 'none'}), check if they used it correctly.
`;

    const prompt = `
Analiza la siguiente oración/instrucción escrita por el estudiante:
"${sentence}"
${verbTarget ? `Verbo objetivo a practicar: "${verbTarget}"` : ''}
${contextType ? `Contexto o ejercicio: "${contextType}"` : ''}

Proporciona una evaluación detallada en formato JSON con la siguiente estructura:
- originalSentence: el texto exacto escrito por el estudiante
- isCorrect: boolean (true si es 100% correcto o sin errores significativos)
- score: número del 0 al 100 (descuenta puntos si hay faltas ortográficas, "you" al inicio en imperativos, falta de mayúscula, falta de punto o verbo incorrecto)
- identifiedErrors: lista detallada en español de todos los errores específicos encontrados (ej: "Error de ortografía en 'opne'", "Se usó 'you' al inicio de una orden", "Falta mayúscula inicial", "Falta punto final")
- correctedSentence: la versión corregida y perfecta en inglés
- explanationEs: explicación amigable en español sobre qué errores se corrigieron y por qué
- grammarTips: lista de 1 a 3 consejos gramaticales rápidos en español
- nativeAlternative: una alternativa aún más natural o nativa que usaría un hablante de EE.UU.
- encouragingMessage: un mensaje de felicitación o ánimo motivador en español
`;

    let responseText: string | null = null;
    const modelsToTry = ["gemini-2.5-flash", "gemini-2.5-pro"];

    try {
      const ai = getGeminiClient();
      for (const modelName of modelsToTry) {
        try {
          const response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              systemInstruction,
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  originalSentence: { type: Type.STRING },
                  isCorrect: { type: Type.BOOLEAN },
                  score: { type: Type.INTEGER },
                  identifiedErrors: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  correctedSentence: { type: Type.STRING },
                  explanationEs: { type: Type.STRING },
                  grammarTips: {
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                  },
                  nativeAlternative: { type: Type.STRING },
                  encouragingMessage: { type: Type.STRING },
                },
                required: [
                  "originalSentence",
                  "isCorrect",
                  "score",
                  "identifiedErrors",
                  "correctedSentence",
                  "explanationEs",
                  "grammarTips",
                  "nativeAlternative",
                  "encouragingMessage",
                ],
              },
            },
          });
          if (response.text) {
            responseText = response.text;
            break;
          }
        } catch (modelErr: any) {
          // Quietly handle model quota or permission issues and try next model or fallback
          console.log(`Model ${modelName} unavailable (${modelErr.status || modelErr.message || 'quota exceeded'}), using fallback evaluation if needed.`);
        }
      }
    } catch (clientErr) {
      console.log("Gemini API not configured or quota limit reached, using local rule-based evaluation.");
    }

    if (responseText) {
      try {
        const result = JSON.parse(responseText);
        return res.json(result);
      } catch (parseErr) {
        console.error("Failed to parse Gemini JSON response:", parseErr);
      }
    }

    // Fallback if AI quota exceeded, key missing or API rate-limited
    console.log("Serving intelligent local fallback evaluation for sentence analysis.");
    const fallback = generateFallbackCorrection(sentence, verbTarget, contextType);
    return res.json(fallback);

  } catch (err: any) {
    console.error("Error in /api/correct:", err);
    return res.json(generateFallbackCorrection(req.body.sentence || "Open the box."));
  }
});

// Daily Motivational Quote / Tip endpoint
app.get("/api/daily-tip", async (req, res) => {
  try {
    const ai = getGeminiClient();
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: "Genera una frase de motivación corta (en español e inglés) para una persona que aprende verbos e instrucciones en inglés hoy, junto con un tip gramatical rápido sobre imperativos o phrasal verbs.",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            quoteEn: { type: Type.STRING },
            quoteEs: { type: Type.STRING },
            verbTip: { type: Type.STRING },
          },
          required: ["quoteEn", "quoteEs", "verbTip"],
        },
      },
    });
    const data = JSON.parse(response.text || "{}");
    return res.json(data);
  } catch (err) {
    return res.json({
      quoteEn: "Keep going! Practice makes perfect.",
      quoteEs: "¡Sigue adelante! La práctica hace al maestro.",
      verbTip: "Recuerda: al dar instrucciones directas en el imperativo, empieza directamente con el verbo sin decir 'You'. Ej: 'Open the door'.",
    });
  }
});

// Health Check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", app: "VerbMaster" });
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
