#!/usr/bin/env node

/**
 * Gemini API Setup Script
 * Helps configure the Gemini API key for the productivity app
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

console.log('🤖 Gemini AI Setup for Productivity App\n');

const envPath = path.join(__dirname, 'server', '.env');

// Check if .env file exists
if (!fs.existsSync(envPath)) {
  console.log('❌ .env file not found in server directory');
  console.log('Please create a .env file with the following content:');
  console.log(`
MONGO_URI=your-mongodb-connection-string
JWT_SECRET=your-jwt-secret
CLIENT_ORIGIN=http://localhost:5173
PORT=5001
GEMINI_API_KEY=your-gemini-api-key-here
  `);
  process.exit(1);
}

// Read current .env file
const envContent = fs.readFileSync(envPath, 'utf8');

// Check if GEMINI_API_KEY is already set
if (envContent.includes('GEMINI_API_KEY=') && !envContent.includes('GEMINI_API_KEY=your-gemini-api-key-here')) {
  console.log('✅ GEMINI_API_KEY is already configured in .env file');
  console.log('Current key:', envContent.match(/GEMINI_API_KEY=(.+)/)?.[1]?.substring(0, 10) + '...');
} else {
  console.log('⚠️  GEMINI_API_KEY needs to be configured');
  console.log('\n📋 To get your Gemini API key:');
  console.log('1. Visit: https://makersuite.google.com/app/apikey');
  console.log('2. Sign in with your Google account');
  console.log('3. Click "Create API Key"');
  console.log('4. Copy the generated API key');
  console.log('5. Replace "your-gemini-api-key-here" in server/.env with your actual API key');
}

console.log('\n🚀 Once configured, restart your server with:');
console.log('cd server && npm run dev');
console.log('\n💡 The chat bot will work with mock responses until you configure a valid API key!');
