import { GoogleGenAI, Type, Schema } from "@google/genai";
import { AnalysisResult } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const responseSchema: Schema = {
  type: Type.OBJECT,
  properties: {
    explanation: {
      type: Type.STRING,
      description: "A very deep, detailed, and clear explanation of the image content, context, and visual elements.",
    },
    generativePrompt: {
      type: Type.STRING,
      description: "A highly detailed, professional stable-diffusion style prompt to generate the exact same image.",
    },
  },
  required: ["explanation", "generativePrompt"],
};

export const analyzeImageDeeply = async (base64Data: string, mimeType: string): Promise<AnalysisResult> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: {
        parts: [
          {
            inlineData: {
              data: base64Data,
              mimeType: mimeType,
            },
          },
          {
            text: `Analyze this image with extreme depth and clarity. 
            
            1. Provide a comprehensive explanation of what is shown. Analyze the subject matter, the lighting, the composition, the text (if any), the emotional tone, and any implicit narrative.
            2. Create a highly detailed image generation prompt (midjourney/stable-diffusion style) that would allow an AI to recreate this exact image. Include details about camera angles, film types, lighting setups, textures, and artistic styles.
            
            Return the result in JSON format.`
          },
        ],
      },
      config: {
        responseMimeType: "application/json",
        responseSchema: responseSchema,
        temperature: 0.4, // Lower temperature for more precise analysis
      },
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text received from Gemini.");
    }

    const result = JSON.parse(text) as AnalysisResult;
    return result;
  } catch (error) {
    console.error("Error analyzing image:", error);
    throw error;
  }
};