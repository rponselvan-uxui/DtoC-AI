import { GoogleGenAI } from "@google/genai";

const fileToGenerativePart = async (file: File) => {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result.split(',')[1]);
      } else {
        // Handle ArrayBuffer case if necessary, though for web uploads it's typically a data URL
        resolve(''); // Or handle error
      }
    };
    reader.readAsDataURL(file);
  });
  const base64EncodedData = await base64EncodedDataPromise;
  return {
    inlineData: { data: base64EncodedData, mimeType: file.type },
  };
};

export const generateCodeFromImage = async (imageFile: File, prompt: string): Promise<string> => {
  if (!process.env.API_KEY) {
    throw new Error("API_KEY environment variable not set.");
  }

  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

  const imagePart = await fileToGenerativePart(imageFile);
  
  // FIX: Separate system instruction from the user prompt for clarity and to follow best practices.
  const systemInstruction = `You are an expert frontend developer specializing in React and Tailwind CSS.
  Based on the provided image and user prompt, generate a single, complete, and functional React component using TypeScript (.tsx) and Tailwind CSS.
  - The code should be clean, modern, and production-ready.
  - Use functional components and React hooks.
  - Do not include any explanations, comments, or markdown formatting like \`\`\`tsx. Just return the raw code.
  - Ensure the component is self-contained.`;

  const textPart = {
    text: prompt,
  };

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: { parts: [imagePart, textPart] },
      config: {
        systemInstruction,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Error generating content from Gemini:", error);
    throw new Error("The AI model failed to generate a response. Please check your input and try again.");
  }
};
