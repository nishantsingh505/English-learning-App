const { Client } = require('pg');
const fs = require('fs');
const path = require('path');
require('dotenv').config({ path: '.env.local' });

const connectionString = process.env.SUPABASE_DB_CONNECTION;
console.log("Connecting using:", connectionString ? "Connection string found" : "NO CONNECTION STRING");

const client = new Client({
    connectionString,
    ssl: { rejectUnauthorized: false }
});

async function setupDatabase() {
    try {
        await client.connect();
        console.log('Connected to database.');

        // Create Questions Table
        await client.query(`
      CREATE TABLE IF NOT EXISTS questions (
        id SERIAL PRIMARY KEY,
        question TEXT NOT NULL,
        options TEXT[] NOT NULL,
        correct INTEGER NOT NULL,
        difficulty TEXT NOT NULL,
        category TEXT NOT NULL,
        explanation TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log('Created questions table.');

        // Create Stats Table
        await client.query(`
      CREATE TABLE IF NOT EXISTS stats (
        id SERIAL PRIMARY KEY,
        quizzes_taken INTEGER DEFAULT 0,
        average_score INTEGER DEFAULT 0,
        streak_days INTEGER DEFAULT 0,
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
      );
    `);
        console.log('Created stats table.');

        // Seed Data
        const dataPath = path.join(__dirname, '../data/db.json');
        if (fs.existsSync(dataPath)) {
            const dbData = JSON.parse(fs.readFileSync(dataPath, 'utf8'));

            // Seed Questions
            if (dbData.questions && dbData.questions.length > 0) {
                // Clear existing to avoid duplicates on re-run (optional, but good for dev)
                await client.query('TRUNCATE questions RESTART IDENTITY');

                for (const q of dbData.questions) {
                    await client.query(`
            INSERT INTO questions (question, options, correct, difficulty, category, explanation)
            VALUES ($1, $2, $3, $4, $5, $6)
          `, [q.question, q.options, q.correct, q.difficulty, q.category, q.explanation]);
                }
                console.log(`Seeded ${dbData.questions.length} questions.`);
            }

            // Seed Stats
            if (dbData.stats) {
                await client.query('TRUNCATE stats RESTART IDENTITY');
                await client.query(`
          INSERT INTO stats (quizzes_taken, average_score, streak_days)
          VALUES ($1, $2, $3)
        `, [dbData.stats.quizzesTaken, dbData.stats.averageScore, dbData.stats.streakDays]);
                console.log('Seeded stats.');
            }
        }

    } catch (err) {
        console.error('Error setting up database:', err);
    } finally {
        await client.end();
    }
}

setupDatabase();
