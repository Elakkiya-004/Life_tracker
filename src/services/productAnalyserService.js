/**
 * AI-Powered Product & Ingredient Analyser Service
 * Cross-references product ingredient lists and/or label photos against the
 * Cosmetic Toxicology Reference PDFs using Google Gemini Vision, OpenAI GPT-4o-mini Vision,
 * or the built-in Local PDF Toxicology Engine.
 */

import {
  HARMFUL_CHEMICAL_DATABASE,
  SAFE_BENEFICIAL_INGREDIENTS,
  RISK_TIERS,
  PRODUCT_CATEGORIES,
  PDF_MASTER_PROMPT_CONTEXT,
} from './cosmeticRiskData';
import { getOpenAiApiKey, saveOpenAiApiKey } from './aiCalorieService';

const GEMINI_STORAGE_KEY = 'life_tracker_gemini_api_key';
const DEFAULT_GEMINI_KEY = import.meta.env.VITE_GEMINI_API_KEY || '';

export { getOpenAiApiKey, saveOpenAiApiKey };

export const getGeminiApiKey = () => {
  try {
    const saved = localStorage.getItem(GEMINI_STORAGE_KEY);
    if (saved && saved.trim()) return saved.trim();
  } catch {}
  return DEFAULT_GEMINI_KEY;
};

export const saveGeminiApiKey = (key) => {
  try {
    if (key && key.trim()) {
      localStorage.setItem(GEMINI_STORAGE_KEY, key.trim());
    } else {
      localStorage.removeItem(GEMINI_STORAGE_KEY);
    }
  } catch {}
};

export const getActiveAiProvider = () => {
  const geminiKey = getGeminiApiKey();
  if (geminiKey) return { provider: 'gemini', label: 'Google Gemini 2.5 Flash (Vision + PDF)', key: geminiKey };
  const openAiKey = getOpenAiApiKey();
  if (openAiKey) return { provider: 'openai', label: 'OpenAI GPT-4o-mini (Vision + PDF)', key: openAiKey };
  return { provider: 'local', label: 'Local PDF Toxicology Engine (Offline)', key: '' };
};

const escapeRegex = (str) => str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

const getScoreMeta = (score) => {
  if (score >= 88) return { grade: 'A+', status: 'safe', label: 'Clean & Safe Choice', color: '#10b981' };
  if (score >= 74) return { grade: 'A', status: 'mostly_safe', label: 'Low Risk / Generally Safe', color: '#34d399' };
  if (score >= 55) return { grade: 'B', status: 'moderate', label: 'Moderate Concern — Check Risks', color: '#f59e0b' };
  if (score >= 35) return { grade: 'C', status: 'caution', label: 'High Caution Advised', color: '#fb923c' };
  return { grade: 'F', status: 'high_risk', label: 'Avoid / High-Concern Chemicals', color: '#ef4444' };
};

/**
 * Local PDF Toxicology Engine (Zero API Key Required)
 * Matches ingredient text against every rule in both reference PDFs.
 */
export const analyzeProductLocally = ({
  productName = 'Product',
  category = 'serum',
  ingredientsText = '',
  hasImageWithoutKey = false,
}) => {
  const cleanText = (ingredientsText || '').trim();
  const lower = cleanText.toLowerCase();

  if (!cleanText) {
    return {
      productName: productName || 'Unnamed Product',
      category,
      safetyScore: 0,
      grade: 'N/A',
      status: 'needs_input',
      verdictLabel: hasImageWithoutKey
        ? 'AI Vision Key Needed to Read Image'
        : 'No Ingredients Provided',
      summary: hasImageWithoutKey
        ? 'You uploaded an image, but no Gemini or OpenAI API key is configured to read text from photos. Paste the ingredient list below for instant offline PDF analysis, or add a free Gemini API key in AI Setup.'
        : 'Please paste the product ingredient list (INCI) or upload a label photo with an AI key configured.',
      extractedIngredients: [],
      flaggedChemicals: [],
      safeIngredients: [],
      hiddenRisks: [],
      recommendations: [
        'Paste the full INCI ingredient list from the product packaging or website.',
        'Or add a free Google Gemini API key in AI Setup to scan product photos automatically.',
      ],
      isLocalFallback: true,
    };
  }

  // Split ingredient list into individual items
  const extractedIngredients = cleanText
    .split(/[,;\n•|/]+/)
    .map((s) => s.trim())
    .filter((s) => s.length > 1);

  const flaggedChemicals = [];
  const matchedIds = new Set();

  HARMFUL_CHEMICAL_DATABASE.forEach((chem) => {
    const matchedTerms = [];

    chem.aliases.forEach((alias) => {
      const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(alias.toLowerCase())}(?:$|[^a-z0-9])`, 'i');
      if (pattern.test(lower)) {
        matchedTerms.push(alias);
      }
    });

    if (Array.isArray(chem.regexPatterns)) {
      chem.regexPatterns.forEach((rxStr) => {
        const rx = new RegExp(rxStr, 'gi');
        const matches = lower.match(rx);
        if (matches) {
          matches.forEach((m) => {
            if (!matchedTerms.includes(m.trim())) matchedTerms.push(m.trim());
          });
        }
      });
    }

    if (matchedTerms.length > 0 && !matchedIds.has(chem.id)) {
      matchedIds.add(chem.id);
      flaggedChemicals.push({
        id: chem.id,
        name: chem.name,
        tier: chem.tier,
        tierLabel: RISK_TIERS[chem.tier].label,
        matchedIngredients: [...new Set(matchedTerms)],
        healthRisks: chem.healthRisks,
        functionInCosmetics: chem.functionInCosmetics,
        saferAlternative: chem.saferAlternative,
      });
    }
  });

  // Sort flagged chemicals by severity (Tier 1 first)
  flaggedChemicals.sort((a, b) => a.tier - b.tier);

  // Detect implicit / hidden contamination risks from PDFs
  const hiddenRisks = [];
  if (/\b(sles|sodium laureth sulfate|peg[-\s]?\d+|polysorbate|ceteareth|steareth|laureth)\b/i.test(lower)) {
    hiddenRisks.push('1,4-Dioxane Contamination Risk: Ethoxylated ingredients (SLES, PEGs, Polysorbates, Ceteareth) can carry trace carcinogenic 1,4-dioxane.');
  }
  if (/\b(fragrance|parfum|aroma)\b/i.test(lower)) {
    hiddenRisks.push('Hidden Phthalates Risk: Under "Fragrance" or "Parfum", manufacturers can legally conceal phthalates (DEP) and dozens of undisclosed allergens.');
  }
  if (['lip', 'eye', 'foundation'].includes(category) && /\b(iron oxides?|ci\s*7749\d|mica|titanium dioxide|zinc oxide|talc)\b/i.test(lower)) {
    hiddenRisks.push('Heavy Metal Impurity Watch (PDF 2): Lip, eye, and mineral-pigment products can carry trace lead, arsenic, nickel, or chromium impurities unless third-party tested.');
  }
  if (['lip', 'serum', 'sunscreen', 'body_lotion', 'deodorant', 'eye'].includes(category)) {
    const catInfo = PRODUCT_CATEGORIES.find((c) => c.id === category);
    if (catInfo) {
      hiddenRisks.push(`High-Exposure Category (${catInfo.label}): ${catInfo.exposure} — harmful ingredients here carry greater daily absorption risk than rinse-off washes.`);
    }
  }

  // Spot safe/beneficial ingredients
  const safeIngredients = [];
  SAFE_BENEFICIAL_INGREDIENTS.forEach((safe) => {
    const pattern = new RegExp(`(?:^|[^a-z0-9])${escapeRegex(safe)}(?:$|[^a-z0-9])`, 'i');
    if (pattern.test(lower)) {
      safeIngredients.push(safe);
    }
  });

  // Compute Safety Score (0 - 100)
  let score = 100;
  flaggedChemicals.forEach((f) => {
    const basePenalty = RISK_TIERS[f.tier]?.penalty || 10;
    // Leave-on / Lip / Eye products carry higher exposure weight per PDFs
    const exposureMultiplier = ['lip', 'eye', 'serum', 'sunscreen', 'deodorant'].includes(category) ? 1.15 : 1.0;
    score -= Math.round(basePenalty * exposureMultiplier);
  });

  // Small bonus for beneficial clean actives if no Tier 1 risks
  const hasTier1 = flaggedChemicals.some((f) => f.tier === 1);
  if (!hasTier1 && safeIngredients.length >= 2) {
    score = Math.min(100, score + 4);
  }
  score = Math.max(0, Math.min(100, score));

  const meta = getScoreMeta(score);
  const tier1Count = flaggedChemicals.filter((f) => f.tier === 1).length;
  const tier2Count = flaggedChemicals.filter((f) => f.tier === 2).length;
  const tier3Count = flaggedChemicals.filter((f) => f.tier === 3).length;

  const recommendations = [];
  if (flaggedChemicals.length === 0) {
    recommendations.push('No Tier 1, Tier 2, or Tier 3 harmful chemicals from the reference PDFs were detected in this ingredient list.');
  } else {
    flaggedChemicals.slice(0, 4).forEach((f) => {
      if (f.saferAlternative) recommendations.push(f.saferAlternative);
    });
  }

  return {
    productName: productName || 'Analyzed Product',
    category,
    safetyScore: score,
    grade: meta.grade,
    status: meta.status,
    verdictLabel: meta.label,
    summary:
      flaggedChemicals.length === 0
        ? `Clean formula! Detected ${extractedIngredients.length} ingredients with 0 flagged harmful chemicals from the toxicology PDFs.`
        : `Found ${flaggedChemicals.length} concern(s): ${tier1Count} Tier 1 (High), ${tier2Count} Tier 2 (Moderate), ${tier3Count} Tier 3 (Low/Situational).`,
    extractedIngredients,
    flaggedChemicals,
    safeIngredients: [...new Set(safeIngredients)],
    hiddenRisks,
    recommendations: [...new Set(recommendations)],
    isLocalFallback: true,
  };
};

const parseBase64DataUrl = (dataUrl) => {
  const match = /^data:([^;]+);base64,(.+)$/.exec(dataUrl || '');
  if (!match) return null;
  return { mimeType: match[1], data: match[2] };
};

const buildAnalysisSystemPrompt = () => `You are an expert Cosmetic Toxicologist & Consumer Safety AI Assistant.
Analyze the user's product from the uploaded image (read the full INCI ingredient list and packaging claims carefully) and/or pasted ingredient text.
Cross-reference every single ingredient strictly against the user's two Reference PDFs below:

${PDF_MASTER_PROMPT_CONTEXT}

Respond STRICTLY with a valid JSON object matching this exact schema:
{
  "productName": "Detected or provided product name",
  "category": "facewash | serum | sunscreen | lip | eye | foundation | body_lotion | body_wash | deodorant | haircare | nail",
  "safetyScore": 85,
  "grade": "A+ | A | B | C | D | F",
  "verdictLabel": "Short clear verdict e.g. Clean & Safe Choice / Moderate Endocrine Risk / Avoid - High Concern",
  "summary": "2-3 sentence clear summary citing the PDF tiers and exposure route.",
  "extractedIngredients": ["Aqua", "Glycerin", "..."],
  "flaggedChemicals": [
    {
      "name": "Chemical Group Name from PDF (e.g. Parabens, PFAS, Formaldehyde & Releasers)",
      "tier": 1,
      "tierLabel": "Tier 1: High Concern | Tier 2: Moderate Concern | Tier 3: Low to Situational Concern",
      "matchedIngredients": ["exact ingredient(s) found on label"],
      "healthRisks": "Primary health risks from the PDF",
      "saferAlternative": "Practical safer alternative from the PDF"
    }
  ],
  "safeIngredients": ["Glycerin", "Niacinamide", "..."],
  "hiddenRisks": ["Any implicit risks from PDFs e.g. 1,4-dioxane in SLES/PEGs, hidden phthalates in Fragrance, heavy metal impurity watch in lip/eye pigments"],
  "recommendations": ["Actionable safety tip 1 from PDF", "Actionable safety tip 2"]
}`;

/**
 * Analyze a single product using Gemini Vision, OpenAI Vision, or Local PDF Engine
 */
export const analyzeProductWithAI = async ({
  productName = '',
  category = 'serum',
  ingredientsText = '',
  imageBase64 = null,
}) => {
  const { provider, key } = getActiveAiProvider();

  if (!key) {
    return analyzeProductLocally({
      productName,
      category,
      ingredientsText,
      hasImageWithoutKey: Boolean(imageBase64),
    });
  }

  const systemPrompt = buildAnalysisSystemPrompt();
  const userText = `Product Name: ${productName || 'Detect from image if visible'}
Product Category: ${category}
Pasted Ingredient List: ${ingredientsText ? ingredientsText.trim() : '(None pasted — please read the ingredient label from the attached image)'}
Please extract all ingredients, cross-check against the PDF Toxicology Reference, and return the JSON analysis.`;

  try {
    let rawJsonText = '';

    if (provider === 'gemini') {
      const parts = [{ text: `${systemPrompt}\n\nUSER INPUT:\n${userText}` }];
      if (imageBase64) {
        const parsedImg = parseBase64DataUrl(imageBase64);
        if (parsedImg) {
          parts.push({
            inline_data: {
              mime_type: parsedImg.mimeType,
              data: parsedImg.data,
            },
          });
        }
      }

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts }],
            generationConfig: {
              responseMimeType: 'application/json',
              temperature: 0.2,
            },
          }),
        }
      );

      const data = await resp.json();
      if (!resp.ok || data.error) {
        throw new Error(data.error?.message || 'Gemini API request failed');
      }
      rawJsonText = data.candidates?.[0]?.content?.parts?.[0]?.text || '';
    } else if (provider === 'openai') {
      const userContent = [{ type: 'text', text: userText }];
      if (imageBase64) {
        userContent.push({
          type: 'image_url',
          image_url: { url: imageBase64, detail: 'high' },
        });
      }

      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemPrompt },
            { role: 'user', content: userContent },
          ],
          response_format: { type: 'json_object' },
          temperature: 0.2,
        }),
      });

      const data = await resp.json();
      if (!resp.ok || data.error) {
        throw new Error(data.error?.message || 'OpenAI API request failed');
      }
      rawJsonText = data.choices?.[0]?.message?.content || '';
    }

    if (!rawJsonText) throw new Error('Empty AI response');

    // Clean any accidental markdown fences
    const cleanedJson = rawJsonText.replace(/^```json\s*/i, '').replace(/```$/i, '').trim();
    const parsed = JSON.parse(cleanedJson);

    const score = typeof parsed.safetyScore === 'number' ? Math.max(0, Math.min(100, parsed.safetyScore)) : 50;
    const meta = getScoreMeta(score);

    return {
      ...parsed,
      productName: parsed.productName || productName || 'Analyzed Product',
      safetyScore: score,
      grade: parsed.grade || meta.grade,
      status: meta.status,
      flaggedChemicals: Array.isArray(parsed.flaggedChemicals) ? parsed.flaggedChemicals : [],
      safeIngredients: Array.isArray(parsed.safeIngredients) ? parsed.safeIngredients : [],
      hiddenRisks: Array.isArray(parsed.hiddenRisks) ? parsed.hiddenRisks : [],
      recommendations: Array.isArray(parsed.recommendations) ? parsed.recommendations : [],
      extractedIngredients: Array.isArray(parsed.extractedIngredients) ? parsed.extractedIngredients : [],
      isLocalFallback: false,
      aiProvider: provider,
    };
  } catch (err) {
    console.warn('AI Product Analysis failed, falling back to Local PDF Engine:', err);
    const fallback = analyzeProductLocally({
      productName,
      category,
      ingredientsText,
      hasImageWithoutKey: Boolean(imageBase64) && !ingredientsText,
    });
    fallback.apiError = err.message;
    return fallback;
  }
};

/**
 * Compare multiple products and determine which one is BEST & SAFEST
 */
export const compareProductsAndPickBest = async (products = []) => {
  const results = await Promise.all(
    products.map(async (p, idx) => {
      const analysis = await analyzeProductWithAI({
        productName: p.name || `Product ${idx + 1}`,
        category: p.category || 'serum',
        ingredientsText: p.ingredientsText || '',
        imageBase64: p.imageBase64 || null,
      });
      return {
        inputId: p.id,
        ...analysis,
      };
    })
  );

  // Rank from highest safetyScore to lowest (valid analyzed products first)
  const ranked = [...results].sort((a, b) => {
    if (a.status === 'needs_input' && b.status !== 'needs_input') return 1;
    if (b.status === 'needs_input' && a.status !== 'needs_input') return -1;
    return (b.safetyScore || 0) - (a.safetyScore || 0);
  });

  const winner = ranked[0];
  const runnerUp = ranked[1];

  let comparisonVerdict = '';
  if (!winner || winner.status === 'needs_input') {
    comparisonVerdict = 'Please provide ingredient lists or label photos for at least two products to compare.';
  } else if (runnerUp && runnerUp.status !== 'needs_input') {
    const scoreDiff = winner.safetyScore - runnerUp.safetyScore;
    if (scoreDiff === 0) {
      comparisonVerdict = `Tie! "${winner.productName}" and "${runnerUp.productName}" both scored ${winner.safetyScore}/100. Prefer whichever is fragrance-free and has fewer leave-on irritants.`;
    } else {
      const winnerTier1 = (winner.flaggedChemicals || []).filter((c) => c.tier === 1).length;
      const runnerTier1 = (runnerUp.flaggedChemicals || []).filter((c) => c.tier === 1).length;
      comparisonVerdict = `🏆 BEST CHOICE: "${winner.productName}" (Score: ${winner.safetyScore}/100, Grade ${winner.grade}) beats "${runnerUp.productName}" (${runnerUp.safetyScore}/100) by ${scoreDiff} points. ${
        winnerTier1 === 0 && runnerTier1 > 0
          ? `Crucially, it avoids ${runnerTier1} Tier 1 High-Concern chemical(s) found in "${runnerUp.productName}".`
          : `It carries fewer endocrine-disrupting or irritating ingredients under the reference PDFs.`
      }`;
    }
  } else {
    comparisonVerdict = `🏆 Best Evaluated: "${winner.productName}" scored ${winner.safetyScore}/100 (${winner.verdictLabel}).`;
  }

  return {
    ranked,
    winner,
    comparisonVerdict,
  };
};

/**
 * Interactive AI Assistant Chat grounded in the Reference PDFs + Current Analysis
 */
export const askProductAssistant = async ({ question, currentAnalysis = null, comparisonResult = null }) => {
  const { provider, key } = getActiveAiProvider();
  const qLower = (question || '').toLowerCase();

  // Build context from current analysis
  let productContext = '';
  if (comparisonResult?.ranked?.length) {
    productContext = `CURRENT PRODUCT COMPARISON:\n${comparisonResult.ranked
      .map(
        (r, i) =>
          `#${i + 1} ${r.productName} (Score ${r.safetyScore}/100, Grade ${r.grade}): Flagged: ${
            r.flaggedChemicals.map((c) => `${c.name} [Tier ${c.tier}]`).join(', ') || 'None'
          }`
      )
      .join('\n')}\nVerdict: ${comparisonResult.comparisonVerdict}`;
  } else if (currentAnalysis && currentAnalysis.status !== 'needs_input') {
    productContext = `CURRENT ANALYSED PRODUCT: ${currentAnalysis.productName} (${currentAnalysis.category}) - Score: ${currentAnalysis.safetyScore}/100 (${currentAnalysis.grade}).
Flagged Chemicals: ${currentAnalysis.flaggedChemicals.map((c) => `${c.name} [Tier ${c.tier}]: ${c.matchedIngredients.join(', ')}`).join(' | ') || 'None'}.
Hidden Risks: ${(currentAnalysis.hiddenRisks || []).join(' | ') || 'None'}.`;
  }

  if (!key) {
    // Smart Local PDF Search Fallback
    const matched = HARMFUL_CHEMICAL_DATABASE.filter(
      (chem) =>
        chem.name.toLowerCase().includes(qLower) ||
        chem.aliases.some((a) => qLower.includes(a.toLowerCase()))
    );

    if (matched.length > 0) {
      return matched
        .map(
          (m) =>
            `**${m.name}** (${RISK_TIERS[m.tier].label})\n• **Risks (from PDF):** ${m.healthRisks}\n• **Used for:** ${m.functionInCosmetics}\n• **Safer Alternative:** ${m.saferAlternative}`
        )
        .join('\n\n');
    }

    return `Based on your **Cosmetic Toxicology PDFs**:\n• **Highest Priority:** Avoid Tier 1 carcinogens/heavy metals (Formaldehyde releasers like DMDM Hydantoin, PFAS/PTFE, Hydroquinone, Coal Tar Dyes, Talc, Lead/Mercury) especially in **leave-on** serums, sunscreens, lipsticks, and eye products.\n• **Hidden Fragrance:** Always pick **"Fragrance-Free"** over "Fragrance/Parfum" to avoid undisclosed phthalates.\n\n*(Tip: Add a free Google Gemini API key or OpenAI key in the **AI Setup** bar above for full conversational AI answers!)*`;
  }

  const prompt = `You are a helpful Cosmetic Toxicology AI Assistant inside the LifeTracker app.
Answer the user's question clearly, concisely, and accurately using the Reference PDFs and their current product analysis.

${PDF_MASTER_PROMPT_CONTEXT}

${productContext}

USER QUESTION: ${question}`;

  try {
    if (provider === 'gemini') {
      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${encodeURIComponent(key)}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { temperature: 0.35 },
          }),
        }
      );
      const data = await resp.json();
      if (!resp.ok || data.error) throw new Error(data.error?.message || 'Gemini error');
      return data.candidates?.[0]?.content?.parts?.[0]?.text || 'No response received.';
    }

    if (provider === 'openai') {
      const resp = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${key}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [{ role: 'user', content: prompt }],
          temperature: 0.35,
        }),
      });
      const data = await resp.json();
      if (!resp.ok || data.error) throw new Error(data.error?.message || 'OpenAI error');
      return data.choices?.[0]?.message?.content || 'No response received.';
    }
  } catch (err) {
    return `AI Assistant error: ${err.message}. Falling back to PDF guidance: prioritize fragrance-free, paraben-free, sulfate-free, and PFAS-free formulas.`;
  }
};
