
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

export async function analyzeAndRestore(imageBuffer: string): Promise<{ history: string; style: string; era: string }> {
  // We use gemini-3-flash-preview for text analysis of the image
  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: imageBuffer,
          },
        },
        {
          text: "Analyze this image of a ruin or old photo. Provide its historical significance, architectural style, and estimated era. Return the response in JSON format.",
        },
      ],
    },
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          history: { type: Type.STRING, description: "A detailed 2-3 sentence history of the site/photo context." },
          style: { type: Type.STRING, description: "The specific architectural style identified." },
          era: { type: Type.STRING, description: "The historical era or period." }
        },
        required: ["history", "style", "era"]
      }
    }
  });

  const data = JSON.parse(response.text);
  return data;
}

export async function generateRestoredImage(imageBuffer: string, prompt: string): Promise<string> {
  // Use gemini-2.5-flash-image for image-to-image restoration simulation
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: {
      parts: [
        {
          inlineData: {
            mimeType: 'image/jpeg',
            data: imageBuffer,
          },
        },
        {
          text: `Fully restore this heritage site to its original architectural glory. Reconstruct missing parts, apply original textures like sandstone and marble, and enhance lighting. The result should look like a pristine, high-resolution 3D visualization. Style: ${prompt}`,
        },
      ],
    },
  });

  for (const part of response.candidates[0].content.parts) {
    if (part.inlineData) {
      return `data:image/png;base64,${part.inlineData.data}`;
    }
  }
  
  // Fallback to a placeholder if image generation fails (for demo purposes)
  return "https://picsum.photos/seed/restored/1024/768";
}
