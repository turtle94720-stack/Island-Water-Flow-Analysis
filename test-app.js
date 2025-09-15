// Simple test script to verify the application
const axios = require('axios');

const API_BASE_URL = 'http://localhost:5000/api';

async function testApplication() {
  console.log('🧪 Testing Island Water Flow Analysis Application...\n');

  try {
    // Test health endpoint
    console.log('1. Testing health endpoint...');
    const healthResponse = await axios.get(`${API_BASE_URL}/health`);
    console.log('✅ Health check passed:', healthResponse.data);

    // Test scenarios endpoint
    console.log('\n2. Testing scenarios endpoint...');
    const scenariosResponse = await axios.get(`${API_BASE_URL}/scenarios`);
    console.log('✅ Scenarios loaded:', scenariosResponse.data);

    // Test analysis for each scenario
    console.log('\n3. Testing analysis for each scenario...');
    for (const scenario of scenariosResponse.data) {
      console.log(`\n   Analyzing ${scenario}...`);
      const analysisResponse = await axios.get(`${API_BASE_URL}/analyze/${encodeURIComponent(scenario)}`);
      const result = analysisResponse.data;
      
      console.log(`   ✅ ${scenario}:`);
      console.log(`      - Qualifying cells: ${result.count}`);
      console.log(`      - Total cells: ${result.totalCells}`);
      console.log(`      - Grid size: ${result.gridSize.rows}×${result.gridSize.cols}`);
      console.log(`      - Coverage: ${((result.count / result.totalCells) * 100).toFixed(1)}%`);
      
      if (result.coordinates.length > 0) {
        console.log(`      - Sample coordinates: ${result.coordinates.slice(0, 3).map(c => `(${c.row},${c.col})`).join(', ')}${result.coordinates.length > 3 ? '...' : ''}`);
      }
    }

    console.log('\n🎉 All tests passed! The application is working correctly.');
    console.log('\n📱 You can now access the frontend at: http://localhost:3000');
    console.log('🔧 Backend API is running at: http://localhost:5000');

  } catch (error) {
    console.error('❌ Test failed:', error.message);
    if (error.response) {
      console.error('   Response status:', error.response.status);
      console.error('   Response data:', error.response.data);
    }
    console.log('\n💡 Make sure both servers are running:');
    console.log('   - Backend: npm start (in root directory)');
    console.log('   - Frontend: cd client && npm start');
  }
}

// Run the test
testApplication();

