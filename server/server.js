import express from "express";
import dotenv from "dotenv";
import { getTranslation, saveTranslation } from "./dbUtils.js";
import * as deepl from "deepl-node";

dotenv.config();

const app = express();
app.use(express.json());

const translator = new deepl.Translator(process.env.DEEPL_API_KEY);

app.post("/translate", async (req, res) => {
  const { text, target } = req.body;

  if (!text || !target) {
    return res.status(400).json({ error: "Missing text or target language" });
  }

  try {
    let translation = await getTranslation(text);
    // Call DeepL API
    if (!translation) {
      const result = await translator.translateText(text, "es", "en-US");
      translation = result.text;

      await saveTranslation(text, translation);
    }
    res.json({ translation });
  } catch (err) {
    console.error("Error Occurred", err);
    res.status(500).json({ error: "Translation failed" });
  }
});

app.listen(process.env.PORT, () =>
  console.log(`🚀 Server running on port ${process.env.PORT}`)
);
