import { config } from 'dotenv';
config();

// The generate-quiz.ts flow is no longer used at runtime by the user
// but its type definitions (GenerateQuizInput/Output) might still be
// referenced or useful for understanding the quiz structure.
// If it's completely unused, this import can be removed.
// For now, keeping it commented out or removing if not needed.
// import '@/ai/flows/generate-quiz.ts';
