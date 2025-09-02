import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { GoogleGenerativeAI } from "@google/generative-ai";

config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json({ limit: "20mb" }));
app.use(express.urlencoded({ extended: true, limit: "20mb" }));
app.use(cors({ origin: "http://localhost:5173" }));

const googleAI = new GoogleGenerativeAI(process.env.API_KEY);
const geminiModel = googleAI.getGenerativeModel({ model: "gemini-2.5-flash" });

app.post("/generate", async (req, res) => {
  console.log("generate");
  const image = req.body.image;
  const context = req.body.context;

  try {
    const imageWithoutPrefix = image.replace(/^data:image\/(jpeg|png|jpg);base64,/, "");
    const parts = [
      {
        text: `You are an AI caption generator. Look at the following image. Generate exactly ONE best possible caption that is concise, natural, human-like, and directly relevant to the given context: ${context}. Do not return multiple options, only a single caption string. Return only the caption, nothing else.`,
      },
      {
        inlineData: {
          mimeType: "image/jpeg", 
          data: imageWithoutPrefix,
        },
      },
    ];
    const result = await geminiModel.generateContent({ contents: [{ parts }] });
    const response = result.response;
    const caption = response.text();

    if (caption) {
      res.status(200).json({ caption });
    } else {
      res.status(500).json({ error: "Failed to generate a valid caption." });
    }
  } catch (error) {
    console.error("Error:", error);
    res
      .status(500)
      .json({ error: "An error occurred while generating the caption." });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port: ${PORT}`);
});
