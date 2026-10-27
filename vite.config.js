import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handleServerChatStream } from "./api/aiService.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function aiApiDevPlugin() {
  return {
    name: "ai-api-dev-plugin",
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split("?")[0];

        if (req.method === "POST" && (url === "/api/chat" || url === "/api/analyze-job")) {
          let body = "";
          req.on("data", (chunk) => {
            body += chunk;
          });

          req.on("end", async () => {
            try {
              const parsed = body ? JSON.parse(body) : {};

              if (url === "/api/chat") {
                await handleServerChatStream(req, res, parsed);
              } else if (url === "/api/analyze-job") {
                await handleServerChatStream(req, res, {
                  message: `Analyze this job description for fit: ${parsed.jobDescription || ""}`,
                  history: [],
                });
              }
            } catch (err) {
              console.error(`[Dev AI API] Error handling ${url}:`, err.message);
              if (!res.headersSent) {
                res.statusCode = 500;
                res.setHeader("Content-Type", "application/json");
                res.end(JSON.stringify({ error: err.message }));
              }
            }
          });
          return;
        }

        next();
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  // Load env variables into process.env for server-side endpoints
  const env = loadEnv(mode, process.cwd(), "");
  Object.assign(process.env, env);

  return {
    plugins: [react(), tailwindcss(), aiApiDevPlugin()],
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});