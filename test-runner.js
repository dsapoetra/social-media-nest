#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🧪 Social Media App Test Runner');
console.log('================================\n');

// Check if we're in the right directory
if (!fs.existsSync('package.json')) {
  console.error('❌ Error: package.json not found. Please run this from the project root.');
  process.exit(1);
}

// Check if node_modules exists
if (!fs.existsSync('node_modules')) {
  console.log('📦 Installing dependencies...');
  try {
    execSync('npm install', { stdio: 'inherit' });
    console.log('✅ Dependencies installed successfully\n');
  } catch (error) {
    console.error('❌ Failed to install dependencies:', error.message);
    process.exit(1);
  }
}

// List all test files
console.log('📋 Test Files Found:');
const testFiles = [
  'src/app.service.spec.ts',
  'src/app.controller.spec.ts',
  'src/users/users.service.spec.ts',
  'src/status/status.service.spec.ts',
  'src/status/status.controller.spec.ts',
  'src/auth/auth.controller.spec.ts',
  'src/auth/jwt-auth.guard.spec.ts',
  'src/auth/dto/signup.dto.spec.ts',
  'src/auth/dto/login.dto.spec.ts'
];

testFiles.forEach(file => {
  if (fs.existsSync(file)) {
    console.log(`  ✅ ${file}`);
  } else {
    console.log(`  ❌ ${file} (missing)`);
  }
});

console.log('\n🚀 Running Tests...');
console.log('==================\n');

try {
  // Run tests with coverage
  execSync('npm run test:cov', { 
    stdio: 'inherit',
    cwd: process.cwd()
  });
  
  console.log('\n✅ All tests passed!');
  console.log('📊 Coverage report generated in ./coverage/');
  
} catch (error) {
  console.error('\n❌ Tests failed:', error.message);
  console.log('\n🔧 Troubleshooting:');
  console.log('1. Make sure all dependencies are installed: npm install');
  console.log('2. Check that TypeScript compilation works: npm run build');
  console.log('3. Verify Jest configuration in package.json');
  process.exit(1);
}
