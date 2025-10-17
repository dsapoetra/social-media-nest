const { execSync } = require('child_process');

try {
  console.log('Running tests...');
  const result = execSync('npm test', { 
    cwd: process.cwd(), 
    stdio: 'inherit',
    encoding: 'utf8'
  });
  console.log('Tests completed successfully');
} catch (error) {
  console.error('Test execution failed:', error.message);
  process.exit(1);
}
