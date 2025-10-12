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
