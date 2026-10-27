import { handleServerChatStream } from "./aiService.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    return await handleServerChatStream(req, res);
  } catch (err) {
    console.error("Error in /api/chat:", err);
    if (!res.headersSent) {
      return res.status(500).json({ error: err.message || "Internal server error" });
    }
    res.end();
  }
}
