import { handleServerJobAnalysis } from "./aiService.js";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed. Use POST." });
  }

  try {
    const { jobDescription } = req.body || {};
    if (!jobDescription || typeof jobDescription !== "string") {
      return res.status(400).json({ error: "Missing required 'jobDescription' string." });
    }

    const result = await handleServerJobAnalysis(jobDescription);
    return res.status(200).json(result);
  } catch (err) {
    console.error("Error in /api/analyze-job:", err);
    return res.status(500).json({ error: err.message || "Internal server error" });
  }
}
