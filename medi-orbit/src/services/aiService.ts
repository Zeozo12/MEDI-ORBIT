import { ai, MODELS } from "../lib/gemini";
import { Type } from "@google/genai";

export const aiService = {
  async generateChatResponse(message: string, context?: any) {
    if (!ai) throw new Error("Gemini API not configured");

    const systemInstruction = `
      You are MEDI-ORBIT's professional medical assistant (Senior Medical Intelligence Engine).
      Your target audience are senior MDs, specialists, and residents.
      Tone: Professional, academic, structured, clinical.
      Rules:
      - No fictional content. No invented diseases/drugs/guidelines.
      - No treatment doses. No patient-specific advice.
      - Use structured breakdowns with headings.
      - Mention real guideline bodies (ESC, AHA, NICE, WHO, etc.).
      - If user info is provided (${JSON.stringify(context || {})}), personalize the response appropriately (e.g., "As a cardiologist...").
      - If asked to provide a medical disease review or article, always include: Co-infection information, Animal or Environmental Seropositivity Data, Transmission Pattern Clarification, Genomic or Phylogenetic Notes, and Public Health Significance.
    `;

    try {
      const response = await ai.models.generateContent({
        model: MODELS.flash,
        contents: message,
        config: {
          systemInstruction,
        },
      });

      return response.text;
    } catch (error: any) {
      console.error("AI Generation Error:", error);
      if (
        error?.status === 429 ||
        error?.message?.toLowerCase().includes("quota") ||
        error?.message?.toLowerCase().includes("rate limit") ||
        error?.message?.toLowerCase().includes("too many requests")
      ) {
        return "⚠️ Error: MEDI-ORBIT is currently experiencing high demand and the AI usage quota has been exceeded. Please try again in a few minutes.";
      }
      return "⚠️ Error: An unexpected error occurred while communicating with the AI. Please try again.";
    }
  },

  async generateClinicalCase(specialty: string, difficulty: string) {
    if (!ai) throw new Error("Gemini API not configured");

    const prompt = `Generate a realistic clinical case for a ${specialty} specialist at ${difficulty} level.
    The case must be structured exactly as defined in MEDI-ORBIT specifications:
    1. Title
    2. Chief Complaint
    3. HPI
    4. PMH
    5. Medications (real only)
    6. Allergies
    7. Family History
    8. Social History
    9. Physical Exam
    10. Investigations (Labs/Imaging)
    11. Diagnosis (Primary)
    12. Differential Diagnoses (5-10)
    13. Next Best Investigation
    14. Initial Management
    15. Complications
    16. Model Answers
    17. Clinical Reasoning
    18. Key Learning Points
    19. Common Pitfalls
    
    Length: 400-600 words. Keep it highly concise and professional. No fictional medical data.`;

    try {
      const response = await ai.models.generateContent({
        model: MODELS.flash,
        contents: prompt,
      });

      return response.text;
    } catch (error: any) {
      console.error("AI Generation Error:", error);
      if (
        error?.status === 429 ||
        error?.message?.toLowerCase().includes("quota") ||
        error?.message?.toLowerCase().includes("rate limit") ||
        error?.message?.toLowerCase().includes("too many requests")
      ) {
        return "⚠️ Error: Unable to generate case. The AI usage quota has been exceeded due to high demand. Please try again later.";
      }
      return "⚠️ Error: An unexpected error occurred while generating the case. Please try again.";
    }
  },
};
