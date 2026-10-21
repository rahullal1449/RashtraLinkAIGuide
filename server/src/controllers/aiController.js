import { retrieveGroundedContext, generateAIResponse } from '../services/aiService.js';
import { ChatConversation } from '../models/ChatConversation.js';
import { State } from '../models/State.js';
import { statesData } from '../data/statesData.js';
import { sendSuccess, sendError } from '../utils/response.js';

export const chat = async (req, res, next) => {
  try {
    const { message, conversationId, stateSlug, geminiApiKey } = req.body;
    if (!message || message.trim().length === 0) {
      return sendError(res, 'Please provide a message or question', 400);
    }

    if (message.length > 1000) {
      return sendError(res, 'Message exceeds 1000 character limit', 400);
    }

    // Retrieve database-grounded context
    const { contextText, sources } = await retrieveGroundedContext(message, stateSlug);

    let conversation = null;
    let history = [];

    if (conversationId) {
      conversation = await ChatConversation.findById(conversationId);
      if (conversation) {
        history = conversation.messages.map((m) => ({ role: m.role, content: m.content }));
      }
    }

    // Call AI provider with grounded context
    const aiResult = await generateAIResponse(message, contextText, history, geminiApiKey);

    // Save conversation if user is logged in or if ongoing
    if (req.user) {
      if (!conversation) {
        conversation = await ChatConversation.create({
          userId: req.user.id,
          title: message.slice(0, 40) + '...',
          messages: [],
        });
      }

      conversation.messages.push({
        role: 'user',
        content: message,
      });

      conversation.messages.push({
        role: 'assistant',
        content: aiResult.content,
        sources,
      });

      await conversation.save();
    }

    return sendSuccess(res, {
      conversationId: conversation?._id || null,
      message: aiResult.content,
      sources,
      provider: aiResult.provider,
      isMock: aiResult.isMock,
      timestamp: new Date().toISOString(),
    }, 'Response generated successfully');
  } catch (err) {
    next(err);
  }
};

export const getConversations = async (req, res, next) => {
  try {
    const conversations = await ChatConversation.find({ userId: req.user.id })
      .select('title createdAt updatedAt')
      .sort({ updatedAt: -1 });

    return sendSuccess(res, conversations, 'Conversations retrieved');
  } catch (err) {
    next(err);
  }
};

export const getConversationById = async (req, res, next) => {
  try {
    const { id } = req.params;
    const conversation = await ChatConversation.findOne({ _id: id, userId: req.user.id });
    if (!conversation) {
      return sendError(res, 'Conversation not found', 404);
    }
    return sendSuccess(res, conversation);
  } catch (err) {
    next(err);
  }
};

export const deleteConversation = async (req, res, next) => {
  try {
    const { id } = req.params;
    const deleted = await ChatConversation.findOneAndDelete({ _id: id, userId: req.user.id });
    if (!deleted) {
      return sendError(res, 'Conversation not found or unauthorized', 404);
    }
    return sendSuccess(res, null, 'Conversation deleted');
  } catch (err) {
    next(err);
  }
};

export const generateRevisionSummary = async (req, res, next) => {
  try {
    const { stateSlug } = req.body;
    if (!stateSlug) {
      return sendError(res, 'stateSlug is required', 400);
    }

    let state = null;
    if (mongoose.connection.readyState === 1) {
      state = await State.findOne({ slug: stateSlug.toLowerCase() });
    }

    if (!state) {
      state = statesData.find((s) => s.slug === stateSlug.toLowerCase()) || statesData[0];
    }

    const summaryContent = {
      title: `Revision Study Notes: ${state.name}`,
      stateName: state.name,
      capital: state.capital,
      keyFacts: [
        `Region: ${state.region} India`,
        `Official Language(s): ${state.officialLanguages.join(', ')}`,
        `Literacy Rate: ${state.literacyRate}%`,
        `Total Geographic Area: ${state.areaKm2.toLocaleString('en-IN')} km²`,
        `Population: ${state.population.toLocaleString('en-IN')}`,
      ],
      geographySummary: `Terrain: ${state.geography?.terrain || 'Diverse'}. Key Rivers: ${state.geography?.majorRivers?.join(', ') || 'N/A'}. Climate: ${state.geography?.climate || 'Varied'}.`,
      culturalSummary: `Famous Dance Forms: ${state.culture?.danceForms?.join(', ') || 'N/A'}. Traditional Clothing: ${state.culture?.traditionalClothing || 'N/A'}.`,
      foodAndFestivals: `Major Celebrations: ${state.festivalsSummary?.majorFestivals?.join(', ') || 'N/A'}. Signature Dishes: ${state.foodSummary?.signatureDishes?.join(', ') || 'N/A'}.`,
      economicHighlights: `Major Industries: ${state.economy?.majorIndustries?.join(', ') || 'N/A'}. Key Crops: ${state.economy?.agriculturalProducts?.join(', ') || 'N/A'}.`,
      sources: state.sources,
    };

    return sendSuccess(res, summaryContent, 'Study revision notes generated from database');
  } catch (err) {
    next(err);
  }
};
