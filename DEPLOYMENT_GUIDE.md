# BSG Engineering Quiz - Deployment Guide

## 📊 Database Access & Management

### 1. View Database Data Locally

#### Option A: Using the Database Viewer Script

```bash
# Run the database viewer script
node scripts/viewDb.js
```

This will:

- Display all tables and their data in the console
- Export each table to JSON files in `data/exports/`
- Create a timestamped full export

#### Option B: Direct Database Access

```bash
# Install SQLite CLI (if not already installed)
# On Windows: Download from https://www.sqlite.org/download.html
# On Mac: brew install sqlite3
# On Linux: sudo apt-get install sqlite3

# Access the database directly
sqlite3 data/quiz.db

# Common SQLite commands:
.tables                    # List all tables
.schema quiz_sessions      # Show table structure
SELECT * FROM quiz_sessions ORDER BY created_at DESC LIMIT 10;  # View recent sessions
.quit                      # Exit SQLite
```

#### Option C: Using SQLite Browser (GUI)

1. Download SQLite Browser: https://sqlitebrowser.org/
2. Open `data/quiz.db` in the application
3. Browse tables, run queries, and export data visually

#### Option D: Via API Endpoint

```bash
# View all quiz sessions via API
curl http://localhost:3000/api/quiz/sessions

# Or visit in browser:
# http://localhost:3000/api/quiz/sessions
```

### 2. Database File Location

- **Local**: `data/quiz.db`
- **Exports**: `data/exports/` (created by viewer script)

## 🚀 Vercel Deployment

### ⚠️ Important: SQLite Limitations on Vercel

**SQLite will NOT work on Vercel** because:

- Vercel uses serverless functions with read-only filesystem
- Each function execution gets a fresh environment
- No persistent file storage between requests

### Solution: Database Migration Options

#### Option 1: PostgreSQL with Vercel Postgres (Recommended)

1. **Set up Vercel Postgres:**

   ```bash
   # Install Vercel CLI
   npm i -g vercel

   # Login to Vercel
   vercel login

   # Create a new project with Postgres
   vercel --template https://github.com/vercel/vercel/tree/main/examples/postgres
   ```

2. **Update Database Configuration:**
   Create `lib/database-postgres.js`:

   ```javascript
   const { Pool } = require("pg");

   const pool = new Pool({
     connectionString: process.env.POSTGRES_URL,
     ssl:
       process.env.NODE_ENV === "production"
         ? { rejectUnauthorized: false }
         : false,
   });

   module.exports = {
     query: (text, params) => pool.query(text, params),
     getClient: () => pool.connect(),
   };
   ```

3. **Update Environment Variables:**
   ```bash
   # Add to .env.local
   POSTGRES_URL=your_vercel_postgres_connection_string
   ```

#### Option 2: Supabase (Alternative)

1. **Create Supabase Project:**

   - Go to https://supabase.com
   - Create new project
   - Get connection string

2. **Install Supabase Client:**

   ```bash
   npm install @supabase/supabase-js
   ```

3. **Update Database Configuration:**

   ```javascript
   const { createClient } = require("@supabase/supabase-js");

   const supabase = createClient(
     process.env.SUPABASE_URL,
     process.env.SUPABASE_ANON_KEY
   );
   ```

#### Option 3: PlanetScale (MySQL)

1. **Create PlanetScale Database:**

   - Go to https://planetscale.com
   - Create new database
   - Get connection string

2. **Install MySQL Client:**
   ```bash
   npm install mysql2
   ```

### Migration Steps

1. **Update package.json:**

   ```json
   {
     "dependencies": {
       "pg": "^8.11.0", // For PostgreSQL
       // OR
       "@supabase/supabase-js": "^2.38.0", // For Supabase
       // OR
       "mysql2": "^3.6.0" // For PlanetScale
     }
   }
   ```

2. **Create Migration Scripts:**

   ```javascript
   // scripts/migrate-to-postgres.js
   const { Pool } = require("pg");
   const sqlite3 = require("sqlite3").verbose();

   async function migrateData() {
     // Read from SQLite
     const sqliteDb = new sqlite3.Database("./data/quiz.db");

     // Connect to PostgreSQL
     const pool = new Pool({
       connectionString: process.env.POSTGRES_URL,
     });

     // Migrate data table by table
     // ... migration logic
   }
   ```

3. **Update API Routes:**
   Replace SQLite queries with PostgreSQL/Supabase queries

### Deployment Steps

1. **Prepare for Deployment:**

   ```bash
   # Install dependencies
   npm install

   # Build the project
   npm run build
   ```

2. **Deploy to Vercel:**

   ```bash
   # Deploy
   vercel

   # Or deploy to production
   vercel --prod
   ```

3. **Set Environment Variables:**

   - Go to Vercel Dashboard
   - Select your project
   - Go to Settings > Environment Variables
   - Add your database connection strings

4. **Run Database Migrations:**
   ```bash
   # Run migration script
   node scripts/migrate-to-postgres.js
   ```

### Alternative: Keep SQLite for Development, Use Cloud DB for Production

1. **Environment-based Database Selection:**

   ```javascript
   // lib/database.js
   const isProduction = process.env.NODE_ENV === "production";

   if (isProduction) {
     // Use PostgreSQL/Supabase
     module.exports = require("./database-postgres");
   } else {
     // Use SQLite for development
     module.exports = require("./database-sqlite");
   }
   ```

2. **Deploy with Cloud Database:**
   - Set up cloud database (PostgreSQL/Supabase/PlanetScale)
   - Update environment variables
   - Deploy to Vercel

## 🔧 Development vs Production

### Local Development

- ✅ SQLite works perfectly
- ✅ File-based storage
- ✅ Easy to backup and restore
- ✅ No external dependencies

### Production (Vercel)

- ❌ SQLite doesn't work
- ✅ Cloud database required
- ✅ Environment variables for connection
- ✅ Automatic scaling

## 📋 Quick Start Commands

```bash
# View database data
node scripts/viewDb.js

# Initialize database with sample data
node scripts/initDb.js

# Start development server
npm run dev

# Build for production
npm run build

# Deploy to Vercel
vercel --prod
```

## 🛠️ Troubleshooting

### Common Issues:

1. **Database not found:**

   ```bash
   # Run initialization script
   node scripts/initDb.js
   ```

2. **Permission errors:**

   ```bash
   # Ensure data directory exists
   mkdir -p data
   ```

3. **Vercel deployment fails:**
   - Check environment variables
   - Ensure database is accessible
   - Check build logs

### Support:

- Database issues: Check `data/quiz.db` file
- API issues: Check browser console and server logs
- Deployment issues: Check Vercel build logs
