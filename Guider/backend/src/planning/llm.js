import { GoogleGenAI } from "@google/genai";

async function askGemini(plan, prefsTags) {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const days = plan.map((d) => ({
    day: d.day,
    city: d.city,
    places: d.places.map((p) => ({ id: p.id, name: p.name, visitHours: p.visitHours })),
  }));

  const prompt = `You are an Egypt travel planner.
Use ONLY the places listed below. Do not add, remove or rename places, and do not invent prices or opening hours.
For each day: write a one-sentence intro, put the places in a sensible order with start times (day starts 09:00), and give one short practical tip per place.
Answer with JSON only, in exactly this shape:
{"days":[{"day":1,"intro":"...","items":[{"placeId":"...","time":"09:00","tip":"..."}]}]}

Traveller interests: ${prefsTags.join(", ")}
Days: ${JSON.stringify(days)}`;

  const res = await ai.models.generateContent({
    model: process.env.LLM_MODEL,
    contents: prompt,
    config: { responseMimeType: "application/json" },
  });
  return JSON.parse(res.text);
}

function answerIsValid(answer, plan) {
  // Check 1: the AI must return one entry for each day
  if (!answer || !answer.days || answer.days.length !== plan.length) {
    return false;
  }

  // Check 2: look at each day
  for (let i = 0; i < plan.length; i++) {
    const ourIds = plan[i].places.map((p) => p.id);
    const aiIds = (answer.days[i].items || []).map((item) => item.placeId);

    // same number of places as we gave it
    if (aiIds.length !== ourIds.length) return false;

    // every place the AI used must be one of ours
    for (const id of aiIds) {
      if (!ourIds.includes(id)) return false;
    }
  }

  return true;
}

export async function makeItinerary(plan, prefsTags) {
  const nothingToWrite = plan.every((d) => d.places.length === 0);

  if (!nothingToWrite) {
    try {
      const answer = await askGemini(plan, prefsTags);
      if (answerIsValid(answer, plan)) {
        return {
          days: answer.days.map((d, i) => ({
            day: plan[i].day,
            city: plan[i].city,
            intro: d.intro,
            items: d.items.map((it) => ({
              place: plan[i].places.find((p) => p.id === it.placeId),
              time: it.time,
              tip: it.tip,
            })),
          })),
        };
      }
      console.log("AI answer was not valid -> using the plain plan");
    } catch (error) {
        return error.message;
    }
  }

  return { source: "error", days: [] };
}
