import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client on the server side using process.env
const apiKey = process.env.GEMINI_API_KEY;
const ai = new GoogleGenAI({
  apiKey: apiKey || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// API endpoint for fetching/generating Catholic Daily Liturgy using Gemini + Grounding Search
app.post("/api/liturgy", async (req, res) => {
  try {
    const { date } = req.body;
    if (!date) {
      return res.status(400).json({ error: "A data (YYYY-MM-DD) é obrigatória." });
    }

    // Parse date to verify format
    const parsedDate = new Date(date + "T12:00:00");
    const formattedReadable = parsedDate.toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
    });

    if (!process.env.GEMINI_API_KEY) {
      console.warn("GEMINI_API_KEY not configured. Returning fallback signal.");
      return res.json({ isFallback: true, date: formattedReadable });
    }

    const prompt = `Consulte e pesquise a Liturgia Diária da Igreja Católica Apostólica Romana para o dia ${date} (por extenso: ${formattedReadable}) de forma 100% fiel ao calendário litúrgico oficial da CNBB.
Obtenha as leituras reais e oficiais da Missa do Dia para ${date}:
- O tempo litúrgico correto (e cor litúrgica apropriada para esse tempo)
- Título da solenidade, festa ou memória litúrgica do dia
- Referência e texto da Primeira Leitura (I Leitura) em português do Brasil
- Referência, refrão e estrofes do Salmo Responsorial em português do Brasil
- Se for domingo ou solenidade, inclua a Segunda Leitura (II Leitura) com referência e texto, se não houver retorne nulo
- Referência, aclamação e versículo do Evangelho (Aclamação ao Evangelho)
- Referência e texto do Evangelho da missa do dia em português do Brasil
- Forneça uma URL de imagem decorativa de alta qualidade do Unsplash adequada (como bíblia, velas, igreja, pão e vinho, ou cruz católica). Use exatamente de https://images.unsplash.com/...

Siga rigorosamente o esquema JSON fornecido. Certifique-se de que as passagens e referências sejam as leituras oficiais reais para a data de ${date}.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Você é um especialista em liturgia católica responsável por fornecer as leituras bíblicas oficiais e reais da Santa Missa do dia (Tempo Litúrgico, Primeira Leitura, Salmo, Segunda Leitura se aplicável, e Evangelho).",
        temperature: 0.2,
        tools: [{ googleSearch: {} }],
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            id: { type: Type.STRING },
            title: { type: Type.STRING, description: "Nome/Título da celebração ou dia litúrgico" },
            season: { type: Type.STRING, description: "Tempo litúrgico (ex: Tempo Comum, Tempo Pascal, Tempo da Quaresma, etc.)" },
            seasonColor: { type: Type.STRING, description: "Código Hexadecimal da cor litúrgica da celebração (ex: verde '#2D5A27', vermelho '#ba1a1a', roxo '#5c2d91', branco '#eaeaea', etc.)" },
            date: { type: Type.STRING, description: "Data formatada por extenso" },
            firstReading: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                reference: { type: Type.STRING },
                text: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["title", "reference", "text"]
            },
            psalm: {
              type: Type.OBJECT,
              properties: {
                reference: { type: Type.STRING },
                response: { type: Type.STRING },
                verses: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["reference", "response", "verses"]
            },
            secondReading: {
              type: Type.OBJECT,
              properties: {
                title: { type: Type.STRING },
                reference: { type: Type.STRING },
                text: { type: Type.ARRAY, items: { type: Type.STRING } }
              }
            },
            acclamation: {
              type: Type.OBJECT,
              properties: {
                text: { type: Type.STRING },
                verse: { type: Type.STRING }
              },
              required: ["text", "verse"]
            },
            gospel: {
              type: Type.OBJECT,
              properties: {
                reference: { type: Type.STRING },
                text: { type: Type.ARRAY, items: { type: Type.STRING } }
              },
              required: ["reference", "text"]
            },
            meditationImage: { type: Type.STRING }
          },
          required: ["id", "title", "season", "seasonColor", "date", "firstReading", "psalm", "acclamation", "gospel", "meditationImage"]
        }
      }
    });

    const text = response.text || "{}";
    const liturgyJson = JSON.parse(text);
    res.json(liturgyJson);
  } catch (err: any) {
    console.error("Liturgy API Gemini error:", err);
    res.status(500).json({ error: err?.message || "Erro ao obter liturgia do dia." });
  }
});

// API endpoint for generating Daily Reflection using Gemini
app.post("/api/reflection", async (req, res) => {
  try {
    const { title, date } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: "A chave API do Gemini não está configurada neste aplicativo. Adicione-a nos Secrets." 
      });
    }

    const prompt = `Escreva uma reflexão espiritual curativa, bela, profunda e católica de aproximadamente 120-150 palavras sobre a Liturgia do Dia.
O título da celebração litúrgica é: "${title}" e a data é "${date}".
Foque em transmitir consolação, paz, espiritualidade profunda e uma aplicação prática para a vida cotidiana.
Responda em português (pt-BR) formatado de forma limpa, com parágrafos bem definidos.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "Você é um conselheiro espiritual católico erudito, sábio, compassivo e encorajador.",
        temperature: 0.7,
      }
    });

    const text = response.text || "Nenhuma reflexão disponível hoje.";
    res.json({ reflection: text });
  } catch (err: any) {
    console.error("Gemini API error:", err);
    res.status(500).json({ error: err?.message || "Erro ao gerar reflexão diária." });
  }
});

// API endpoint for generating advice or spiritual chat
app.post("/api/spiritual-advice", async (req, res) => {
  try {
    const { message, context } = req.body;
    
    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({ 
        error: "A chave API do Gemini não está configurada neste aplicativo. Adicione-a nos Secrets." 
      });
    }

    const systemPrompt = `Você é o assistente espiritual "Luz e Fé". Você responde a dúvidas de fé, ajuda a criar orações personalizadas e oferece aconselhamento espiritual de forma humilde, consoladora e fiel à tradição católica. Responda de forma sucinta e calorosa em português do Brasil, usando parágrafos espaçados. Contexto atual: ${context || ""}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: systemPrompt,
        temperature: 0.7,
      }
    });

    const text = response.text || "Estou em oração e silencioso no momento, por favor tente novamente.";
    res.json({ response: text });
  } catch (err: any) {
    console.error("Gemini advice error:", err);
    res.status(500).json({ error: err?.message || "Erro ao processar aconselhamento espiritual." });
  }
});

// Vite middleware for development
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
