const sqlite3 = require("sqlite3").verbose();
const path = require("path");
const fs = require("fs");

// Database path
const DB_PATH = path.join(process.cwd(), "data", "quiz.db");

// Create database connection
function getDatabase() {
  // Ensure parent directory exists
  const dataDir = path.dirname(DB_PATH);
  try {
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
  } catch (dirErr) {
    console.error("Error ensuring data directory:", dirErr);
  }

  return new sqlite3.Database(DB_PATH, (err) => {
    if (err) {
      console.error("Error opening database:", err);
    } else {
      console.log("Connected to SQLite database");
    }
  });
}

// Initialize database with tables
function initializeDatabase() {
  const db = getDatabase();

  const queries = [
    // Questions table
    `CREATE TABLE IF NOT EXISTS questions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      course TEXT NOT NULL,
      question_text TEXT NOT NULL,
      option_a TEXT NOT NULL,
      option_b TEXT NOT NULL,
      option_c TEXT NOT NULL,
      option_d TEXT NOT NULL,
      correct_answer TEXT NOT NULL,
      category TEXT DEFAULT 'theory',
      image_url TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,

    // Events table
    `CREATE TABLE IF NOT EXISTS events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      title TEXT NOT NULL,
      description TEXT,
      event_date DATE,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,

    // Event registrations table
    `CREATE TABLE IF NOT EXISTS event_registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      event_id INTEGER,
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      department TEXT NOT NULL,
      registered_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (event_id) REFERENCES events (id)
    )`,

    // Founders table
    `CREATE TABLE IF NOT EXISTS founders (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      photo_url TEXT,
      role TEXT NOT NULL,
      bio TEXT,
      order_index INTEGER DEFAULT 0
    )`,

    // Reviews table
    `CREATE TABLE IF NOT EXISTS reviews (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      reviewer_name TEXT NOT NULL,
      review_text TEXT NOT NULL,
      rating INTEGER DEFAULT 5,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,

    // Partners table
    `CREATE TABLE IF NOT EXISTS partners (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      logo_url TEXT NOT NULL,
      website_url TEXT,
      order_index INTEGER DEFAULT 0
    )`,

    // Quiz sessions table (for tracking quiz state)
    `CREATE TABLE IF NOT EXISTS quiz_sessions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      session_name TEXT NOT NULL,
      current_course TEXT,
      answered_questions TEXT DEFAULT '[]',
      clicked_questions TEXT DEFAULT '[]',
      is_finalist_mode BOOLEAN DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,

    // Admin users table
    `CREATE TABLE IF NOT EXISTS admin_users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password_hash TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )`,
  ];

  queries.forEach((query) => {
    db.run(query, (err) => {
      if (err) {
        console.error("Error creating table:", err);
      }
    });
  });

  // Lightweight migrations: ensure columns added in later versions exist
  const ensureColumn = (tableName, columnDef, columnNameOnly) => {
    db.all(`PRAGMA table_info(${tableName});`, [], (err, rows) => {
      if (err) {
        console.error(`Error reading schema for ${tableName}:`, err);
        return;
      }
      const hasColumn = rows && rows.some((r) => r.name === columnNameOnly);
      if (!hasColumn) {
        db.run(
          `ALTER TABLE ${tableName} ADD COLUMN ${columnDef};`,
          (alterErr) => {
            if (alterErr) {
              // If the column already exists due to race, ignore
              if (!String(alterErr).includes("duplicate column")) {
                console.error(
                  `Error adding column ${columnNameOnly} to ${tableName}:`,
                  alterErr
                );
              }
            } else {
              console.log(
                `Added missing column ${columnNameOnly} to ${tableName}`
              );
            }
          }
        );
      }
    });
  };

  // Ensure newer columns exist
  ensureColumn("questions", "image_url TEXT", "image_url");
  ensureColumn(
    "quiz_sessions",
    "clicked_questions TEXT DEFAULT '[]'",
    "clicked_questions"
  );
  ensureColumn(
    "quiz_sessions",
    "current_question_id INTEGER",
    "current_question_id"
  );
  ensureColumn("quiz_sessions", "time_left INTEGER DEFAULT 30", "time_left");
  ensureColumn(
    "quiz_sessions",
    "is_timer_active BOOLEAN DEFAULT 0",
    "is_timer_active"
  );
  ensureColumn(
    "quiz_sessions",
    "timer_started_at DATETIME",
    "timer_started_at"
  );

  db.close();
}

// Helper function to run queries with promises
function runQuery(query, params = []) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();
    db.run(query, params, function (err) {
      db.close();
      if (err) {
        reject(err);
      } else {
        resolve({ id: this.lastID, changes: this.changes });
      }
    });
  });
}

// Helper function to get data with promises
function getData(query, params = []) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();
    db.all(query, params, (err, rows) => {
      db.close();
      if (err) {
        reject(err);
      } else {
        resolve(rows);
      }
    });
  });
}

// Helper function to get single row
function getOne(query, params = []) {
  return new Promise((resolve, reject) => {
    const db = getDatabase();
    db.get(query, params, (err, row) => {
      db.close();
      if (err) {
        reject(err);
      } else {
        resolve(row);
      }
    });
  });
}

module.exports = {
  initializeDatabase,
  runQuery,
  getData,
  getOne,
  getDatabase,
};

// Ensure database and tables are initialized on first import
try {
  initializeDatabase();
} catch (e) {
  console.error("Database initialization failed:", e);
}
