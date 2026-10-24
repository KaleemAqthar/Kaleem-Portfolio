import { handleServerChat } from "./aiService.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    const { message, history } = req.body || {};
    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Missing required 'message' string." });
    }

    const result = await handleServerChat(message, history);
    return res.status(200).json(result);
  } catch (err) {
    console.error("Error in /api/chat:", err);
    return res.status(500).json({ error: err.message || "Internal server error" });
  }
}
