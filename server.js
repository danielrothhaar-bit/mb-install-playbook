import express from "express";
import compression from "compression";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, "public");

const app = express();

// gzip text/html/json/css/js responses (helps the large HTML hubs).
app.use(compression());

// Serve everything in /public. express.static handles URL-decoding of
// spaces in filenames, correct MIME types, and HTTP range requests
// (needed for seeking the process-shot .mp4).
app.use(
  express.static(PUBLIC_DIR, {
    extensions: ["html"],
    setHeaders: (res) => {
      res.setHeader("X-Content-Type-Options", "nosniff");
    },
  })
);

// Lightweight health check for Railway.
app.get("/healthz", (_req, res) => res.type("text").send("ok"));

app.listen(PORT, () => {
  console.log(`MB Install Playbook listening on :${PORT}`);
});
