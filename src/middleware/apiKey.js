import { createHash, timingSafeEqual } from "node:crypto";

const hash = (value) => createHash("sha256").update(value).digest();

export function requireApiKey(req, res, next) {
  const expected = process.env.API_KEY;
  if (!expected)
    return res.status(500).json({ error: "API_KEY .env mein set karo" });
  const given = req.get("x-api-key") ?? "";
  if (!timingSafeEqual(hash(given), hash(expected))) {
    return res.status(401).json({ error: "API key galat hai" });
  }
  next();
}
