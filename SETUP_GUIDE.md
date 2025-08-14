# BSG Engineering Quiz - Quick Setup Guide

## 🚀 Quick Start (5 minutes)

### 1. Install Dependencies

```bash
npm install
```

### 2. Initialize Database

```bash
node scripts/initDb.js
```

### 3. Start Application

```bash
npm run dev
```

### 4. Access the Application

- **Landing Page**: http://localhost:3001 (or check terminal for actual port)
- **Admin Dashboard**: http://localhost:3001/admin
- **Quiz Interface**: http://localhost:3001/quiz

> **Note**: If port 3000 is in use, the app will automatically use port 3001 or the next available port.

## 🔑 Demo Credentials

**Admin Login:**

- Username: `admin`
- Password: `admin123`

## 🎨 Modern Design Features

The application now features a sleek, modern design with:

### ✨ Design Highlights:

- **Gradient Backgrounds**: Beautiful orange-to-blue gradients throughout
- **Smooth Animations**: Fade-in effects, hover animations, and scroll-triggered reveals
- **Modern Typography**: Clean, professional font hierarchy
- **Interactive Elements**: Hover effects, scale animations, and smooth transitions
- **Responsive Design**: Optimized for all screen sizes
- **Professional Color Scheme**: Orange (#f09513) and Blue (#18345c) branding

### 🎯 Key Features:

- **Animated Hero Section**: Rotating text, floating elements, and wave effects
- **Interactive Cards**: Hover animations and scale effects
- **Smooth Navigation**: Sticky header with scroll effects
- **Modern Forms**: Focus states and loading animations
- **Statistics Display**: Animated counters and progress indicators
- **Social Media Integration**: Hover effects and modern icons

### 📱 Mobile Optimized:

- Responsive grid layouts
- Touch-friendly buttons
- Mobile navigation menu
- Optimized typography scaling

## 📁 Replace Placeholder Images

Add these images to `public/assets/`:

| File           | Description                | Recommended Size |
| -------------- | -------------------------- | ---------------- |
| `logo.png`     | BSG Organization Logo      | 300×100px        |
| `founder1.jpg` | Ahmed Hassan Photo         | 300×300px        |
| `founder2.jpg` | Sara Mohamed Photo         | 300×300px        |
| `founder3.jpg` | Omar Khaled Photo          | 300×300px        |
| `partner1.png` | TechCorp Solutions Logo    | 200×100px        |
| `partner2.png` | Engineering Institute Logo | 200×100px        |
| `partner3.png` | Innovation Hub Logo        | 200×100px        |

## 🎯 How to Use

### For Quiz Administration:

1. Go to `/admin` and login
2. Click "Launch Quiz Interface"
3. Start with Welcome screen for audience
4. Select a course (Mathematics, Chemistry, etc.)
5. Click question numbers 1-30 to display questions
6. Click participant's chosen answer
7. Use "Finalist Mode" for final round

### For Event Registration:

1. Visitors see events on homepage
2. Click "Register Now" on any event
3. Fill out registration form
4. Confirmation shown upon success

## 🗄️ Database

- **Location**: `data/quiz.db` (SQLite)
- **Sample Data**: Pre-loaded with 35 questions, events, founders, reviews, partners
- **Backup**: Copy `quiz.db` file to backup data

## 🔧 Customization

### Change Colors:

Edit `src/app/globals.css`:

```css
:root {
  --primary-orange: #f09513; /* Your primary color */
  --primary-blue: #18345c; /* Your secondary color */
  --primary-white: #fdfdfa; /* Your background color */
}
```

### Add Content:

- Edit `scripts/initDb.js` for sample data
- Update component text directly
- Add new questions via database

## 📱 Mobile Responsive

The application is fully responsive and works on:

- Desktop computers (recommended for admin)
- Tablets (good for registration)
- Mobile phones (basic viewing)

## 🖥️ Projection Setup

For quiz display:

1. Connect computer to projector
2. Open `/quiz` in browser
3. Press F11 for fullscreen
4. Quiz interface hides browser UI automatically

## ⚠️ Important Notes

- **Internet**: Not required after setup
- **Browser**: Chrome, Firefox, Safari, Edge supported
- **Performance**: Optimized for local use
- **Security**: Demo-level authentication only

## 🆘 Troubleshooting

**Database errors?**

```bash
rm data/quiz.db
node scripts/initDb.js
```

**Login not working?**

- Clear browser cache/localStorage
- Use exact credentials: admin/admin123

**Images not showing?**

- Check file names match exactly
- Ensure images are in `public/assets/`
- Use supported formats: PNG, JPG

**Port 3000 in use?**

```bash
npm run dev -- -p 3001
```

## 📞 Need Help?

1. Check console errors (F12 in browser)
2. Verify all files are in place
3. Ensure Node.js version 16+
4. Review README.md for detailed documentation

---

**You're ready to go! 🎉**

Access your application at http://localhost:3001 (or check your terminal for the actual port) and start the quiz!
