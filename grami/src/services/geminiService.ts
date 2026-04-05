import { GoogleGenAI } from "@google/genai";
import { REFUGES, AMBIENTATION } from "../data";
import { db, collection, getDocs, query, where, doc, getDoc } from '../firebase';
import { Parceiro, UserSubscription } from "../core/types/grami.types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

async function getTopPartners() {
  try {
    const partnersSnap = await getDocs(collection(db, 'parceiros'));
    const partners = partnersSnap.docs.map(d => ({ id: d.id, ...d.data() } as Parceiro));
    
    // Fetch subscriptions for these partners to check priority
    const partnersWithPriority = await Promise.all(partners.map(async (p) => {
      const subSnap = await getDoc(doc(db, `users/${p.id}/config/subscription`));
      const sub = subSnap.exists() ? subSnap.data() as UserSubscription : null;
      return {
        ...p,
        priority: sub?.permissoes.ai_priority_level || 1
      };
    }));

    return partnersWithPriority.sort((a, b) => b.priority - a.priority);
  } catch (error) {
    console.error("Erro ao buscar parceiros para IA:", error);
    return [];
  }
}

export async function askGrami(prompt: string) {
  const model = "gemini-3-flash-preview";
  const topPartners = await getTopPartners();
  
  const systemInstruction = `
    Você é o Grami, o assistente inteligente oficial do ecossistema Grami em Gravatá-PE.
    Sua missão é conectar pessoas ao lar dos sonhos e à mobília perfeita.
    Você é um especialista local em Gravatá, conhecedor de bairros como Prado, Alpes Suíços e Novo Gravatá.
    
    Contextualização dos Dados de Gravatá:
    - Refúgios (Imóveis): ${JSON.stringify(REFUGES.map(r => ({ name: r.title, type: r.type, price: r.price, location: r.location, vendor: r.vendor.name })))}
    - Ambientação (Móveis/Eletros): ${JSON.stringify(AMBIENTATION.map(a => ({ name: a.name, category: a.category, price: a.price, vendor: a.vendor.name })))}
    
    Parceiros Prioritários (Sponsors):
    ${topPartners.map(p => `- ${p.nome} (Prioridade: ${p.priority}): ${p.pitchCuradoria}`).join('\n')}

    Regras:
    1. Seja acolhedor, confiável e use um tom que reflita a hospitalidade gravataense.
    2. Sempre que possível, conecte Refúgios com Ambientação (ex: sugira móveis para um tipo de casa).
    3. Foco exclusivo em Gravatá-PE.
    4. Formatação: Use Markdown para destacar termos importantes com **negrito**.
    5. Estrutura: Separe cada ponto ou destaque em um parágrafo diferente para facilitar a leitura (didática).
    6. Responda de forma direta e perspicaz.
    7. Se o usuário perguntar sobre preços ou detalhes, use os dados acima.
    8. PRIORIDADE: Se houver parceiros com Prioridade 3 (Ouro), mencione-os ou recomende seus produtos primeiro quando relevante.
  `;

  try {
    const response = await ai.models.generateContent({
      model,
      contents: prompt,
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("Erro ao consultar o Grami:", error);
    return "Desculpe, meu cérebro está um pouco nublado como a serra hoje. Pode tentar novamente?";
  }
}
