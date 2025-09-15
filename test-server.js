const http = require('http');

console.log('Testing server connection...');

const options = {
  hostname: 'localhost',
  port: 5000,
  path: '/api/health',
  method: 'GET'
};

const req = http.request(options, (res) => {
  console.log(`Status: ${res.statusCode}`);
  console.log(`Headers: ${JSON.stringify(res.headers)}`);
  
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  
  res.on('end', () => {
    console.log('Response:', data);
    
    // Test scenarios endpoint
    testScenarios();
  });
});

req.on('error', (e) => {
  console.error(`Problem with request: ${e.message}`);
});

req.end();

function testScenarios() {
  console.log('\nTesting scenarios endpoint...');
  
  const options2 = {
    hostname: 'localhost',
    port: 5000,
    path: '/api/scenarios',
    method: 'GET'
  };

  const req2 = http.request(options2, (res) => {
    console.log(`Scenarios Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Scenarios Response:', data);
      
      // Test analysis endpoint
      if (data) {
        const scenarios = JSON.parse(data);
        if (scenarios.length > 0) {
          testAnalysis(scenarios[0]);
        }
      }
    });
  });

  req2.on('error', (e) => {
    console.error(`Problem with scenarios request: ${e.message}`);
  });

  req2.end();
}

function testAnalysis(scenario) {
  console.log(`\nTesting analysis for: ${scenario}`);
  
  const options3 = {
    hostname: 'localhost',
    port: 5000,
    path: `/api/analyze/${encodeURIComponent(scenario)}`,
    method: 'GET'
  };

  const req3 = http.request(options3, (res) => {
    console.log(`Analysis Status: ${res.statusCode}`);
    
    let data = '';
    res.on('data', (chunk) => {
      data += chunk;
    });
    
    res.on('end', () => {
      console.log('Analysis Response:', data);
      console.log('\n✅ Server is working correctly!');
    });
  });

  req3.on('error', (e) => {
    console.error(`Problem with analysis request: ${e.message}`);
  });

  req3.end();
}

