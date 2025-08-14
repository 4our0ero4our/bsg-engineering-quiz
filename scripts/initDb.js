const { initializeDatabase, runQuery } = require("../lib/database");
const bcrypt = require("bcryptjs");
const fs = require("fs");
const path = require("path");

async function insertSampleData() {
  try {
    console.log("Initializing database...");

    // Ensure data directory exists
    const dataDir = path.join(process.cwd(), "data");
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }

    initializeDatabase();

    // Wait a bit for database to be created
    await new Promise((resolve) => setTimeout(resolve, 1000));

    console.log("Inserting sample data...");

    // Insert admin user (username: admin, password: admin123)
    const hashedPassword = await bcrypt.hash("admin123", 10);
    await runQuery(
      "INSERT OR REPLACE INTO admin_users (username, password_hash) VALUES (?, ?)",
      ["admin", hashedPassword]
    );

    // Insert sample founders
    const founders = [
      {
        name: "Ahmed Hassan",
        role: "Founder & CEO",
        bio: "Computer Engineering student passionate about helping fellow engineering students excel in their studies.",
        photo_url: "/assets/founder1.jpg",
      },
      {
        name: "Sara Mohamed",
        role: "Co-Founder & Academic Director",
        bio: "Electrical Engineering student specializing in curriculum development and student mentorship.",
        photo_url: "/assets/founder2.jpg",
      },
      {
        name: "Omar Khaled",
        role: "Co-Founder & Technology Lead",
        bio: "Software Engineering student focused on building educational technology solutions.",
        photo_url: "/assets/founder3.jpg",
      },
    ];

    for (let i = 0; i < founders.length; i++) {
      const founder = founders[i];
      await runQuery(
        "INSERT INTO founders (name, role, bio, photo_url, order_index) VALUES (?, ?, ?, ?, ?)",
        [founder.name, founder.role, founder.bio, founder.photo_url, i]
      );
    }

    // Insert sample events
    const events = [
      {
        title: "Engineering Quiz Championship 2024",
        description:
          "Annual inter-departmental engineering quiz competition covering all major engineering subjects.",
        event_date: "2024-03-15",
      },
      {
        title: "Mathematics Workshop Series",
        description:
          "Intensive workshop series covering advanced calculus and differential equations for engineering students.",
        event_date: "2024-02-20",
      },
    ];

    for (const event of events) {
      await runQuery(
        "INSERT INTO events (title, description, event_date) VALUES (?, ?, ?)",
        [event.title, event.description, event.event_date]
      );
    }

    // Insert sample reviews
    const reviews = [
      {
        reviewer_name: "Fatima Al-Zahra",
        review_text:
          "The tutoring sessions helped me tremendously in understanding complex thermodynamics concepts. Highly recommended!",
        rating: 5,
      },
      {
        reviewer_name: "Karim Ibrahim",
        review_text:
          "Excellent organization and very knowledgeable tutors. The quiz competitions are both fun and educational.",
        rating: 5,
      },
      {
        reviewer_name: "Layla Mansour",
        review_text:
          "Thanks to BSG, I improved my grades significantly in fluid mechanics. The teaching methods are very effective.",
        rating: 5,
      },
    ];

    for (const review of reviews) {
      await runQuery(
        "INSERT INTO reviews (reviewer_name, review_text, rating) VALUES (?, ?, ?)",
        [review.reviewer_name, review.review_text, review.rating]
      );
    }

    // Insert sample partners
    const partners = [
      {
        name: "TechCorp Solutions",
        logo_url: "/assets/partner1.png",
        website_url: "https://techcorp.example.com",
      },
      {
        name: "Engineering Institute",
        logo_url: "/assets/partner2.png",
        website_url: "https://enginst.example.com",
      },
      {
        name: "Innovation Hub",
        logo_url: "/assets/partner3.png",
        website_url: "https://innovhub.example.com",
      },
    ];

    for (let i = 0; i < partners.length; i++) {
      const partner = partners[i];
      await runQuery(
        "INSERT INTO partners (name, logo_url, website_url, order_index) VALUES (?, ?, ?, ?)",
        [partner.name, partner.logo_url, partner.website_url, i]
      );
    }

    // Insert sample questions for each course
    const courses = [
      "Mathematics",
      "Chemistry",
      "Applied Mechanics",
      "Fluid Mechanics",
      "Thermodynamics",
      "Applied Electricity",
      "Programming",
    ];

    const sampleQuestions = {
      Mathematics: [
        {
          question: "What is the derivative of sin(x)?",
          options: ["cos(x)", "-cos(x)", "sin(x)", "-sin(x)"],
          correct: "A",
          category: "theory",
        },
        {
          question: "Solve for x: 2x + 5 = 13",
          options: ["x = 4", "x = 3", "x = 5", "x = 2"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is the integral of x²?",
          options: ["x³/3 + C", "2x + C", "x³ + C", "3x² + C"],
          correct: "A",
          category: "theory",
        },
        {
          question: "Find the limit of (x²-1)/(x-1) as x approaches 1",
          options: ["1", "2", "0", "undefined"],
          correct: "B",
          category: "calculation",
        },
        {
          question: "What is the determinant of a 2x2 matrix [[a,b],[c,d]]?",
          options: ["ad - bc", "ab - cd", "ac - bd", "ad + bc"],
          correct: "A",
          category: "theory",
        },
      ],
      Chemistry: [
        {
          question: "What is the atomic number of Carbon?",
          options: ["6", "12", "14", "8"],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Balance the equation: C₂H₆ + O₂ → CO₂ + H₂O. What is the coefficient of O₂?",
          options: ["7/2", "3", "4", "5"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is the molecular formula of methane?",
          options: ["CH₄", "C₂H₆", "C₃H₈", "CO₂"],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Calculate the molarity of a solution with 2 moles of NaCl in 500ml of water",
          options: ["4 M", "2 M", "1 M", "0.5 M"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is the pH of a neutral solution at 25°C?",
          options: ["7", "0", "14", "1"],
          correct: "A",
          category: "theory",
        },
      ],
      "Applied Mechanics": [
        {
          question: "What is Newton's second law of motion?",
          options: ["F = ma", "F = mv", "F = ma²", "F = m/a"],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Calculate the force required to accelerate a 10kg mass at 5 m/s²",
          options: ["50 N", "15 N", "2 N", "5 N"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is the unit of moment in SI system?",
          options: ["N⋅m", "N/m", "kg⋅m", "N⋅s"],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Find the moment about point A if force F=100N acts at distance d=0.5m",
          options: ["50 N⋅m", "100 N⋅m", "200 N⋅m", "25 N⋅m"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is the principle of equilibrium?",
          options: ["ΣF = 0 and ΣM = 0", "ΣF = 1", "ΣM = 1", "F = ma"],
          correct: "A",
          category: "theory",
        },
      ],
      "Fluid Mechanics": [
        {
          question: "What is Bernoulli's principle?",
          options: [
            "Energy conservation in fluid flow",
            "Mass conservation",
            "Momentum conservation",
            "Force balance",
          ],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Calculate the pressure at depth h=10m in water (ρ=1000 kg/m³, g=9.8 m/s²)",
          options: ["98,000 Pa", "1,000 Pa", "10,000 Pa", "980 Pa"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is the continuity equation for incompressible flow?",
          options: [
            "A₁V₁ = A₂V₂",
            "A₁/V₁ = A₂/V₂",
            "A₁ + V₁ = A₂ + V₂",
            "A₁V₁² = A₂V₂²",
          ],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Find velocity V₂ if A₁=2m², V₁=5m/s, A₂=1m² for incompressible flow",
          options: ["10 m/s", "5 m/s", "2.5 m/s", "1 m/s"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is viscosity?",
          options: [
            "Resistance to flow",
            "Fluid density",
            "Surface tension",
            "Compressibility",
          ],
          correct: "A",
          category: "theory",
        },
      ],
      Thermodynamics: [
        {
          question: "State the first law of thermodynamics",
          options: [
            "Energy cannot be created or destroyed",
            "Entropy always increases",
            "PV = nRT",
            "Heat flows from hot to cold",
          ],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Calculate work done by gas expanding from 1L to 3L at constant pressure 2 atm",
          options: ["4 atm⋅L", "2 atm⋅L", "6 atm⋅L", "1 atm⋅L"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is an isothermal process?",
          options: [
            "Constant temperature",
            "Constant pressure",
            "Constant volume",
            "Constant entropy",
          ],
          correct: "A",
          category: "theory",
        },
        {
          question:
            "Find final temperature if 1 mole of ideal gas at 300K is compressed to half volume adiabatically (γ=1.4)",
          options: ["377.1 K", "300 K", "150 K", "600 K"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is entropy?",
          options: [
            "Measure of disorder",
            "Heat capacity",
            "Internal energy",
            "Work function",
          ],
          correct: "A",
          category: "theory",
        },
      ],
      "Applied Electricity": [
        {
          question: "State Ohm's law",
          options: ["V = IR", "V = I/R", "V = I + R", "V = I - R"],
          correct: "A",
          category: "theory",
        },
        {
          question: "Calculate current when V=12V and R=4Ω",
          options: ["3 A", "48 A", "8 A", "16 A"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is Kirchhoff's current law?",
          options: [
            "Sum of currents entering = sum leaving",
            "V = IR",
            "P = VI",
            "Q = CV",
          ],
          correct: "A",
          category: "theory",
        },
        {
          question: "Find equivalent resistance of 4Ω and 6Ω in parallel",
          options: ["2.4 Ω", "10 Ω", "4 Ω", "6 Ω"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is capacitance?",
          options: [
            "Ability to store charge",
            "Resistance to current",
            "Magnetic field strength",
            "Power consumption",
          ],
          correct: "A",
          category: "theory",
        },
      ],
      Programming: [
        {
          question: "What is a variable in programming?",
          options: [
            "Storage location with a name",
            "A function",
            "A loop",
            "An operator",
          ],
          correct: "A",
          category: "theory",
        },
        {
          question: "What is the output of: int x = 5; x = x + 3; print(x);",
          options: ["8", "5", "3", "Error"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is an algorithm?",
          options: [
            "Step-by-step procedure",
            "Programming language",
            "Data type",
            "Compiler",
          ],
          correct: "A",
          category: "theory",
        },
        {
          question: "How many times will this loop run? for(i=0; i<5; i++)",
          options: ["5", "4", "6", "Infinite"],
          correct: "A",
          category: "calculation",
        },
        {
          question: "What is recursion?",
          options: [
            "Function calling itself",
            "Loop structure",
            "Data structure",
            "Error handling",
          ],
          correct: "A",
          category: "theory",
        },
      ],
    };

    // Insert questions for each course
    for (const course of courses) {
      const questions = sampleQuestions[course] || [];
      for (const q of questions) {
        await runQuery(
          "INSERT INTO questions (course, question_text, option_a, option_b, option_c, option_d, correct_answer, category, image_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)",
          [
            course,
            q.question,
            q.options[0],
            q.options[1],
            q.options[2],
            q.options[3],
            q.correct,
            q.category,
            null, // No image for sample questions
          ]
        );
      }
    }

    console.log("Sample data inserted successfully!");
    console.log("Admin credentials: username=admin, password=admin123");
  } catch (error) {
    console.error("Error inserting sample data:", error);
  }
}

// Run if called directly
if (require.main === module) {
  insertSampleData();
}

module.exports = { insertSampleData };
