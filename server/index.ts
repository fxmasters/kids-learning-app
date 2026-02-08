import express from "express";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Determine static path
const staticPath = process.env.NODE_ENV === "production"
  ? path.resolve(__dirname, "..", "dist", "public")
  : path.resolve(__dirname, "..", "dist", "public");

// Serve static files
app.use(express.static(staticPath, {
  maxAge: "1d",
  etag: false,
}));

// API routes can go here
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// SPA fallback - serve index.html for all non-API routes
app.get("*", (_req, res) => {
  res.sendFile(path.join(staticPath, "index.html"), (err) => {
    if (err) {
      res.status(500).send("Error loading application");
    }
  });
});

// Only start server if not in serverless environment
if (process.env.VERCEL !== "1") {
  const port = process.env.PORT || 3000;
  app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

export default app;
