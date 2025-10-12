# Gemini AI Integration Setup Guide

This guide will help you set up the Gemini AI Chat Bot integration in your Productivity App.

## 🚀 Getting Started with Gemini API

### 1. Get Your Gemini API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Sign in with your Google account
3. Click "Create API Key"
4. Copy the generated API key

### 2. Configure Environment Variables

#### Backend (.env file)
Add the following to your `server/.env` file:

```env
# Existing variables...
MONGO_URI=mongodb+srv://username:password@cluster.mongodb.net/database
JWT_SECRET=your-super-secret-jwt-key-here
CLIENT_ORIGIN=http://localhost:5173
PORT=5001

# Gemini AI Configuration
GEMINI_API_KEY=your-gemini-api-key-here
```

#### Frontend (.env file)
Add the following to your `client/.env` file:

```env
# API Configuration
VITE_API_URL=http://localhost:5001
VITE_SOCKET_URL=http://localhost:5001
```

### 3. Install Dependencies

The required dependencies are already installed:
- Backend: `@google/generative-ai`
- Frontend: `@google/generative-ai`

## 🤖 Features

### Chat Bot Capabilities
- **General Productivity Advice**: Ask questions about time management, organization, and productivity
- **Task Management Help**: Get suggestions for organizing and prioritizing tasks
- **Goal Setting Guidance**: Receive advice on setting and achieving goals
- **Time Management Tips**: Learn effective time management strategies
- **Meeting Planning**: Get help with scheduling and organizing meetings
- **Reminder Suggestions**: Receive ideas for setting up effective reminders

### Quick Actions
- **Get Insights**: Click the "Insights" button for personalized productivity tips
- **Task Ideas**: Click "Task Ideas" to generate task suggestions for specific goals
- **Clear Chat**: Reset the conversation at any time

## 🎯 Usage

### Accessing the Chat Bot

1. **Floating Button**: Click the chat button in the bottom-right corner
2. **Full Page**: Navigate to "AI Assistant" in the sidebar
3. **Quick Actions**: Use the insight and task suggestion buttons

### Example Prompts

Try these example prompts to get started:

```
"How can I better organize my daily tasks?"
"What are some effective time management techniques?"
"Help me break down my goal of learning a new skill"
"What's the best way to prioritize my tasks?"
"How can I improve my focus during work?"
"Suggest some meeting agenda templates"
```

## 🔧 API Endpoints

The following endpoints are available:

### POST `/api/chat/message`
Send a message to the AI assistant.

**Request Body:**
```json
{
  "message": "Your question here",
  "context": "Optional context about the user"
}
```

**Response:**
```json
{
  "success": true,
  "message": "AI response text",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### GET `/api/chat/insights`
Get personalized productivity insights.

**Response:**
```json
{
  "success": true,
  "insights": "AI-generated insights text",
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

### POST `/api/chat/task-suggestions`
Generate task suggestions for a specific goal.

**Request Body:**
```json
{
  "goal": "Learn React",
  "timeframe": "3 months",
  "priority": "high"
}
```

**Response:**
```json
{
  "success": true,
  "suggestions": [
    {
      "title": "Set up development environment",
      "description": "Install Node.js, VS Code, and create first React project",
      "estimatedTime": "2 hours",
      "priority": "high",
      "category": "Setup"
    }
  ],
  "timestamp": "2024-01-01T00:00:00.000Z"
}
```

## 🛠️ Customization

### Modifying the AI Personality

Edit the `systemPrompt` in `server/controllers/chatController.js`:

```javascript
const systemPrompt = `You are an AI assistant for a productivity management app. 
Help users with:
- Task management and organization
- Goal setting and tracking
- Time management advice
- Productivity tips and strategies
- Meeting planning and scheduling
- Reminder suggestions
- General productivity questions

Be helpful, concise, and focus on productivity-related advice.`;
```

### Adding New Features

1. **New API Endpoints**: Add new functions in `chatController.js`
2. **New Routes**: Add routes in `chatRoutes.js`
3. **UI Components**: Create new components in the `client/src/components/` directory

## 🚨 Troubleshooting

### Common Issues

1. **API Key Not Working**
   - Verify the API key is correct
   - Check if the key has proper permissions
   - Ensure the key is in the `.env` file

2. **CORS Errors**
   - Make sure the frontend URL is in the CORS configuration
   - Check if the API URL is correct

3. **Rate Limiting**
   - Gemini API has rate limits
   - Implement proper error handling for rate limit responses

4. **Network Errors**
   - Check your internet connection
   - Verify the API endpoints are accessible

### Debug Mode

Enable debug mode by setting `NODE_ENV=development` in your `.env` file to see detailed error messages.

## 📚 Additional Resources

- [Google AI Studio](https://makersuite.google.com/)
- [Gemini API Documentation](https://ai.google.dev/docs)
- [Google Generative AI SDK](https://www.npmjs.com/package/@google/generative-ai)

## 🔒 Security Notes

- Never commit your API keys to version control
- Use environment variables for all sensitive data
- Implement proper error handling to avoid exposing sensitive information
- Consider implementing rate limiting for production use

---

**Happy Chatting! 🤖✨**
