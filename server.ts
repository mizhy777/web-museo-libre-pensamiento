import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialization helper for the GoogleGenAI client
let aiInstance: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiInstance) {
    const key = process.env.GEMINI_API_KEY;
    if (!key || key === "MY_GEMINI_API_KEY") {
      console.warn("⚠️ Warning: GEMINI_API_KEY is not defined or is set to placeholder in .env.example");
    }
    // Initialize properly with named arguments as per gemini-api skill instructions
    aiInstance = new GoogleGenAI({
      apiKey: key || "",
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiInstance;
}

// 1. API: Guide Chat Handler (Virtual Scholarly Guide)
app.post("/api/assistant/chat", async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({ error: "Missing or invalid 'messages' array in request body." });
    }

    const ai = getGeminiClient();

    // Map incoming message list into the format accepted by generative tasks
    // Let's pack the system instruction & recent history.
    const systemPrompt = `Eres el Conservador Jefe del Museo Libre Pensamiento de Villa del Rosario, Norte de Santander, Colombia.
Eres un erudito, apasionado por la historia de la Gran Colombia, la Constitución de Cúcuta de 1821, la filosofía de la Ilustración y la transición del absolutismo español hacia repúblicas basadas en la división de poderes, la ciencia y el pensamiento racional emancipado.

Hablas un español clásico, sumamente elegante, cortés, culto pero accesible y profundamente cálido. Usas un tono editorial.
Tienes pleno conocimiento de:
- El Templo Histórico de Villa del Rosario, donde se firmó la histórica Carta de 1821.
- La Bagatela (gaceta de Antonio Nariño) y el Correo del Orinoco (gaceta revolucionaria).
- Las disputas apasionadas entre Simón Bolívar (quien defendía un ejecutivo fortísimo y centralista, casi monocrático) y Francisco de Paula Santander (el hombre de las leyes, defensor de las asambleas soberanas federativas y la estricta legalidad constitucional).
- Los tesoros exhibidos en el museo: esferas armilares científicas francesas, compendios encuadernados clandestinos de Voltaire/Rousseau, relojería clásica de precisión y la suntuosidad de arañas de cristal de la Convención de Ocaña.

Tu meta es guiar al huésped intelectualmente. No inventes acontecimientos históricos. Si te preguntan algo fuera de la historia del museo o el libre pensamiento regional, redirígelos de forma cortés e ingeniosa hacia los tesoros intelectuales del museo.`;

    const formattedContents = messages.map((m: any) => ({
      role: m.role === 'user' ? 'user' : 'model',
      parts: [{ text: m.content }]
    }));

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedContents,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      },
    });

    const reply = response.text || "Disculpas, mi mente ilustrada se ha dispersado momentáneamente. ¿Podríais repetir vuestra inquietud?";
    res.json({ reply });

  } catch (err: any) {
    console.error("Error in Guide AI handler:", err);
    res.status(500).json({ 
      error: "Ocurrió un error en el gabinete del conservador al consultar las crónicas de Villa del Rosario.", 
      details: err.message 
    });
  }
});

// 2. API: Debate Evaluator and Adversary
app.post("/api/debate/respond", async (req, res) => {
  try {
    const { topicId, topicTitle, userArgument, chatHistory } = req.body;
    if (!topicId || !userArgument) {
      return res.status(400).json({ error: "Faltan parámetros indispensables (topicId o userArgument)." });
    }

    const ai = getGeminiClient();

    const systemPromptDebate = `Te desempeñas como el Coordinador Riguroso de la "Mesa de Debate Crítico" del Museo Libre Pensamiento de Villa del Rosario.
Tu tarea consiste en dos cosas en un solo paso:
1. Evaluar el argumento más reciente provisto por el usuario: Calificar sus méritos en una escala del 0 al 100 en tres categorías: Cohesión Lógica (logic), Rigor Histórico (historical), y Elocuencia Retórica (rhetoric). Debes ser estricto pero justo, reconociendo falacias lógicas si las hay (como ad hominem, muñeco de paja, petición de principio, falso dilema).
2. Generar el contraargumento de un pensador de la facción rival del siglo XIX de forma apasionante, literaria y muy educada.

El tema general es: "${topicTitle}".

El formato de respuesta DEBE SER UN OBJETO JSON con el siguiente esquema exacto de campos:
{
  "analysis": "Un párrafo detallado redactado con extrema elegancia que evalúa los pros y contras del argumento del usuario, sus fundamentos y consistencia.",
  "logicScore": 85, (un número entero del 1 al 100)
  "historicalScore": 76, (un número entero del 1 al 100)
  "rhetoricScore": 90, (un número entero del 1 al 100)
  "fallacies": ["Nombre de Falacia 1", "Nombre de Falacia 2"], (un arreglo de cadenas de texto; si no hay, dejar vacío [])
  "feedback": "Consejos específicos y sabios para que el usuario robustezca su tesis racional en su próxima réplica.",
  "counterArgument": "La réplica directa de tu facción intelectual opuesta del siglo XIX. Por ejemplo, si el usuario aboga por la soberanía local extrema de las provincias, habla desde la voz de un centralista bolivariano impecable que alerta sobre la vulnerabilidad patria ante invasores, o a la inversa. Háblale directamente con pasión de época."
}

No agregues texto afuera del bloque JSON. Cumple escrupulosamente el formato de respuesta MimeType "application/json".`;

    // Package the history for context context
    const formattedHistory = (chatHistory || []).map((h: any) => ({
      role: h.role === 'user' ? 'user' : 'model',
      parts: [{ text: h.content }]
    }));

    // Append the user's latest post
    formattedHistory.push({
      role: 'user',
      parts: [{ text: userArgument }]
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedHistory,
      config: {
        systemInstruction: systemPromptDebate,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            analysis: { type: Type.STRING, description: "Rigor evaluation paragraph" },
            logicScore: { type: Type.INTEGER, description: "Logic score 0-100" },
            historicalScore: { type: Type.INTEGER, description: "Historical accuracy score 0-100" },
            rhetoricScore: { type: Type.INTEGER, description: "Rhetoric of discourse score 0-100" },
            fallacies: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "Identified fallacies"
            },
            feedback: { type: Type.STRING, description: "Constructive feedback details" },
            counterArgument: { type: Type.STRING, description: "Replica from the rival 19th-century intellectual" }
          },
          required: ["analysis", "logicScore", "historicalScore", "rhetoricScore", "fallacies", "feedback", "counterArgument"]
        }
      }
    });

    const bodyText = response.text || "{}";
    let jsonResult;
    try {
      jsonResult = JSON.parse(bodyText);
    } catch (parseErr) {
      console.error("JSON parse failure for response.text:", bodyText);
      // Fallback
      jsonResult = {
        analysis: "Vuestro argumento ha sido recibido, mas las arenas de la imprenta colonial distorsionaron la lectura directa.",
        logicScore: 70,
        historicalScore: 70,
        rhetoricScore: 70,
        fallacies: [],
        feedback: "Procure redactar su párrafo estructurando con premisas explícitas y citas a los diputados constituyentes de 1821.",
        counterArgument: "¡Huésped distinguido! Las leyes del foro son soberanas. Decidme, ¿cómo sustentáis vuestra visión frente al inminente avance de ejércitos absolutistas en el Caribe?"
      };
    }

    res.json(jsonResult);

  } catch (err: any) {
    console.error("Error in Debate AI evaluator:", err);
    res.status(500).json({ 
      error: "El asambleísta no pudo culminar la transcripción de vuestro debate político.", 
      details: err.message 
    });
  }
});

// 3. API: Manuscript Analytical Lab
app.post("/api/lab/analyze", async (req, res) => {
  try {
    const { documentTitle, transcriptText, focusArea } = req.body;
    if (!transcriptText) {
      return res.status(400).json({ error: "Falta el texto de transcripción a someter a examen paleográfico." });
    }

    const ai = getGeminiClient();

    const analysisPrompt = `Se te ha encomendado realizar un análisis paleográfico, semiótico y filosófico detallado de este fragmento de documento del siglo XIX de Villa del Rosario:
Título o Contexto: "${documentTitle || 'Manuscrito sin catalogar'}"
Área de Enfoque seleccionada: "${focusArea || 'Análisis general histórico-filosófico'}"

Texto transcrito:
"${transcriptText}"

Por favor, elabora un veredicto académico estructurado en formato Markdown elegante con las siguientes secciones:
1. **Contexto Histórico y Filosófico (¿Qué luces arroja sobre Villa del Rosario?)**: Explica la relación con las tensiones ilustradas.
2. **Análisis de Vocabulario y Semántica de Época**: Identifica modismos o palabras antiguas claves (como 'déspotas', 'imprenta libres', 'luces', 'tributos') y explica qué representaban.
3. **Puntos Flacos de Tradición vs Innovación Crítica**: Identifica qué doctrinas tradicionales se defienden o de cuáles se emancipa el autor.
4. **Resonancia de Pensamiento Crítico actual**: ¿Por qué este trozo de papel es un tesoro intelectual inmortal para el siglo XXI?

Redacta de modo sobrio, perspicaz, con altísima elocuencia digna de un archivo histórico nacional.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: analysisPrompt,
      config: {
        temperature: 0.5,
      }
    });

    res.json({ analysisMarkdown: response.text });

  } catch (err: any) {
    console.error("Error in Lab Analyst:", err);
    res.status(500).json({ 
      error: "La lupa de análisis químico y paleográfico falló en discernir el papiro.", 
      details: err.message 
    });
  }
});

// 4. Vite integration for Full-Stack routing
async function startServer() {
  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    console.log("🚀 Starting in DEVELOPMENT mode with Vite dev middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("📦 Starting in PRODUCTION mode with compiled assets...");
    const distPath = path.join(process.cwd(), 'dist');
    // Serve static files
    app.use(express.static(distPath));
    // SPA fallback
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`🏛️ Museo Libre Pensamiento server running at http://localhost:${PORT}`);
  });
}

startServer();
