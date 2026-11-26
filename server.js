import express from "express";
import OpenAI from "openai";

const app = express();
app.use(express.json({ limit: "12mb" }));

const apiKey = process.env.OPENAI_API_KEY;
if (!apiKey) {
  console.error("Missing OPENAI_API_KEY environment variable.");
  process.exit(1);
}
const client = new OpenAI({ apiKey });
const model = process.env.OPENAI_MODEL || "gpt-5.5";

app.get("/health", (_req, res) => res.json({ ok: true, app: "SACHIN AI" }));

app.post("/chat", async (req, res) => {
  try {
    const message = String(req.body?.message || "").trim();
    const imageUrl = req.body?.image_url ? String(req.body.image_url) : null;
    if (!message && !imageUrl) return res.status(400).json({ error: "message or image_url required" });

    const content = [];
    if (message) content.push({ type: "input_text", text: message });
    if (imageUrl) content.push({ type: "input_image", image_url: imageUrl, detail: "auto" });

    const response = await client.responses.create({
      model,
      instructions: "You are SACHIN AI, a helpful personal assistant. Reply naturally in the language used by the user, especially Hindi or English. Be accurate. If current web information is needed, use web search.",
      input: [{ role: "user", content }],
      tools: [{ type: "web_search" }]
    });

    res.json({ reply: response.output_text || "Maaf kijiye, abhi jawab nahi mila." });
  } catch (error) {
    console.error("SACHIN AI request failed:", error?.message || error);
    res.status(500).json({ error: "AI service temporarily unavailable." });
  }
});

const port = Number(process.env.PORT || 3000);
app.listen(port, () => console.log(`SACHIN AI backend listening on ${port}`));
