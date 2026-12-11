import { GoogleGenAI } from "@google/genai"
export const analyzeIssue = async (issue) => {
    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });
    const { summary, description, errorInfo } = issue
    const prompt = `Issue:${summary},${description},${errorInfo.errorType}`;
    const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: prompt
    }
    )
    return response.text





}