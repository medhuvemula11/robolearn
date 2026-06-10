const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_MODEL = "llama-3.1-8b-instant";

export default async function handler(request, response) {
  if (request.method !== "POST") {
    response.setHeader("Allow", "POST");
    return response.status(405).json({ error: "Use POST to generate a lesson." });
  }

  if (!process.env.GROQ_API_KEY) {
    return response.status(503).json({
      error: "Groq is not configured. Add GROQ_API_KEY in Vercel."
    });
  }

  const prompt = request.body?.prompt?.trim();
  if (!prompt) {
    return response.status(400).json({ error: "Prompt is required." });
  }

  try {
    const groqResponse = await fetch(GROQ_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: process.env.GROQ_MODEL || DEFAULT_MODEL,
        temperature: 0.35,
        response_format: { type: "json_object" },
        messages: [
          {
            role: "system",
            content:
              "You are RoboLearn, a robotics and Arduino teacher. Return JSON only. Keep code beginner-friendly and safe for classroom learning."
          },
          {
            role: "user",
            content: buildPrompt(prompt)
          }
        ]
      })
    });

    if (!groqResponse.ok) {
      const message = await groqResponse.text();
      return response.status(groqResponse.status).json({
        error: "Groq could not generate the lesson.",
        detail: message
      });
    }

    const groqData = await groqResponse.json();
    const content = groqData.choices?.[0]?.message?.content;
    const lesson = normalizeLesson(JSON.parse(content), prompt);

    return response.status(200).json({
      lesson,
      source: `Groq ${process.env.GROQ_MODEL || DEFAULT_MODEL}`
    });
  } catch (error) {
    return response.status(500).json({
      error: "RoboLearn could not parse the AI lesson.",
      detail: error.message
    });
  }
}

function buildPrompt(prompt) {
  return `Create a beginner Arduino lesson for this student request:
"${prompt}"

Return JSON with this exact shape:
{
  "title": "short lesson title",
  "behavior": "one sentence describing expected behavior",
  "code": "complete Arduino sketch as one string",
  "lines": [
    {"number": 1, "text": "matching code line", "explanation": "line explanation"}
  ],
  "components": [
    {
      "name": "Component name",
      "concept": "what this component teaches",
      "beginnerTip": "practical beginner tip",
      "accent": "#35f2c6"
    }
  ],
  "simulation": {
    "type": "blink",
    "ledPin": 9,
    "buttonPin": 2,
    "intervalMs": 2000
  }
}

Use simulation.type "blink", "distance", or "servo".`;
}

function normalizeLesson(rawLesson, prompt) {
  const code = String(rawLesson.code || "").trim();
  const codeLines = code.split("\n");

  return {
    prompt,
    title: rawLesson.title || "Generated Arduino Lesson",
    behavior: rawLesson.behavior || "RoboLearn generated a beginner-friendly robot behavior.",
    code,
    lines: Array.isArray(rawLesson.lines) && rawLesson.lines.length
      ? rawLesson.lines
      : codeLines.map((text, index) => ({
          number: index + 1,
          text,
          explanation: "This line helps create the requested robot behavior."
        })),
    components: Array.isArray(rawLesson.components) ? rawLesson.components : [],
    simulation: rawLesson.simulation || {
      type: "blink",
      ledPin: 9,
      buttonPin: 2,
      intervalMs: 2000
    }
  };
}
