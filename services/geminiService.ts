import { GoogleGenAI } from "@google/genai";

const API_KEY = process.env.API_KEY || '';

class GeminiService {
  private ai: GoogleGenAI | null = null;
  private modelId = 'gemini-3-flash-preview';

  constructor() {
    if (API_KEY) {
      this.ai = new GoogleGenAI({ apiKey: API_KEY });
    }
  }

  public async *streamChatResponse(history: { role: string; parts: { text: string }[] }[], newMessage: string) {
    if (!this.ai) {
      yield "⚠️ Chave de API não configurada. Por favor, adicione sua API KEY.";
      return;
    }

    try {
      const chat = this.ai.chats.create({
        model: this.modelId,
        config: {
          systemInstruction: "Você é um consultor financeiro sênior da Fincon Consultoria. Você é especialista em contabilidade brasileira, impostos (Simples Nacional, Lucro Presumido, Lucro Real), gestão financeira e redução de custos. Seja profissional, cortês e direto. Ajude o usuário com dúvidas sobre abertura de empresas, migração de regime tributário e saúde financeira. Responda em Português do Brasil.",
        },
        history: history,
      });

      const result = await chat.sendMessageStream({ message: newMessage });

      for await (const chunk of result) {
        if (chunk.text) {
          yield chunk.text;
        }
      }
    } catch (error) {
      console.error("Gemini API Error:", error);
      yield "Desculpe, ocorreu um erro ao processar sua solicitação. Tente novamente mais tarde.";
    }
  }
}

export const geminiService = new GeminiService();
