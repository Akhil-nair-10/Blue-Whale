import { GoogleGenAI } from "@google/genai";

import CURATOR_PROMPT from "../config/curatorPrompt.js";

const generateCuratorResponse = async (message, history = []) => {

    if (!process.env.GEMINI_API_KEY) {
        throw new Error("Gemini API key is missing.");
    }

    const ai = new GoogleGenAI({
        apiKey: process.env.GEMINI_API_KEY
    });

    const conversation = [
        ...history.map(item => ({
            role: item.role,
            parts: [
                {
                    text: item.text
                }
            ]
        })),

        {
            role: "user",
            parts: [
                {
                    text: message
                }
            ]
        }
    ];

    const response = await ai.models.generateContent({
        model: process.env.GEMINI_MODEL || "gemini-3.5-flash-lite",

        contents: conversation,

        config: {
            systemInstruction: CURATOR_PROMPT
        }
    });

    if (!response.text) {
        throw new Error("Gemini returned an empty response.");
    }

    return response.text;
};

export default generateCuratorResponse;