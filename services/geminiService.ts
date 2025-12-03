import { GoogleGenAI } from "@google/genai";

const apiKey = process.env.API_KEY || '';
const ai = new GoogleGenAI({ apiKey });

export const generateSpeakerNotes = async (slideTitle: string, slideContent: string[]): Promise<string> => {
  if (!apiKey) return "API Key missing. Cannot generate notes.";

  const prompt = `
    You are an expert hospitality marketing professor helping a student present about the Pudong Shangri-La Hotel.
    
    Current Slide Title: ${slideTitle}
    Current Slide Content:
    ${slideContent.join('\n')}

    Task: Write a concise, eloquent, and professional speaker script (approx 50-80 words) for this slide. 
    The tone should be academic yet engaging. Focus on connecting the bullet points to the broader context of luxury hospitality management.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    return response.text || "No notes generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Error generating notes. Please try again.";
  }
};

export const expandContent = async (topic: string, currentPoints: string[]): Promise<string[]> => {
  if (!apiKey) return ["API Key missing."];

  const prompt = `
    Context: A presentation about Pudong Shangri-La Hotel marketing strategy.
    Topic: ${topic}
    Current Points:
    ${currentPoints.join('\n')}

    Task: Provide 2 additional, specific, and high-value bullet points to deepen the analysis of this topic. 
    Focus on specific examples related to Shangri-La or luxury hospitality theory.
    Return ONLY the bullet points as plain text, one per line.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: prompt,
    });
    const text = response.text || "";
    // Clean up response to get just the lines
    return text.split('\n').filter(line => line.trim().length > 0).map(line => line.replace(/^[•-]\s*/, ''));
  } catch (error) {
    console.error("Gemini API Error:", error);
    return ["Error generating content."];
  }
};
