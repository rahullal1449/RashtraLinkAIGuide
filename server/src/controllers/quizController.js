import mongoose from 'mongoose';
import { Quiz } from '../models/Quiz.js';
import { QuizQuestion } from '../models/QuizQuestion.js';
import { QuizAttempt } from '../models/QuizAttempt.js';
import { FlashcardDeck, Flashcard } from '../models/Flashcard.js';
import { sendSuccess, sendError } from '../utils/response.js';
import { quizzesData } from '../data/quizzesData.js';
import { flashcardsData } from '../data/flashcardsData.js';

export const getQuizzes = async (req, res, next) => {
  try {
    const { category, difficulty, stateSlug } = req.query;

    if (mongoose.connection.readyState !== 1) {
      let list = quizzesData.map((item, idx) => ({
        ...item.quiz,
        _id: item.quiz.slug || `quiz-${idx}`,
        id: item.quiz.slug || `quiz-${idx}`,
        questionCount: item.questions.length,
        isPublished: true,
      }));
      if (category) list = list.filter((q) => q.category === category);
      if (difficulty) list = list.filter((q) => q.difficulty === difficulty);
      return sendSuccess(res, list, 'Quizzes retrieved successfully (in-memory)');
    }

    const query = { isPublished: true };
    if (category) query.category = category;
    if (difficulty) query.difficulty = difficulty;
    if (stateSlug) query.stateSlug = stateSlug.toLowerCase();

    const quizzes = await Quiz.find(query).sort({ createdAt: -1 });

    // Attach question count to each quiz
    const quizzesWithCounts = await Promise.all(
      quizzes.map(async (q) => {
        const questionCount = await QuizQuestion.countDocuments({ quizId: q._id });
        return {
          ...q.toObject(),
          questionCount,
        };
      })
    );

    return sendSuccess(res, quizzesWithCounts, 'Quizzes retrieved successfully');
  } catch (err) {
    next(err);
  }
};

export const getQuizById = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState !== 1) {
      const found =
        quizzesData.find(
          (item) => item.quiz.slug === id || item.quiz.slug === id.toLowerCase() || id.includes(item.quiz.slug)
        ) || quizzesData[0];

      const quizObj = { ...found.quiz, _id: found.quiz.slug, id: found.quiz.slug };
      const questionsWithoutAnswers = found.questions.map((q, idx) => ({
        _id: `q-${idx}`,
        question: q.question,
        options: q.options,
        category: q.category,
      }));

      return sendSuccess(res, {
        quiz: quizObj,
        questions: questionsWithoutAnswers,
      });
    }

    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return sendError(res, 'Quiz not found', 404);
    }

    // STRICT SECURITY: Never expose correctOptionIndex or explanation before submission
    const questions = await QuizQuestion.find({ quizId: quiz._id })
      .select('-correctOptionIndex -explanation')
      .lean();

    return sendSuccess(res, {
      quiz,
      questions,
    });
  } catch (err) {
    next(err);
  }
};

export const submitQuiz = async (req, res, next) => {
  try {
    const { id } = req.params;
    const { answers = [], timeSpentSeconds = 0 } = req.body;

    if (mongoose.connection.readyState !== 1) {
      const found =
        quizzesData.find(
          (item) => item.quiz.slug === id || item.quiz.slug === id.toLowerCase() || id.includes(item.quiz.slug)
        ) || quizzesData[0];

      const actualQuestions = found.questions.map((q, idx) => ({ ...q, _id: `q-${idx}` }));
      let score = 0;
      const review = [];

      for (const actualQ of actualQuestions) {
        const qIdStr = actualQ._id.toString();
        const submitted = answers.find((a) => a.questionId === qIdStr);
        const selectedIndex = submitted?.selectedOptionIndex ?? null;

        const isCorrect = selectedIndex !== null && selectedIndex === actualQ.correctOptionIndex;
        if (isCorrect) {
          score += 1;
        }

        review.push({
          questionId: actualQ._id,
          question: actualQ.question,
          options: actualQ.options,
          selectedOptionIndex: selectedIndex,
          correctOptionIndex: actualQ.correctOptionIndex,
          isCorrect,
          explanation: actualQ.explanation,
          source: actualQ.source,
        });
      }

      const totalQuestions = actualQuestions.length;
      const percentage = Math.round((score / totalQuestions) * 100);

      return sendSuccess(
        res,
        {
          attemptId: 'local-attempt-' + Date.now(),
          score,
          totalQuestions,
          percentage,
          review,
        },
        'Quiz evaluated successfully (in-memory)'
      );
    }

    const quiz = await Quiz.findById(id);
    if (!quiz) {
      return sendError(res, 'Quiz not found', 404);
    }

    const actualQuestions = await QuizQuestion.find({ quizId: quiz._id });
    if (!actualQuestions.length) {
      return sendError(res, 'Quiz has no questions configured', 400);
    }

    const questionMap = new Map();
    actualQuestions.forEach((q) => questionMap.set(q._id.toString(), q));

    let score = 0;
    const review = [];
    const attemptAnswers = [];

    for (const actualQ of actualQuestions) {
      const qIdStr = actualQ._id.toString();
      const submitted = answers.find((a) => a.questionId === qIdStr);
      const selectedIndex = submitted?.selectedOptionIndex ?? null;

      const isCorrect = selectedIndex !== null && selectedIndex === actualQ.correctOptionIndex;
      if (isCorrect) {
        score += 1;
      }

      attemptAnswers.push({
        questionId: actualQ._id,
        selectedOptionIndex: selectedIndex,
        isCorrect,
      });

      review.push({
        questionId: actualQ._id,
        question: actualQ.question,
        options: actualQ.options,
        selectedOptionIndex: selectedIndex,
        correctOptionIndex: actualQ.correctOptionIndex,
        isCorrect,
        explanation: actualQ.explanation,
        source: actualQ.source,
      });
    }

    const totalQuestions = actualQuestions.length;
    const percentage = Math.round((score / totalQuestions) * 100);

    let savedAttemptId = null;
    if (req.user) {
      const attempt = await QuizAttempt.create({
        userId: req.user.id,
        quizId: quiz._id,
        score,
        totalQuestions,
        percentage,
        userAnswers: attemptAnswers,
        timeSpentSeconds,
      });
      savedAttemptId = attempt._id;
    }

    return sendSuccess(res, {
      attemptId: savedAttemptId,
      score,
      totalQuestions,
      percentage,
      passed: percentage >= 60,
      review,
    }, 'Quiz evaluated successfully');
  } catch (err) {
    next(err);
  }
};

export const getFlashcardDecks = async (req, res, next) => {
  try {
    let decks = [];
    if (mongoose.connection.readyState === 1) {
      decks = await FlashcardDeck.find().sort({ title: 1 });
    }

    if (!decks || decks.length === 0) {
      decks = flashcardsData.map((d, index) => ({
        _id: d.deck.slug || `deck-${index}`,
        slug: d.deck.slug,
        title: d.deck.title,
        category: d.deck.category,
        description: d.deck.description,
        cardCount: (d.cards || []).length,
        imageUrl: d.deck.imageUrl,
      }));
    }

    return sendSuccess(res, decks, 'Flashcard decks fetched');
  } catch (err) {
    next(err);
  }
};

export const getFlashcardsByDeck = async (req, res, next) => {
  try {
    const { id } = req.params;

    if (mongoose.connection.readyState === 1) {
      const isObjectId = mongoose.Types.ObjectId.isValid(id);
      const query = isObjectId ? { _id: id } : { slug: id };
      const deck = await FlashcardDeck.findOne(query);

      if (deck) {
        const cards = await Flashcard.find({ deckId: deck._id });
        return sendSuccess(res, { deck, cards });
      }
    }

    // In-memory fallback
    const foundEntry = flashcardsData.find(
      (d) =>
        d.deck.slug === id ||
        d.deck._id === id ||
        `deck-${flashcardsData.indexOf(d)}` === id
    ) || flashcardsData[0];

    if (!foundEntry) {
      return sendError(res, 'Flashcard deck not found', 404);
    }

    const cards = (foundEntry.cards || []).map((c, idx) => ({
      _id: c._id || `card-${foundEntry.deck.slug}-${idx}`,
      front: c.front,
      back: c.back,
      hint: c.hint,
      category: foundEntry.deck.category,
    }));

    return sendSuccess(res, {
      deck: {
        _id: foundEntry.deck.slug,
        ...foundEntry.deck,
        cardCount: cards.length,
      },
      cards,
    });
  } catch (err) {
    next(err);
  }
};

export const getUserQuizHistory = async (req, res, next) => {
  try {
    const attempts = await QuizAttempt.find({ userId: req.user.id })
      .populate('quizId', 'title category difficulty')
      .sort({ createdAt: -1 })
      .limit(30);

    return sendSuccess(res, attempts, 'Quiz history fetched');
  } catch (err) {
    next(err);
  }
};
