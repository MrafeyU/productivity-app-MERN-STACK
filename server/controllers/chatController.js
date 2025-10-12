/**
 * Chat Controller
 * Handles AI chat functionality using Google Gemini API
 */

import { GoogleGenerativeAI } from '@google/generative-ai';

// Initialize Gemini AI
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

/**
 * Send message to Gemini AI and get response
 */
export const sendMessage = async (req, res) => {
  try {
    const { message, context } = req.body;
    const userId = req.userId;

    if (!message) {
      return res.status(400).json({ message: "Message is required" });
    }

    // Check if Gemini API key is valid
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your-gemini-api-key-here') {
      // Return mock response for testing
      const mockResponses = [
        "I'd be happy to help you with productivity! However, I need a valid Gemini API key to provide AI-powered responses. Please set up your API key in the .env file.",
        "To get the full AI experience, please configure your Gemini API key. For now, I can suggest: break your tasks into smaller chunks and prioritize them by importance and urgency.",
        "I'm ready to help with productivity tips! Set up your Gemini API key to unlock my full potential. In the meantime, try the Pomodoro Technique for better focus.",
        "Welcome! I'm your productivity assistant. To provide personalized AI responses, please add your Gemini API key to the server configuration.",
        "I can help you with task management, goal setting, and productivity strategies! Configure your Gemini API key to get started with AI-powered assistance."
      ];
      
      const randomResponse = mockResponses[Math.floor(Math.random() * mockResponses.length)];
      
      return res.json({
        success: true,
        message: randomResponse,
        timestamp: new Date().toISOString()
      });
    }

    // Get the Gemini model
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });

    // Create context-aware prompt for productivity app
    const systemPrompt = `You are an AI assistant for a productivity management app. Help users with:
    - Task management and organization
    - Goal setting and tracking
    - Time management advice
    - Productivity tips and strategies
    - Meeting planning and scheduling
    - Reminder suggestions
    - General productivity questions

    User Context: ${context || 'No specific context provided'}
    
    Be helpful, concise, and focus on productivity-related advice. If the question is not related to productivity, politely redirect to productivity topics.`;

    const prompt = `${systemPrompt}\n\nUser: ${message}`;

    // Generate response
    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Save chat history (optional - you can implement this later)
    // await saveChatMessage(userId, message, text);

    res.json({
      success: true,
      message: text,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Gemini API Error:', error);
    
    // If it's an API key error, provide helpful message
    if (error.message && error.message.includes('API key not valid')) {
      return res.json({
        success: true,
        message: "I'm having trouble with my AI configuration. Please check that your Gemini API key is valid and properly set in the environment variables. You can get a free API key from Google AI Studio.",
        timestamp: new Date().toISOString()
      });
    }
    
    res.status(500).json({ 
      message: "Failed to process message",
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Get productivity insights based on user data
 */
export const getProductivityInsights = async (req, res) => {
  try {
    const userId = req.userId;
    
    // Check if Gemini API key is valid
    if (!process.env.GEMINI_API_KEY || process.env.GEMINI_API_KEY === 'your-gemini-api-key-here') {
      // Return mock insights
      const mockInsights = `Here are some productivity insights for you:

1. **Time Blocking**: Allocate specific time slots for different types of tasks to maintain focus and avoid context switching.

2. **The 2-Minute Rule**: If a task takes less than 2 minutes, do it immediately rather than adding it to your to-do list.

3. **Eat the Frog**: Tackle your most challenging or important task first thing in the morning when your energy is highest.

4. **Digital Minimalism**: Limit notifications and use apps that support your goals rather than distract from them.

5. **Weekly Review**: Spend 30 minutes each week reviewing accomplishments and planning the next week's priorities.

*Note: Configure your Gemini API key for personalized AI-generated insights.*`;

      return res.json({
        success: true,
        insights: mockInsights,
        timestamp: new Date().toISOString()
      });
    }
    
    // This would typically fetch user's tasks, goals, etc.
    // For now, we'll provide general insights
    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `Based on productivity best practices, provide 3-5 actionable insights for improving productivity. Focus on:
    - Time management techniques
    - Task prioritization strategies
    - Goal achievement methods
    - Work-life balance tips
    - Digital organization tools
    
    Keep each insight concise and actionable.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    res.json({
      success: true,
      insights: text,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Gemini API Error:', error);
    
    // If it's an API key error, provide helpful message
    if (error.message && error.message.includes('API key not valid')) {
      return res.json({
        success: true,
        insights: "I'm having trouble with my AI configuration. Please check that your Gemini API key is valid and properly set in the environment variables. You can get a free API key from Google AI Studio.",
        timestamp: new Date().toISOString()
      });
    }
    
    res.status(500).json({ 
      message: "Failed to generate insights",
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};

/**
 * Generate task suggestions based on user input
 */
export const generateTaskSuggestions = async (req, res) => {
  try {
    const { goal, timeframe, priority } = req.body;
    
    if (!goal) {
      return res.status(400).json({ message: "Goal is required" });
    }

    const model = genAI.getGenerativeModel({ model: "gemini-pro" });
    
    const prompt = `Based on the goal "${goal}" with timeframe "${timeframe || 'flexible'}" and priority "${priority || 'medium'}", suggest 5-7 specific, actionable tasks that would help achieve this goal. 
    
    Format the response as a JSON array of task objects with this structure:
    [
      {
        "title": "Task title",
        "description": "Brief description",
        "estimatedTime": "Time estimate",
        "priority": "high/medium/low",
        "category": "Category name"
      }
    ]
    
    Make the tasks specific, measurable, and realistic.`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = response.text();

    // Try to parse JSON response
    let suggestions;
    try {
      suggestions = JSON.parse(text);
    } catch (parseError) {
      // If JSON parsing fails, return the raw text
      suggestions = text;
    }

    res.json({
      success: true,
      suggestions,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Gemini API Error:', error);
    res.status(500).json({ 
      message: "Failed to generate task suggestions",
      error: process.env.NODE_ENV === 'development' ? error.message : 'Internal server error'
    });
  }
};
