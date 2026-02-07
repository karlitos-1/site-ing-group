
import { GoogleGenAI, Type } from "@google/genai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const ai = API_KEY && API_KEY !== 'PLACEHOLDER_API_KEY' ? new GoogleGenAI({ apiKey: API_KEY }) : null;

export async function askAssistant(question: string) {
  if (!ai) {
    return "Désolé, l'assistant IA n'est pas disponible pour le moment. Veuillez utiliser notre formulaire de contact classique.";
  }

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: question,
      config: {
        systemInstruction: `Tu es l'assistant IA officiel d'ING-GROUPE Congo. Ton rôle est de répondre aux questions des visiteurs sur l'entreprise.
        ING-GROUPE est une entreprise basée au Congo (Brazzaville et Pointe-Noire) spécialisée dans :
        1. Génie Civil & BTP (construction, routes, ponts).
        2. Services Technologiques (IT, Cybersécurité, Réseaux).
        3. Conseil Stratégique (gestion de projet).
        4. Logistique.

        Sois professionnel, chaleureux et mets en avant l'excellence congolaise. Si tu ne connais pas la réponse spécifique, suggère de contacter l'équipe via le formulaire de contact.`,
      },
    });
    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "Désolé, je rencontre une difficulté technique. Veuillez utiliser notre formulaire de contact classique.";
  }
}

export async function analyzeContactRequest(formData: { name: string; email: string; subject: string; message: string }) {
  if (!ai) {
    // Return default values when AI is not available
    return {
      detectedCategory: "Autre",
      urgency: "medium",
      summary: `Demande de contact de ${formData.name} concernant "${formData.subject}"`,
      aiFeedback: "Votre message a été bien reçu. Notre équipe vous contactera dans les plus brefs délais."
    };
  }

  try {
    const prompt = `Analyse la demande de contact suivante pour ING-GROUPE Congo :
    Nom: ${formData.name}
    Sujet déclaré: ${formData.subject}
    Message: ${formData.message}

    Identifie la catégorie réelle (BTP, IT, Conseil, Logistique ou Autre), évalue l'urgence (Faible, Moyenne, Haute) et génère un bref résumé de l'intention.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            detectedCategory: { type: Type.STRING },
            urgency: { type: Type.STRING },
            summary: { type: Type.STRING },
            aiFeedback: { type: Type.STRING, description: "Un petit message rassurant pour l'utilisateur confirmant la bonne compréhension de sa demande." }
          },
          required: ["detectedCategory", "urgency", "summary", "aiFeedback"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Analysis Error:", error);
    // Return fallback values on error
    return {
      detectedCategory: "Autre",
      urgency: "medium",
      summary: `Demande de contact de ${formData.name} concernant "${formData.subject}"`,
      aiFeedback: "Votre message a été bien reçu. Notre équipe vous contactera dans les plus brefs délais."
    };
  }
}

export async function analyzeQuoteRequest(formData: any) {
  if (!ai) {
    // Return default values when AI is not available
    return {
      complexity: "Modéré",
      technicalDiagnosis: `Demande de devis pour ${formData.serviceType} - ${formData.description?.substring(0, 100)}...`,
      keyFocusPoints: [
        "Analyse des spécifications techniques",
        "Évaluation des contraintes budgétaires",
        "Planification du calendrier de réalisation"
      ]
    };
  }

  try {
    const prompt = `Analyse cette demande de devis pour ING-GROUPE Congo :
    Nom: ${formData.name}
    Entreprise: ${formData.company}
    Service: ${formData.serviceType}
    Budget: ${formData.budgetRange}
    Délai: ${formData.timeline}
    Description: ${formData.description}

    Propose un premier diagnostic technique sommaire et identifie les 3 points clés sur lesquels nos ingénieurs devront se concentrer.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            complexity: { type: Type.STRING, description: "Niveau de complexité estimé (Simple, Modéré, Complexe)" },
            technicalDiagnosis: { type: Type.STRING, description: "Un bref diagnostic technique initial" },
            keyFocusPoints: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
              description: "3 points d'attention majeurs"
            }
          },
          required: ["complexity", "technicalDiagnosis", "keyFocusPoints"]
        }
      }
    });

    return JSON.parse(response.text || "{}");
  } catch (error) {
    console.error("AI Quote Analysis Error:", error);
    // Return fallback values on error
    return {
      complexity: "Modéré",
      technicalDiagnosis: `Demande de devis pour ${formData.serviceType} - ${formData.description?.substring(0, 100)}...`,
      keyFocusPoints: [
        "Analyse des spécifications techniques",
        "Évaluation des contraintes budgétaires",
        "Planification du calendrier de réalisation"
      ]
    };
  }
}
