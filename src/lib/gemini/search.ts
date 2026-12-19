interface GroundingSource {
  title: string;
  url: string;
}

interface GroundedGeneration<T> {
  data: T;
  sources: GroundingSource[];
}

interface GeminiGroundedResponse {
  candidates?: Array<{
    content?: { parts?: Array<{ text?: string }> };
    groundingMetadata?: {
      groundingChunks?: Array<{ web?: { title?: string; uri?: string } }>;
    };
  }>;
  error?: { message?: string };
}

export async function generateGroundedJSONWithGemini<T>(
  prompt: string,
): Promise<GroundedGeneration<T>> {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error("GEMINI_API_KEY is not configured");
  }

  const response = await fetch(
    "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        tools: [{ google_search: {} }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 8192 },
      }),
      signal: AbortSignal.timeout(30_000),
    },
  );

  const result = (await response.json()) as GeminiGroundedResponse;
  if (!response.ok) {
    console.error("Gemini Search grounding request failed:", response.status, result.error?.message);
    throw new Error("Web-grounded AI search is temporarily unavailable");
  }

  const candidate = result.candidates?.[0];
  const text = candidate?.content?.parts
    ?.map(part => part.text ?? "")
    .join("")
    .trim();

  if (!candidate || !text) {
    throw new Error("Web-grounded AI search returned no answer");
  }

  const cleaned = text
    .replace(/^```(?:json)?\s*/i, "")
    .replace(/\s*```$/, "")
    .trim();
  const json = extractJSON(cleaned);

  let data: T;
  try {
    data = JSON.parse(json) as T;
  } catch {
    throw new Error("Web-grounded AI search returned invalid JSON");
  }

  const sourceMap = new Map<string, GroundingSource>();
  for (const chunk of candidate.groundingMetadata?.groundingChunks ?? []) {
    const url = chunk.web?.uri;
    if (!url || !/^https?:\/\//i.test(url)) continue;
    sourceMap.set(url, { title: chunk.web?.title || url, url });
  }

  return { data, sources: Array.from(sourceMap.values()) };
}

function extractJSON(text: string): string {
  const start = text.search(/[\[{]/);
  if (start < 0) return text;

  const opening = text[start];
  const closing = opening === "{" ? "}" : "]";
  let depth = 0;
  let inString = false;
  let escaped = false;

  for (let index = start; index < text.length; index += 1) {
    const character = text[index];
    if (inString) {
      if (escaped) escaped = false;
      else if (character === "\\") escaped = true;
      else if (character === '"') inString = false;
      continue;
    }

    if (character === '"') inString = true;
    else if (character === opening) depth += 1;
    else if (character === closing) {
      depth -= 1;
      if (depth === 0) return text.slice(start, index + 1);
    }
  }

  return text;
}
