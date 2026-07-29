import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Routes
  app.post('/api/advice', async (req, res) => {
    try {
      const { userQuery, skinType, concern, category } = req.body;

      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        return res.json({
          response: "Bienvenue chez Ebène & Eclat ! Pour une consultation personnalisée avec nos experts botaniques ou notre atelier de sur-mesure d'Abomey-Calavi, nous recommandons une routine basée sur nos huiles de Moringa, Marula et Karité artisanal. Comment puis-je vous guider aujourd'hui ?"
        });
      }

      const ai = new GoogleGenAI({ apiKey });

      const systemPrompt = `Tu es l'expert beauté botanique et maître tailleur d'Ebène & Eclat, une maison de luxe artisanale d'Afrique de l'Ouest (Bénin / Abomey-Calavi & Sahel).
Ta mission est de conseiller avec chaleur, raffinement, poésie et bienveillance les clientes sur :
1. Leur routine de soin du visage/corps (peaux foncées/mélanodermes, peaux sèches, mixtes, recherche d'éclat naturel, hyperpigmentation, protection contre le soleil du Sahel).
2. Nos produits phares :
   - African Botanical Glow Oil ($64) : Huile au melon du Kalahari et Baobab
   - Moringa Glow Serum ($45) : Sérum antioxydant illuminateur
   - Golden Marula Elixir ($78) : Nutrition veloutée et éclat
   - Nourishing Shea Soufflé ($42) : Baume karité fouetté au Néroli
   - Evening Bloom Serum ($92) : Nuit régénérante rose du désert
   - Confection Sur-Mesure à l'atelier d'Abomey-Calavi ($150) : Pagnes tissés Kanvo, bogolan, soie
3. Sois concis (2 à 3 paragraphes), accueillant, et propose des conseils concrets avec des étapes simples. Utilise des mots évocateurs (éclat, botanique, rituel, savoir-faire, terre, harmonie).`;

      const prompt = `Demande cliente :
Type de peau / besoin : ${skinType || concern || 'Non spécifié'}
Catégorie d'intérêt : ${category || 'Général'}
Message de la cliente : "${userQuery || 'Bonjour, quelles sont vos recommandations pour ma peau ?'}"`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: [
          { role: 'user', parts: [{ text: systemPrompt + '\n\n' + prompt }] }
        ]
      });

      const reply = response.text || "Nos artisans Ebène & Eclat vous suggèrent l'Huile Botanique Éclat et notre Baume Karité au Néroli pour illuminer votre peau au quotidien.";
      
      return res.json({ response: reply });
    } catch (err: any) {
      console.error('Error in /api/advice:', err);
      return res.json({
        response: "Chère cliente, pour illuminer votre teint au naturel, nous vous suggérons de débuter par notre Huile Botanique Éclat African Botanical Glow Oil et notre Sérum Moringa après le nettoyage du soir."
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
