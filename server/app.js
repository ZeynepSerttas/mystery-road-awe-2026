// The REST API. Read-only: only GET, nothing is ever saved.

import express from "express";
import { caseData } from "./caseData.js";

export const app = express();

// For testing: /api/evidence?delay=2000 answers 2 seconds later,
// /api/evidence?fail=1 answers with an error,
// /api/evidence?empty=1 answers with an empty list
app.use("/api", async (req, res, next) => {
  const delay = Number(req.query.delay) || 0;
  await new Promise((resolve) => setTimeout(resolve, delay));

  if (req.query.fail === "1") {
    res.sendStatus(500);
    return;
  }
  next();
});

// GET /api/case, /api/evidence, /api/people, /api/locations, /api/timeline
for (const name of Object.keys(caseData)) {
  app.get("/api/" + name, (req, res) => {
    if (req.query.empty === "1" && Array.isArray(caseData[name])) {
      res.json([]);
      return;
    }
    res.json(caseData[name]);
  });
}
