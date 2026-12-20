
const Database = require("better-sqlite3");
const path = require("path");

// Create or open database file
const db = new Database(
    path.join(__dirname, "../moodrecords.db")
);

// Enable foreign key constraints
db.pragma("foreign_keys = ON");

// Create Category table
db.exec(`
    CREATE TABLE IF NOT EXISTS Category (
        id TEXT PRIMARY KEY,
        name TEXT NOT NULL COLLATE NOCASE UNIQUE
    );
`);

// Create MoodRecord table
db.exec(`
    CREATE TABLE IF NOT EXISTS MoodRecord (
        id TEXT PRIMARY KEY,
        date TEXT NOT NULL,
        time TEXT NOT NULL,
        categoryId TEXT NOT NULL,
        note TEXT DEFAULT '',
        FOREIGN KEY (categoryId)
            REFERENCES Category(id)
            ON DELETE RESTRICT
    );
`);

// Index for faster date-based sorting
db.exec(`
    CREATE INDEX IF NOT EXISTS idx_moodrecord_date_time
    ON MoodRecord(date, time);
`);

module.exports = db;
