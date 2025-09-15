const express = require('express');
const cors = require('cors');
const { google } = require('googleapis');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Google Sheets configuration
const SPREADSHEET_ID = '1quE4D14wQpBXPlXRKXVEeb3nH84Phq6Yqq';
const SCOPES = ['https://www.googleapis.com/auth/spreadsheets.readonly'];

// Initialize Google Sheets API
let sheets;

async function initializeGoogleSheets() {
  try {
    // For public sheets, we can use API key or service account
    // Since this is a public sheet, we'll use a simple approach
    const auth = new google.auth.GoogleAuth({
      keyFile: process.env.GOOGLE_APPLICATION_CREDENTIALS || './service-account-key.json',
      scopes: SCOPES,
    });

    const authClient = await auth.getClient();
    sheets = google.sheets({ version: 'v4', auth: authClient });
    
    console.log('Google Sheets API initialized successfully');
  } catch (error) {
    console.error('Error initializing Google Sheets API:', error);
    // Fallback: we'll create mock data for development
    console.log('Using mock data for development');
  }
}

// Water flow analysis algorithm
function analyzeWaterFlow(grid) {
  if (!grid || grid.length === 0 || grid[0].length === 0) {
    return { count: 0, coordinates: [] };
  }

  const rows = grid.length;
  const cols = grid[0].length;
  
  // Convert string values to numbers
  const numericGrid = grid.map(row => 
    row.map(cell => parseFloat(cell) || 0)
  );

  // Arrays to track reachability from each ocean
  const nwReachable = Array.from({ length: rows }, () => Array(cols).fill(false));
  const seReachable = Array.from({ length: rows }, () => Array(cols).fill(false));

  // DFS function to find reachable cells
  function dfs(r, c, reachable, visited) {
    if (r < 0 || r >= rows || c < 0 || c >= cols || visited[r][c]) {
      return;
    }
    
    visited[r][c] = true;
    reachable[r][c] = true;

    const directions = [[0, 1], [1, 0], [0, -1], [-1, 0]]; // right, down, left, up
    
    for (const [dr, dc] of directions) {
      const nr = r + dr;
      const nc = c + dc;
      
      if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && !visited[nr][nc]) {
        // Water can flow if destination is lower or equal elevation
        if (numericGrid[nr][nc] <= numericGrid[r][c]) {
          dfs(nr, nc, reachable, visited);
        }
      }
    }
  }

  // Find cells reachable from northwest edge
  const nwVisited = Array.from({ length: rows }, () => Array(cols).fill(false));
  for (let r = 0; r < rows; r++) {
    if (!nwVisited[r][0]) {
      dfs(r, 0, nwReachable, nwVisited);
    }
  }
  for (let c = 0; c < cols; c++) {
    if (!nwVisited[0][c]) {
      dfs(0, c, nwReachable, nwVisited);
    }
  }

  // Find cells reachable from southeast edge
  const seVisited = Array.from({ length: rows }, () => Array(cols).fill(false));
  for (let r = 0; r < rows; r++) {
    if (!seVisited[r][cols - 1]) {
      dfs(r, cols - 1, seReachable, seVisited);
    }
  }
  for (let c = 0; c < cols; c++) {
    if (!seVisited[rows - 1][c]) {
      dfs(rows - 1, c, seReachable, seVisited);
    }
  }

  // Find cells reachable from both oceans
  const coordinates = [];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (nwReachable[r][c] && seReachable[r][c]) {
        coordinates.push({ row: r, col: c, elevation: numericGrid[r][c] });
      }
    }
  }

  return {
    count: coordinates.length,
    coordinates,
    gridSize: { rows, cols },
    totalCells: rows * cols
  };
}

// Mock data for development (when Google Sheets API is not available)
const mockScenarios = {
  'Scenario 1': [
    ['1', '2', '3', '4'],
    ['2', '3', '4', '5'],
    ['3', '4', '5', '6'],
    ['4', '5', '6', '7']
  ],
  'Scenario 2': [
    ['5', '4', '3', '2'],
    ['4', '3', '2', '1'],
    ['3', '2', '1', '0'],
    ['2', '1', '0', '1']
  ],
  'Scenario 3': [
    ['2', '1', '2', '1'],
    ['1', '2', '1', '2'],
    ['2', '1', '2', '1'],
    ['1', '2', '1', '2']
  ]
};

// API Routes
app.get('/api/scenarios', async (req, res) => {
  try {
    if (sheets) {
      // Get list of sheets/tabs
      const response = await sheets.spreadsheets.get({
        spreadsheetId: SPREADSHEET_ID,
      });
      
      const scenarioNames = response.data.sheets.map(sheet => sheet.properties.title);
      res.json(scenarioNames);
    } else {
      // Return mock scenarios
      res.json(Object.keys(mockScenarios));
    }
  } catch (error) {
    console.error('Error fetching scenarios:', error);
    // Fallback to mock data
    res.json(Object.keys(mockScenarios));
  }
});

app.get('/api/analyze/:scenario', async (req, res) => {
  try {
    const { scenario } = req.params;
    let gridData;

    if (sheets) {
      // Fetch data from Google Sheets
      const response = await sheets.spreadsheets.values.get({
        spreadsheetId: SPREADSHEET_ID,
        range: `${scenario}!A:Z`, // Adjust range as needed
      });
      
      gridData = response.data.values;
    } else {
      // Use mock data
      gridData = mockScenarios[scenario];
    }

    if (!gridData) {
      return res.status(404).json({ error: 'Scenario not found' });
    }

    const result = analyzeWaterFlow(gridData);
    res.json({
      scenario,
      ...result,
      timestamp: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error analyzing scenario:', error);
    res.status(500).json({ error: 'Failed to analyze scenario' });
  }
});

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', timestamp: new Date().toISOString() });
});

// Initialize and start server
async function startServer() {
  await initializeGoogleSheets();
  
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
    console.log(`Health check: http://localhost:${PORT}/api/health`);
  });
}

startServer().catch(console.error);

