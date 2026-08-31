const { GoogleGenerativeAI, SchemaType } = require('@google/generative-ai');
const env = require('../config/env');
const logger = require('../utils/logger');
const {
  generateRouteOptimizationFallback,
  predictDisruptionRiskFallback,
  generatePersonalizedRecommendationFallback,
  generateFleetSummaryFallback,
  chatWithAssistantFallback,
} = require('./aiFallbacks');

// gemini-1.5-flash is retired; flash-lite matches the original speed/cost intent.
const MODEL_ID = env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

function getModel(schema) {
  if (!env.GEMINI_API_KEY) {
    return null;
  }

  const client = new GoogleGenerativeAI(env.GEMINI_API_KEY);
  return client.getGenerativeModel({
    model: MODEL_ID,
    generationConfig: {
      temperature: 0.3,
      responseMimeType: 'application/json',
      ...(schema ? { responseSchema: schema } : {}),
    },
  });
}

function parseJson(text) {
  if (!text) throw new Error('Empty AI response');
  const trimmed = text.trim().replace(/^```json\s*/i, '').replace(/```$/i, '');
  return JSON.parse(trimmed);
}

async function generateJson({ schema, system, user, fallback }) {
  const model = getModel(schema);
  if (!model) {
    return fallback();
  }

  try {
    const result = await model.generateContent({
      systemInstruction: system,
      contents: [{ role: 'user', parts: [{ text: user }] }],
    });
    const text = result.response.text();
    const parsed = parseJson(text);
    return { ...parsed, source: 'gemini' };
  } catch (error) {
    logger.error('Gemini request failed', error.message);
    return fallback();
  }
}

const routeSchema = {
  type: SchemaType.OBJECT,
  properties: {
    optimizedStops: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          label: { type: SchemaType.STRING },
          lat: { type: SchemaType.NUMBER },
          lng: { type: SchemaType.NUMBER },
          order: { type: SchemaType.NUMBER },
        },
        required: ['label', 'lat', 'lng', 'order'],
      },
    },
    estimatedDurationMin: { type: SchemaType.NUMBER },
    timeSavedMin: { type: SchemaType.NUMBER },
    distanceKm: { type: SchemaType.NUMBER },
    reasoning: { type: SchemaType.STRING },
  },
  required: ['optimizedStops', 'estimatedDurationMin', 'timeSavedMin', 'distanceKm', 'reasoning'],
};

const riskSchema = {
  type: SchemaType.OBJECT,
  properties: {
    level: { type: SchemaType.STRING, format: 'enum', enum: ['low', 'medium', 'high'] },
    reason: { type: SchemaType.STRING },
    confidence: { type: SchemaType.NUMBER },
  },
  required: ['level', 'reason', 'confidence'],
};

const recsSchema = {
  type: SchemaType.OBJECT,
  properties: {
    suggestions: {
      type: SchemaType.ARRAY,
      items: {
        type: SchemaType.OBJECT,
        properties: {
          title: { type: SchemaType.STRING },
          detail: { type: SchemaType.STRING },
        },
        required: ['title', 'detail'],
      },
    },
  },
  required: ['suggestions'],
};

const fleetSchema = {
  type: SchemaType.OBJECT,
  properties: {
    briefing: { type: SchemaType.STRING },
    utilizationPct: { type: SchemaType.NUMBER },
    riskTripCount: { type: SchemaType.NUMBER },
    suggestions: { type: SchemaType.ARRAY, items: { type: SchemaType.STRING } },
  },
  required: ['briefing', 'utilizationPct', 'riskTripCount', 'suggestions'],
};

const chatSchema = {
  type: SchemaType.OBJECT,
  properties: {
    reply: { type: SchemaType.STRING },
  },
  required: ['reply'],
};

async function generateRouteOptimization(tripData, historicalContext) {
  return generateJson({
    schema: routeSchema,
    system:
      'You are RouteWise AI, a mobility optimizer for Hyderabad. Respond ONLY with valid JSON matching the schema. No markdown.',
    user: JSON.stringify({
      instruction:
        'Reorder stops to minimize travel time. Use historical delay/congestion as a buffer. Keep origin and destination fixed.',
      tripData,
      historicalContext,
    }),
    fallback: () => generateRouteOptimizationFallback(tripData, historicalContext),
  });
}

async function predictDisruptionRisk(tripData, historicalContext) {
  return generateJson({
    schema: riskSchema,
    system:
      'You assess disruption risk for urban trips. Respond ONLY with JSON. level must be low, medium, or high. confidence is 0 to 1.',
    user: JSON.stringify({ tripData, historicalContext }),
    fallback: () => predictDisruptionRiskFallback(tripData, historicalContext),
  });
}

async function generatePersonalizedRecommendation(userTripHistory) {
  return generateJson({
    schema: recsSchema,
    system:
      'You write 2-3 short, actionable commuting recommendations. Respond ONLY with JSON. Be specific and practical.',
    user: JSON.stringify({ userTripHistory }),
    fallback: () => generatePersonalizedRecommendationFallback(userTripHistory),
  });
}

async function generateFleetSummary(fleetData, tripsToday) {
  return generateJson({
    schema: fleetSchema,
    system:
      'You write a concise fleet operations briefing for a dispatcher. Respond ONLY with JSON.',
    user: JSON.stringify({ fleetData, tripsToday }),
    fallback: () => generateFleetSummaryFallback(fleetData, tripsToday),
  });
}

async function chatWithAssistant(userMessage, conversationHistory, userTripContext) {
  return generateJson({
    schema: chatSchema,
    system:
      'You are the RouteWise AI assistant for commuters, drivers, and admins. Be concise, practical, and never invent credentials or API keys. Respond ONLY with JSON { "reply": string }.',
    user: JSON.stringify({ userMessage, conversationHistory, userTripContext }),
    fallback: () => chatWithAssistantFallback(userMessage),
  });
}

module.exports = {
  generateRouteOptimization,
  predictDisruptionRisk,
  generatePersonalizedRecommendation,
  generateFleetSummary,
  chatWithAssistant,
};
