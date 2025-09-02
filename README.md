Access the website through https://ai-powered-mood-jour-r17i.bolt.host/

# AI-Powered Mood Journal

A beautiful, modern mood tracking application with AI-powered sentiment analysis.

## Features

- 🔐 User authentication with guest mode
- 📝 Journal entry creation and management
- 🤖 AI-powered emotion analysis using sentiment detection
- 📊 Interactive mood charts and analytics
- 📱 Fully responsive design
- 💾 Local data persistence
- 🎨 Beautiful, calming interface

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Charts**: Chart.js + React Chart.js 2
- **Icons**: Lucide React
- **AI**: Sentiment analysis (simulated Hugging Face API)
- **Date Handling**: date-fns

## Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn

### Installation

1. Clone or extract the project files
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start the development server:
   ```bash
   npm run dev
   ```

4. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/          # React components
│   ├── Auth/           # Authentication components
│   ├── Dashboard/      # Dashboard and analytics
│   └── Journal/        # Journal entry components
├── contexts/           # React context providers
├── services/           # API services
├── types/              # TypeScript type definitions
├── utils/              # Helper functions
└── App.tsx            # Main application component
```

## Features Overview

### Authentication
- Email/password registration and login
- Guest mode for quick access
- Secure user session management

### Journal Entries
- Rich text journal entry creation
- AI-powered mood analysis
- Entry editing and deletion
- Chronological entry display

### Analytics
- 7-day mood trend visualization
- Emotion distribution charts
- Weekly statistics
- Color-coded mood indicators

### AI Integration
- Automatic sentiment analysis of journal entries
- Emotion scoring (happy, sad, calm percentages)
- Dominant emotion detection
- Overall mood calculation

## Customization

### Adding Real AI Integration

To integrate with the actual Hugging Face API:

1. Sign up for a free Hugging Face account
2. Get your API token
3. Update `src/services/sentimentService.ts` to use the real API
4. Uncomment the `analyzeSentimentWithAPI` function

### Styling

The app uses Tailwind CSS for styling. You can customize:
- Colors in `tailwind.config.js`
- Component styles in individual component files
- Global styles in `src/index.css`

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request





## Support

For questions or support, please open an issue in the repository.
