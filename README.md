# BSG Engineering Quiz Application

A comprehensive web application for a student tutoring organization featuring a landing page, event registration system, admin dashboard, and an interactive quiz interface for engineering students.

## Features

### 🏠 Landing Page

- **Organization showcase** with logo, mission, and vision
- **Founders section** with professional profiles
- **Events listing** with registration functionality
- **Student reviews** and testimonials
- **Partner logos** with animated carousel
- **Contact information** and quick contact form

### 📚 Quiz System

- **Multi-course support**: Mathematics, Chemistry, Applied Mechanics, Fluid Mechanics, Thermodynamics, Applied Electricity, Programming
- **Interactive quiz interface** optimized for projection
- **Question management** with 30 questions per course
- **Timer functionality** (30 seconds regular, 15 seconds finalist mode)
- **Finalist mode** with 15 random questions from all courses
- **Answer tracking** with visual feedback
- **Welcome screen** with partner carousel

### 👨‍💼 Admin Dashboard

- **Secure authentication** system
- **Quiz control interface**
- **Full-screen quiz projection**
- **Database management** tools
- **Question upload** capability (extensible)

### 🎯 Event Registration

- **Dynamic event listing**
- **Online registration forms**
- **Department selection**
- **Registration confirmation**

## Technology Stack

- **Frontend**: Next.js 15.4.6, React 19.1.0
- **Backend**: Next.js API Routes
- **Database**: SQLite (offline-capable)
- **Authentication**: bcryptjs
- **Styling**: Custom CSS with modern design
- **Color Scheme**: Orange (#f09513), Blue (#18345c), Off-white (#fdfdfa)

## Installation & Setup

### Prerequisites

- Node.js (v16 or higher)
- npm

### 1. Clone and Install Dependencies

```bash
# Navigate to project directory
cd bsg-engineering-quiz

# Install dependencies
npm install
```

### 2. Initialize Database

```bash
# Create database and insert sample data
node scripts/initDb.js
```

### 3. Add Assets

Replace placeholder images in `public/assets/` with actual images:

- `logo.png` - Organization logo (300x100px recommended)
- `founder1.jpg` - Ahmed Hassan photo (300x300px square)
- `founder2.jpg` - Sara Mohamed photo (300x300px square)
- `founder3.jpg` - Omar Khaled photo (300x300px square)
- `partner1.png` - TechCorp Solutions logo (200x100px)
- `partner2.png` - Engineering Institute logo (200x100px)
- `partner3.png` - Innovation Hub logo (200x100px)

### 4. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:3000`

## Usage Guide

### For Administrators

#### 1. Access Admin Dashboard

- Navigate to `/admin`
- **Login credentials**:
  - Username: `admin`
  - Password: `admin123`

#### 2. Launch Quiz Interface

- Click "Launch Quiz Interface" in admin dashboard
- The quiz opens in full-screen mode optimized for projection

#### 3. Quiz Management

- **Welcome Screen**: Shows organization branding and partner carousel
- **Course Selection**: Choose from 7 engineering courses
- **Question Grid**: Select questions 1-30 for chosen course
- **Timer Control**: 30-second timer for regular questions
- **Answer Selection**: Click participant's chosen answer
- **Finalist Mode**: 15 random questions with 15-second auto-advancing timer

### For Participants

#### 1. Event Registration

- Browse events on landing page
- Click "Register Now" for desired event
- Fill out registration form with name, email, and department
- Receive confirmation upon successful registration

#### 2. Quiz Participation

- Questions are projected on screen
- Participants answer verbally or on paper
- Admin inputs answers for visual feedback
- In finalist mode, participants mark answers on sheets for judges

### For Visitors

#### 1. Browse Organization Information

- Learn about BSG mission and vision
- Meet the founders
- View upcoming events
- Read student testimonials
- See partner organizations

## Database Schema

### Tables

- **questions**: Quiz questions with options and correct answers
- **events**: Upcoming events and descriptions
- **event_registrations**: Student registrations for events
- **founders**: Organization founder profiles
- **reviews**: Student testimonials and ratings
- **partners**: Partner organization information
- **quiz_sessions**: Quiz state tracking
- **admin_users**: Administrator credentials

### Sample Data Included

- **35 questions** across 7 engineering courses (5 per course)
- **2 events**: Quiz Championship and Mathematics Workshop
- **3 founders**: Ahmed, Sara, and Omar
- **3 reviews**: Student testimonials
- **3 partners**: TechCorp, Engineering Institute, Innovation Hub
- **1 admin user**: username `admin`, password `admin123`

## API Endpoints

### Authentication

- `POST /api/auth/login` - Admin login

### Data Management

- `GET /api/questions?course={course}` - Fetch questions by course
- `POST /api/questions` - Add new question
- `GET /api/events` - Fetch all events
- `POST /api/events/{id}/register` - Register for event
- `GET /api/founders` - Fetch founder profiles
- `GET /api/reviews` - Fetch student reviews
- `GET /api/partners` - Fetch partner information

### Quiz Management

- `POST /api/quiz/session` - Create quiz session
- `GET /api/quiz/session` - Get quiz sessions
- `POST /api/quiz/answer` - Record answer

## Customization

### Colors

The application uses CSS custom properties for easy color customization:

```css
--primary-orange: #f09513;
--primary-blue: #18345c;
--primary-white: #fdfdfa;
```

### Content

- Update sample data in `scripts/initDb.js`
- Modify organization information in components
- Add new courses by updating the courses array in quiz components

### Functionality

- Extend API routes for additional features
- Add new database tables as needed
- Implement additional quiz question types

## File Structure

```
bsg-engineering-quiz/
├── data/                 # SQLite database
├── lib/
│   └── database.js      # Database utilities
├── public/
│   └── assets/          # Images and logos
├── scripts/
│   └── initDb.js       # Database initialization
├── src/
│   ├── app/
│   │   ├── admin/      # Admin dashboard
│   │   ├── api/        # API routes
│   │   ├── quiz/       # Quiz interface
│   │   └── register/   # Event registration
│   └── components/     # Reusable components
└── README.md
```

## Security Notes

- Admin credentials are hardcoded for demo purposes
- In production, implement proper JWT tokens or sessions
- Use environment variables for sensitive data
- Add input validation and sanitization
- Consider rate limiting for API endpoints

## Performance Considerations

- SQLite database is suitable for local/demo use
- For production, consider PostgreSQL or MySQL
- Optimize images for web use
- Implement caching for frequently accessed data
- Use Next.js Image component for automatic optimization

## Troubleshooting

### Database Issues

```bash
# If database becomes corrupted, reinitialize:
rm data/quiz.db
node scripts/initDb.js
```

### Missing Assets

- Ensure all placeholder images are replaced
- Check file paths and extensions match exactly
- Images should be web-optimized (JPG/PNG)

### Authentication Problems

- Clear browser localStorage if login fails
- Verify admin credentials: admin/admin123
- Check browser console for errors

## Development

### Adding New Questions

1. Use admin dashboard (future feature)
2. Or manually insert via database:

```javascript
await runQuery(
  "INSERT INTO questions (course, question_text, option_a, option_b, option_c, option_d, correct_answer, category) VALUES (?, ?, ?, ?, ?, ?, ?, ?)",
  [
    course,
    question,
    optionA,
    optionB,
    optionC,
    optionD,
    correctAnswer,
    category,
  ]
);
```

### Adding New Courses

1. Update the `courses` array in quiz components
2. Add sample questions for the new course
3. Update database initialization script

## Support

For technical support or questions about the application:

- Review this documentation
- Check browser console for errors
- Verify database integrity
- Ensure all dependencies are installed

---

**BSG Engineering Quiz Application** - Built with ❤️ for engineering education
