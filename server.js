import express from "express";

const app = express();

app.use(express.json({ limit: "12mb" }));

const PORT = process.env.PORT || 10000;

const NVIDIA_API_KEY = process.env.NVIDIA_API_KEY;

const NVIDIA_MODEL =
  process.env.NVIDIA_MODEL || "nvidia/nemotron-3.5-lightning-30b-a3b";

const NVIDIA_API_URL =
  "https://integrate.api.nvidia.com/v1/chat/completions";

// Health check
app.get("/", (req, res) => {
  res.json({
    status: "online",
    app: "SACHIN AI",
    provider: "NVIDIA",
    message: "SACHIN AI Backend is running"
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    provider: "NVIDIA",
    model: NVIDIA_MODEL
  });
});

// AI Chat
app.post("/chat", async (req, res) => {
  try {
    if (!NVIDIA_API_KEY) {
      return res.status(500).json({
        error: "NVIDIA_API_KEY is missing in Render Environment"
      });
    }

    const message = String(
      req.body?.message || req.body?.prompt || ""
    ).trim();

    if (!message) {
      return res.status(400).json({
        error: "Message is required"
      });
    }

    const response = await fetch(NVIDIA_API_URL, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${NVIDIA_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: NVIDIA_MODEL,
        messages: [
          {
            role: "system",
            content:
              "You are SACHIN AI, a helpful AI assistant. Reply naturally in the same language as the user. Support Hindi and English."
          },
          {
            role: "user",
            content: message
          }
        ],
        temperature: 0.7,
        max_tokens: 2048,
        stream: false
      })
    });

    const data = await response.json();

    if (!response.ok) {
      console.error("NVIDIA API error:", data);

      return res.status(response.status).json({
        error: data?.detail || data?.message ||
          "NVIDIA API request failed"
      });
    }

    const reply =
      data?.choices?.[0]?.message?.content;

    if (!reply) {
      return res.status(502).json({
        error: "NVIDIA returned an empty response"
      });
    }

    return res.json({
      success: true,
      provider: "NVIDIA",
      reply: reply
    });

  } catch (error) {
    console.error("Backend error:", error);

    return res.status(500).json({
      error: "Backend server error",
      details: error.message
    });
  }
});

app.listen(PORT, "0.0.0.0", () => {
  console.log(`SACHIN AI NVIDIA Backend running on port ${PORT}`);
});
