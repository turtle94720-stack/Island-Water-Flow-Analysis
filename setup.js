#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Island Water Flow Analysis Application...\n');

// Check if Node.js is installed
try {
  const nodeVersion = execSync('node --version', { encoding: 'utf8' }).trim();
  console.log(`✅ Node.js version: ${nodeVersion}`);
} catch (error) {
  console.error('❌ Node.js is not installed. Please install Node.js first.');
  process.exit(1);
}

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
try {
  execSync('npm install', { stdio: 'inherit' });
  console.log('✅ Backend dependencies installed');
} catch (error) {
  console.error('❌ Failed to install backend dependencies');
  process.exit(1);
}

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
try {
  execSync('cd client && npm install', { stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed');
} catch (error) {
  console.error('❌ Failed to install frontend dependencies');
  process.exit(1);
}

// Create environment file if it doesn't exist
const envPath = '.env';
if (!fs.existsSync(envPath)) {
  console.log('\n⚙️  Creating environment configuration...');
  const envContent = `# Google Sheets API Configuration
GOOGLE_APPLICATION_CREDENTIALS=./service-account-key.json

# Server Configuration
PORT=5000

# Google Sheets ID (public sheet)
SPREADSHEET_ID=1quE4D14wQpBXPlXRKXVEeb3nH84Phq6Yqq
`;
  fs.writeFileSync(envPath, envContent);
  console.log('✅ Environment file created (.env)');
}

// Create client environment file
const clientEnvPath = 'client/.env';
if (!fs.existsSync(clientEnvPath)) {
  console.log('\n⚙️  Creating client environment configuration...');
  const clientEnvContent = `REACT_APP_API_URL=http://localhost:5000/api
`;
  fs.writeFileSync(clientEnvPath, clientEnvContent);
  console.log('✅ Client environment file created (client/.env)');
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. For Google Sheets integration (optional):');
console.log('   - Go to Google Cloud Console');
console.log('   - Create a project and enable Google Sheets API');
console.log('   - Create service account credentials');
console.log('   - Download the JSON key file as "service-account-key.json"');
console.log('   - Share your Google Sheet with the service account email');
console.log('\n2. Start the application:');
console.log('   - Development mode: npm run dev');
console.log('   - Or separately:');
console.log('     * Backend: npm start');
console.log('     * Frontend: cd client && npm start');
console.log('\n3. Access the application:');
console.log('   - Frontend: http://localhost:3000');
console.log('   - Backend API: http://localhost:5000');
console.log('\n4. Test the application:');
console.log('   - Run: node test-app.js');
console.log('\n📚 For more information, see README.md');

