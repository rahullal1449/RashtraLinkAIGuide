import mongoose from 'mongoose';
import { connectDB, disconnectDB } from '../config/db.js';
import { ENV } from '../config/env.js';
import { User } from '../models/User.js';
import { State } from '../models/State.js';
import { Destination } from '../models/Destination.js';
import { Festival } from '../models/Festival.js';
import { Personality } from '../models/Personality.js';
import { Quiz } from '../models/Quiz.js';
import { QuizQuestion } from '../models/QuizQuestion.js';
import { FlashcardDeck, Flashcard } from '../models/Flashcard.js';

import { statesData } from '../data/statesData.js';
import { destinationsData } from '../data/destinationsData.js';
import { festivalsData } from '../data/festivalsData.js';
import { personalitiesData } from '../data/personalitiesData.js';
import { quizzesData } from '../data/quizzesData.js';
import { flashcardsData } from '../data/flashcardsData.js';

export const seedDatabase = async () => {
  console.log('--- Starting RashtraLink Database Seed ---');
  await connectDB();

  // 1. Seed or verify Admin User
  let admin = await User.findOne({ email: ENV.ADMIN_EMAIL });
  if (!admin) {
    admin = await User.create({
      name: ENV.ADMIN_NAME,
      email: ENV.ADMIN_EMAIL,
      password: ENV.ADMIN_PASSWORD,
      role: 'admin',
    });
    console.log(`[Seed] Initial Admin account created: ${admin.email}`);
  } else {
    console.log(`[Seed] Admin account verified: ${admin.email}`);
  }

  // 2. Seed States & Union Territories (All 36)
  console.log(`[Seed] Seeding ${statesData.length} States and Union Territories...`);
  for (const item of statesData) {
    await State.findOneAndUpdate({ slug: item.slug }, item, { upsert: true, new: true, setDefaultsOnInsert: true });
  }
  const stateCount = await State.countDocuments();
  console.log(`[Seed] Verified State & UT coverage in DB: ${stateCount} total.`);

  // 3. Seed Destinations
  console.log(`[Seed] Seeding ${destinationsData.length} Destinations...`);
  for (const item of destinationsData) {
    await Destination.findOneAndUpdate({ slug: item.slug }, item, { upsert: true, new: true, setDefaultsOnInsert: true });
  }

  // 4. Seed Festivals
  console.log(`[Seed] Seeding ${festivalsData.length} Festivals...`);
  for (const item of festivalsData) {
    await Festival.findOneAndUpdate({ slug: item.slug }, item, { upsert: true, new: true, setDefaultsOnInsert: true });
  }

  // 5. Seed Personalities
  console.log(`[Seed] Seeding ${personalitiesData.length} Personalities...`);
  for (const item of personalitiesData) {
    await Personality.findOneAndUpdate({ slug: item.slug }, item, { upsert: true, new: true, setDefaultsOnInsert: true });
  }

  // 6. Seed Quizzes & Questions
  console.log(`[Seed] Seeding ${quizzesData.length} Quizzes and questions...`);
  for (const qEntry of quizzesData) {
    const quizDoc = await Quiz.findOneAndUpdate(
      { slug: qEntry.quiz.slug },
      qEntry.quiz,
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    // Seed questions for this quiz
    for (const q of qEntry.questions) {
      await QuizQuestion.findOneAndUpdate(
        { quizId: quizDoc._id, question: q.question },
        { ...q, quizId: quizDoc._id },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
  }

  // 7. Seed Flashcard Decks & Cards
  console.log(`[Seed] Seeding ${flashcardsData.length} Flashcard Decks...`);
  for (const deckEntry of flashcardsData) {
    const deckDoc = await FlashcardDeck.findOneAndUpdate(
      { slug: deckEntry.deck.slug },
      { ...deckEntry.deck, cardCount: deckEntry.cards.length },
      { upsert: true, new: true, setDefaultsOnInsert: true }
    );

    for (const card of deckEntry.cards) {
      await Flashcard.findOneAndUpdate(
        { deckId: deckDoc._id, front: card.front },
        { ...card, deckId: deckDoc._id },
        { upsert: true, new: true, setDefaultsOnInsert: true }
      );
    }
  }

  console.log('✅ RashtraLink Database Seed Completed Successfully!');
};

// If run directly via node src/scripts/seed.js
if (process.argv[1]?.endsWith('seed.js')) {
  seedDatabase()
    .then(async () => {
      await disconnectDB();
      process.exit(0);
    })
    .catch(async (err) => {
      console.error('❌ Seed error:', err);
      await disconnectDB();
      process.exit(1);
    });
}
