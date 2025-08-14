const { getData } = require("../lib/database");
const fs = require("fs");
const path = require("path");

async function viewDatabase() {
  try {
    console.log("📊 BSG Engineering Quiz Database Viewer");
    console.log("=====================================\n");

    // Get all tables
    const tables = [
      "questions",
      "quiz_sessions",
      "admin_users",
      "founders",
      "partners",
      "events",
      "event_registrations",
      "reviews",
    ];

    for (const table of tables) {
      console.log(`\n📋 Table: ${table.toUpperCase()}`);
      console.log("─".repeat(50));

      try {
        const data = await getData(
          `SELECT * FROM ${table} ORDER BY id DESC LIMIT 10`
        );

        if (data.length === 0) {
          console.log("   No data found");
        } else {
          console.log(`   Found ${data.length} records (showing latest 10):`);
          console.log("");

          // Display data in a formatted way
          data.forEach((row, index) => {
            console.log(`   ${index + 1}. ${JSON.stringify(row, null, 2)}`);
          });
        }
      } catch (error) {
        console.log(`   Error reading table: ${error.message}`);
      }
    }

    // Export data to JSON files
    console.log("\n\n💾 Exporting data to JSON files...");
    const exportDir = path.join(process.cwd(), "data", "exports");

    if (!fs.existsSync(exportDir)) {
      fs.mkdirSync(exportDir, { recursive: true });
    }

    for (const table of tables) {
      try {
        const data = await getData(`SELECT * FROM ${table}`);
        const exportPath = path.join(exportDir, `${table}.json`);

        fs.writeFileSync(exportPath, JSON.stringify(data, null, 2));
        console.log(
          `   ✅ Exported ${data.length} records from ${table} to data/exports/${table}.json`
        );
      } catch (error) {
        console.log(`   ❌ Failed to export ${table}: ${error.message}`);
      }
    }

    // Create a comprehensive export
    const allData = {};
    for (const table of tables) {
      try {
        const data = await getData(`SELECT * FROM ${table}`);
        allData[table] = data;
      } catch (error) {
        allData[table] = { error: error.message };
      }
    }

    const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
    const fullExportPath = path.join(
      exportDir,
      `full_export_${timestamp}.json`
    );
    fs.writeFileSync(fullExportPath, JSON.stringify(allData, null, 2));

    console.log(`\n✅ Full database export saved to: ${fullExportPath}`);
    console.log("\n📁 All exports are saved in the 'data/exports' directory");
    console.log("\n🔍 To view the database file directly:");
    console.log("   - Database location: data/quiz.db");
    console.log("   - Use SQLite browser: https://sqlitebrowser.org/");
    console.log("   - Or use command line: sqlite3 data/quiz.db");
  } catch (error) {
    console.error("Error viewing database:", error);
  }
}

// Run the viewer
viewDatabase();
