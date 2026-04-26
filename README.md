# 🚀 PitchCraft - AI Startup Pitch Generator

**PitchCraft** is an AI-powered startup pitch generator that helps aspiring founders create professional pitches in minutes. Built with React, Firebase, and OpenAI.

## ✨ Features

- 🎯 **AI-Powered Pitch Generation** - Generate creative startup names, taglines, and elevator pitches
- 🧩 **Comprehensive Pitch Content** - Problem/solution statements, target audience, and unique value propositions
- 💬 **Landing Page Copy** - Generate hero sections, features, and call-to-action text
- 🎨 **Design Suggestions** - Color palette and logo concept recommendations
- 📱 **Modern UI** - Beautiful, responsive interface built with Ant Design
- 🔐 **Secure Authentication** - Firebase Auth for user management
- 💾 **Save & Manage** - Store and organize your pitches in a personal dashboard
- ✏️ **Edit & Customize** - Modify generated content to fit your needs

## 🛠 Tech Stack

- **Frontend**: React 19 + Vite
- **UI Library**: Ant Design
- **Backend**: Firebase (Auth + Firestore)
- **AI**: OpenAI GPT-4
- **Storage**: Firebase Storage
- **Routing**: React Router DOM

## 🚀 Quick Start

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd hackathon
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Setup

1. Copy the environment template:
```bash
cp env.example .env
```

2. Fill in your API keys in `.env`:

```env
# Firebase Configuration
VITE_FIREBASE_API_KEY=your_firebase_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id

# OpenAI Configuration
VITE_OPENAI_API_KEY=your_openai_api_key
```

### 4. Firebase Setup

1. Go to [Firebase Console](https://console.firebase.google.com/)
2. Create a new project
3. Enable Authentication (Email/Password)
4. Create a Firestore database
5. Copy your Firebase config to `.env`

### 5. OpenAI Setup

1. Go to [OpenAI Platform](https://platform.openai.com/)
2. Create an API key
3. Copy the key to your `.env` file

### 6. Run the Application

```bash
npm run dev
```

Visit `http://localhost:5173` to see your app!

## 📱 How to Use

1. **Register/Login** - Create an account or sign in
2. **Create Pitch** - Click "Create New Pitch" and describe your startup idea
3. **Generate** - AI will create a comprehensive pitch for you
4. **Review & Edit** - Customize the generated content
5. **Save** - Store your pitch in your dashboard
6. **Export** - Share or export your pitch

## 🎯 Example Usage

**Input**: "I want to build an app that connects students with mentors"

**AI Output**:
- **Startup Name**: MentorMate
- **Tagline**: "Guidance Meets Growth"
- **Elevator Pitch**: "A platform connecting learners with industry mentors"
- **Problem**: Students lack access to industry guidance
- **Solution**: Direct connection with experienced professionals
- **Target Audience**: Students and young professionals
- **Landing Page Copy**: Complete hero section and features

## 🔧 Development

### Project Structure

```
src/
├── components/          # React components
│   ├── Navbar.jsx      # Navigation bar
│   ├── Login.jsx       # Login page
│   ├── Register.jsx    # Registration page
│   ├── Dashboard.jsx   # Main dashboard
│   ├── CreatePitch.jsx # Pitch creation form
│   └── PitchResult.jsx # Pitch display & editing
├── contexts/           # React contexts
│   └── AuthContext.jsx # Authentication context
├── services/          # API services
│   ├── openaiService.js # OpenAI integration
│   └── pitchService.js # Firestore operations
└── config/            # Configuration
    └── firebase/      # Firebase setup
```

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 🌟 Features in Detail

### AI Pitch Generation
- **Creative Names**: Generate unique startup names
- **Compelling Taglines**: Create memorable taglines
- **Elevator Pitches**: 2-3 line summaries
- **Problem/Solution**: Clear problem identification and solution
- **Target Audience**: Define your ideal customers
- **Value Proposition**: What makes you unique

### Landing Page Content
- **Hero Section**: Main headline and subtitle
- **Features**: Key product features
- **Call-to-Action**: Compelling CTA text
- **Design Suggestions**: Color palettes and logo concepts

### User Management
- **Secure Authentication**: Firebase Auth
- **Personal Dashboard**: View all your pitches
- **Save & Organize**: Store pitches with metadata
- **Edit & Customize**: Modify generated content
- **Export Options**: Share your pitches

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repo to Vercel
3. Add environment variables in Vercel dashboard
4. Deploy!

### Firebase Hosting

```bash
npm run build
firebase deploy
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

If you encounter any issues:

1. Check the console for errors
2. Verify your environment variables
3. Ensure Firebase and OpenAI APIs are properly configured
4. Check the network tab for API calls

## 🎉 Acknowledgments

- **OpenAI** for powerful text generation
- **Firebase** for backend services
- **Ant Design** for beautiful UI components
- **React** for the amazing framework

---

**Built with ❤️ for aspiring entrepreneurs**

*"PitchCraft sirf ek app nahi — yeh ek startup accelerator hai 💫"*