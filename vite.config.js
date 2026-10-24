import { defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { handleServerChat, handleServerJobAnalysis } from "./api/aiService.js";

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
            res.setHeader("Content-Type", "application/json");

            try {
              const parsed = body ? JSON.parse(body) : {};

              if (url === "/api/chat") {
                const result = await handleServerChat(parsed.message, parsed.history);
                res.statusCode = 200;
                res.end(JSON.stringify(result));
              } else if (url === "/api/analyze-job") {
                const result = await handleServerJobAnalysis(parsed.jobDescription);
                res.statusCode = 200;
                res.end(JSON.stringify(result));
              }
            } catch (err) {
              console.error(`[Dev AI API] Error handling ${url}:`, err.message);
              res.statusCode = 500;
              res.end(JSON.stringify({ error: err.message }));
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