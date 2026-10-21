import mongoose from 'mongoose';
import { ENV } from '../config/env.js';
import { State } from '../models/State.js';
import { Destination } from '../models/Destination.js';
import { Festival } from '../models/Festival.js';
import { Personality } from '../models/Personality.js';
import { statesData } from '../data/statesData.js';
import { destinationsData } from '../data/destinationsData.js';
import { festivalsData } from '../data/festivalsData.js';
import { personalitiesData } from '../data/personalitiesData.js';
import { citiesData, findCityOrDistrict } from '../data/citiesData.js';
import { processAIQuery } from './aiKnowledgeEngine.js';

/**
 * Retrieve verified context from RashtraLink database for grounding the LLM
 */
export const retrieveGroundedContext = async (queryText, targetStateSlug = null) => {
  const terms = queryText.toLowerCase().split(/\s+/).filter((w) => w.length > 2);
  const regexPattern = terms.join('|') || queryText;
  const searchRegex = new RegExp(regexPattern, 'i');

  const contextPieces = [];
  const sources = [];

  // Check for specific city / district inquiry first
  const matchedCity = findCityOrDistrict(queryText);
  if (matchedCity) {
    contextPieces.push(
      `CITY/DISTRICT: ${matchedCity.name} in ${matchedCity.stateName} (${matchedCity.type})
District: ${matchedCity.district} | Region: ${matchedCity.region}
Overview: ${matchedCity.overview}
Famous For: ${matchedCity.famousFor}
Key Attractions: ${(matchedCity.attractions || []).map((a) => `${a.name} (${a.type}): ${a.description}`).join('; ')}
Connectivity: ${matchedCity.connectivity || 'N/A'}`
    );
    sources.push({
      title: `${matchedCity.name} District Highlights`,
      url: `/states/${matchedCity.stateSlug}`,
    });
  }

  // In-memory fallback if MongoDB is not connected
  if (mongoose.connection.readyState !== 1) {
    const matchedStates = targetStateSlug
      ? statesData.filter((s) => s.slug === targetStateSlug.toLowerCase())
      : statesData.filter((s) => searchRegex.test(s.name) || searchRegex.test(s.capital) || searchRegex.test(s.overview)).slice(0, 3);

    for (const st of matchedStates) {
      contextPieces.push(
        `STATE: ${st.name} (${st.type === 'union_territory' ? 'Union Territory' : 'State'})
Capital: ${st.capital} | Region: ${st.region} | Area: ${(st.areaKm2 || 0).toLocaleString('en-IN')} km² | Literacy: ${st.literacyRate}%
Official Languages: ${(st.officialLanguages || []).join(', ')}
Overview: ${st.overview}
History: ${st.history?.summary || 'N/A'}
Signature Food: ${(st.foodSummary?.signatureDishes || []).join(', ') || 'N/A'}`
      );
      sources.push({
        title: `${st.name} Verified Profile`,
        url: `/states/${st.slug}`,
        stateSlug: st.slug,
      });
    }

    const matchedDests = destinationsData.filter((d) => searchRegex.test(d.name) || searchRegex.test(d.description || '')).slice(0, 3);
    for (const d of matchedDests) {
      contextPieces.push(`DESTINATION: ${d.name} in ${d.stateName}\nCategory: ${d.category}\nDescription: ${d.description}`);
      sources.push({ title: `${d.name} Landmark Guide`, url: `/destinations/${d.slug}` });
    }

    const uniqueSources = [];
    const seen = new Set();
    for (const s of sources) {
      if (!seen.has(s.url)) {
        seen.add(s.url);
        uniqueSources.push(s);
      }
    }

    if (uniqueSources.length === 0) {
      const semanticFallback = processAIQuery(queryText);
      if (semanticFallback.sources && semanticFallback.sources.length) {
        semanticFallback.sources.forEach((s) => uniqueSources.push(s));
      }
    }

    return {
      contextText: contextPieces.join('\n\n---\n\n'),
      sources: uniqueSources.slice(0, 5),
      hasRetrievedContext: contextPieces.length > 0,
    };
  }

  // Query state records
  const stateQuery = targetStateSlug
    ? { slug: targetStateSlug.toLowerCase(), isPublished: true }
    : {
        isPublished: true,
        $or: [{ name: searchRegex }, { capital: searchRegex }, { overview: searchRegex }, { 'culture.danceForms': searchRegex }],
      };

  const states = await State.find(stateQuery).limit(3);

  for (const st of states) {
    contextPieces.push(
      `STATE: ${st.name} (${st.type === 'union_territory' ? 'Union Territory' : 'State'})
Capital: ${st.capital} | Region: ${st.region} | Area: ${st.areaKm2.toLocaleString('en-IN')} km² | Literacy: ${st.literacyRate}%
Official Languages: ${st.officialLanguages.join(', ')}
Overview: ${st.overview}
Geography: Terrain: ${st.geography?.terrain || 'Varied'}; Major Rivers: ${st.geography?.majorRivers?.join(', ') || 'N/A'}; Climate: ${st.geography?.climate || 'Varied'}
History: ${st.history?.summary || 'N/A'}
Culture: Dances: ${st.culture?.danceForms?.join(', ') || 'N/A'}; Traditional Clothing: ${st.culture?.traditionalClothing || 'N/A'}
Economy: ${st.economy?.summary || 'N/A'}; Major Industries: ${st.economy?.majorIndustries?.join(', ') || 'N/A'}
Signature Food: ${st.foodSummary?.signatureDishes?.join(', ') || 'N/A'}`
    );

    if (st.sources && st.sources.length) {
      st.sources.forEach((s) => {
        sources.push({
          title: `${st.name} Official Portal / ${s.title}`,
          url: s.url || st.officialWebsite,
          stateSlug: st.slug,
        });
      });
    } else {
      sources.push({
        title: `${st.name} Portal`,
        url: st.officialWebsite || `/states/${st.slug}`,
        stateSlug: st.slug,
      });
    }
  }

  // Query destinations
  const destinations = await Destination.find({
    $or: [{ name: searchRegex }, { city: searchRegex }, { description: searchRegex }],
  }).limit(4);

  for (const dest of destinations) {
    contextPieces.push(
      `DESTINATION: ${dest.name} in ${dest.stateName} (${dest.city || 'Region'})
Category: ${dest.category}
Highlights: ${dest.highlights?.join(', ') || 'Scenic & Cultural'}
Description: ${dest.description}`
    );
    sources.push({
      title: `${dest.name} (${dest.stateName})`,
      url: `/destinations/${dest.slug}`,
      stateSlug: dest.stateSlug,
    });
  }

  // Query festivals
  const festivals = await Festival.find({
    $or: [{ name: searchRegex }, { description: searchRegex }],
  }).limit(3);

  for (const fest of festivals) {
    contextPieces.push(
      `FESTIVAL: ${fest.name} (Region: ${fest.region})
Typical Period: ${fest.typicalMonthOrSeason}
Significance: ${fest.culturalSignificance || fest.description}`
    );
    sources.push({
      title: `${fest.name} Celebration Guide`,
      url: `/festivals/${fest.slug}`,
    });
  }

  // Query personalities
  const personalities = await Personality.find({
    $or: [{ name: searchRegex }, { shortBio: searchRegex }],
  }).limit(3);

  for (const p of personalities) {
    contextPieces.push(
      `NOTABLE PERSONALITY: ${p.name} from ${p.stateName} (${p.field})
Biography: ${p.shortBio}
Achievements: ${p.achievements?.join('; ') || 'Distinguished Contributions'}`
    );
    sources.push({
      title: `${p.name} Biography`,
      url: `/personalities/${p.slug}`,
      stateSlug: p.stateSlug,
    });
  }

  // Deduplicate sources by url/title
  const uniqueSources = [];
  const seenUrls = new Set();
  for (const s of sources) {
    const key = s.url || s.title;
    if (!seenUrls.has(key)) {
      seenUrls.add(key);
      uniqueSources.push(s);
    }
  }

  if (uniqueSources.length === 0) {
    const semanticFallback = processAIQuery(queryText);
    if (semanticFallback.sources && semanticFallback.sources.length) {
      semanticFallback.sources.forEach((s) => uniqueSources.push(s));
    }
  }

  return {
    contextText: contextPieces.join('\n\n---\n\n'),
    sources: uniqueSources.slice(0, 5),
    hasRetrievedContext: contextPieces.length > 0,
  };
};

/**
 * Generate intelligent responses grounded in database context
 */
export const generateAIResponse = async (userPrompt, retrievedContext, chatHistory = [], customGeminiApiKey = null) => {
  const provider = ENV.AI_PROVIDER.toLowerCase();
  const effectiveGeminiKey = customGeminiApiKey || ENV.GEMINI_API_KEY;

  const systemInstruction = `You are RashtraLink AI Guide, an intelligent, respectful, and authoritative cultural, geographical, and educational guide to India.
Your mission is to share accurate knowledge about India's 28 states, 8 Union Territories, historical landmarks, festivals, traditions, cuisines, and personalities.

CORE RULES:
1. Always base factual claims on the PROVIDED VERIFIED KNOWLEDGE BASE whenever relevant.
2. If the user asks about an Indian state, history, festival, city, or place not covered in the provided context, answer politely based on well-established, verified Indian facts and explicitly state that it is based on general knowledge.
3. Be structured and engaging. Use bullet points or short paragraphs where helpful.
4. Refuse inappropriate, harmful, or divisive queries with courtesy.
5. Provide actionable educational insights for students and travelers.

PROVIDED VERIFIED KNOWLEDGE BASE:
${retrievedContext || 'No specific database records matched the query. Rely on verified general Indian historical and geographical facts.'}`;

  // If Gemini provider is configured with an API key (or user provided one)
  if (effectiveGeminiKey) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${ENV.AI_MODEL}:generateContent?key=${effectiveGeminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [{ text: `${systemInstruction}\n\nUser Question: ${userPrompt}` }],
              },
            ],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 1024,
            },
          }),
        }
      );

      if (response.ok) {
        const data = await response.json();
        const generatedText = data.candidates?.[0]?.content?.parts?.[0]?.text;
        if (generatedText) {
          return {
            content: generatedText,
            isMock: false,
            provider: 'Google Gemini 1.5 Flash (Grounded)',
          };
        }
      } else {
        console.warn(`[AI Service] Gemini API returned status ${response.status}`);
      }
    } catch (err) {
      console.warn(`[AI Service] Gemini error, falling back to resilient knowledge synthesizer: ${err.message}`);
    }
  }

  // If OpenAI provider is configured with an API key
  if (provider === 'openai' && ENV.OPENAI_API_KEY) {
    try {
      const response = await fetch('https://api.openai.com/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${ENV.OPENAI_API_KEY}`,
        },
        body: JSON.stringify({
          model: 'gpt-4o-mini',
          messages: [
            { role: 'system', content: systemInstruction },
            ...chatHistory.slice(-4),
            { role: 'user', content: userPrompt },
          ],
          temperature: 0.3,
        }),
      });

      if (response.ok) {
        const data = await response.json();
        const generatedText = data.choices?.[0]?.message?.content;
        if (generatedText) {
          return {
            content: generatedText,
            isMock: false,
            provider: 'OpenAI',
          };
        }
      }
    } catch (err) {
      console.warn(`[AI Service] OpenAI error, falling back to resilient knowledge synthesizer: ${err.message}`);
    }
  }

  // Fallback: Resilient Intelligent Knowledge Synthesizer (Mock/Offline Provider)
  // Synthesizes grounded facts from retrieved database context
  return synthesizeIntelligentMockResponse(userPrompt, retrievedContext);
};

/**
 * Knowledge synthesizer that formats verified DB content for offline/dev environments
 */
function synthesizeIntelligentMockResponse(query, context) {
  // 1. Run semantic knowledge engine
  const semanticResult = processAIQuery(query);
  const isGenericSynthesis = semanticResult.message && semanticResult.message.includes('RashtraLink Guide Knowledge Synthesis');

  if (semanticResult && semanticResult.message && !isGenericSynthesis) {
    return {
      content: semanticResult.message,
      isMock: true,
      provider: 'RashtraLink Grounded Knowledge Engine',
      sources: semanticResult.sources || [],
    };
  }

  // 2. If DB context was retrieved and query wasn't a specific symbol/superlative/monument/festival
  if (context && context.trim().length > 0) {
    return {
      content: `Here is verified information retrieved directly from the **RashtraLink Knowledge Database** regarding your inquiry:\n\n${context}\n\n💡 **Study Note**: India's states and territories display immense linguistic, architectural, and cultural diversity. Check the linked source references below for official portals and detailed documentation.`,
      isMock: true,
      provider: 'RashtraLink Knowledge Synthesizer (Offline/Mock Mode)',
    };
  }

  // 3. Fallback to comprehensive semantic synthesis
  return {
    content: semanticResult.message,
    isMock: true,
    provider: 'RashtraLink Knowledge Synthesizer (Offline/Mock Mode)',
    sources: semanticResult.sources || [],
  };
}
