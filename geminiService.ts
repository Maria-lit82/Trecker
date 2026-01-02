import { GoogleGenAI } from "@google/genai";

export const getMotivationalPhrase = async (practiceName: string): Promise<string> => {
  const fallbacks = [
    "Ты делаешь огромный вклад в свое будущее!",
    "Твое тело наполняется силой и здоровьем!",
    "Каждый шаг приближает тебя к идеальному состоянию.",
    "Прекрасный выбор! Продолжай в том же духе.",
    "Чистая энергия и гармония теперь внутри тебя.",
    "Дисциплина — это путь к свободе и здоровью!"
  ];

  const apiKey = process.env.API_KEY;
  if (!apiKey) return fallbacks[Math.floor(Math.random() * fallbacks.length)];

  try {
    const ai = new GoogleGenAI({ apiKey });
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Напиши одну короткую (до 7 слов) и вдохновляющую фразу на русском языке для человека, который выполнил задачу: "${practiceName}". Без кавычек.`,
    });
    return response.text?.trim() || fallbacks[0];
  } catch (error) {
    return fallbacks[Math.floor(Math.random() * fallbacks.length)];
  }
};