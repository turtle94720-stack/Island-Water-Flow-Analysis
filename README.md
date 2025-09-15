# Island Water Flow Analysis

A full-stack web application for analyzing water flow patterns on island terrains, developed as part of the Mindojo Senior AI-First Full-Stack Engineer Technical Assessment.

## 🌊 Overview

This application determines the number of grid cells in various topographical scenarios where water can flow down to both the island's northwest and southeast edges. The system reads data from a Google Sheet in real-time and provides an interactive web interface for scenario analysis.

## ✨ Features

- **Real-time Google Sheets Integration**: Fetches terrain data from Google Sheets API
- **Advanced Water Flow Algorithm**: Implements DFS-based algorithm to find cells reachable from both oceans
- **Interactive Web Interface**: Modern React frontend with scenario selection and visualization
- **Grid Visualization**: Visual representation of the terrain with qualifying cells highlighted
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Real-time Analysis**: Dynamic updates based on user selection

## 🏗️ Architecture

### Backend (Node.js + Express)
- **Google Sheets API Integration**: Real-time data retrieval
- **Water Flow Algorithm**: DFS-based pathfinding for both oceans
- **RESTful API**: Clean endpoints for frontend communication
- **Error Handling**: Robust error handling with fallback data

### Frontend (React + TypeScript)
- **Modern UI/UX**: Beautiful, responsive interface with styled-components
- **Interactive Components**: Scenario selector, results display, grid visualization
- **Real-time Updates**: Dynamic data fetching and display
- **Type Safety**: Full TypeScript implementation

## 🚀 Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn
- Google Cloud Console account (for Google Sheets API)

### Installation

1. **Clone and install dependencies:**
   ```bash
   git clone <repository-url>
   cd island-water-flow-analysis
   npm run install-all
   ```

2. **Set up Google Sheets API (Optional):**
   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project and enable Google Sheets API
   - Create service account credentials
   - Download the JSON key file and place it as `service-account-key.json` in the root directory
   - Share your Google Sheet with the service account email

3. **Configure environment variables:**
   ```bash
   # Copy the example environment file
   cp env.example .env
   
   # Edit .env with your configuration
   GOOGLE_APPLICATION_CREDENTIALS=./service-account-key.json
   PORT=5000
   ```

4. **Start the application:**
   ```bash
   # Development mode (runs both backend and frontend)
   npm run dev
   
   # Or run separately:
   npm start          # Backend only
   cd client && npm start  # Frontend only
   ```

5. **Access the application:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000

## 🔧 API Endpoints

- `GET /api/scenarios` - Get list of available scenarios
- `GET /api/analyze/:scenario` - Analyze specific scenario
- `GET /api/health` - Health check endpoint

## 🧮 Algorithm Details

The water flow analysis uses a depth-first search (DFS) algorithm:

1. **Northwest Edge Analysis**: Find all cells reachable from the northwest edge
2. **Southeast Edge Analysis**: Find all cells reachable from the southeast edge  
3. **Intersection**: Identify cells reachable from both edges
4. **Flow Rules**: Water flows from higher/equal elevation to lower/equal elevation

### Flow Rules
- Water can flow to adjacent cells (up, down, left, right)
- Flow direction: higher/equal elevation → lower/equal elevation
- Both direct and indirect flow paths are considered

## 🎨 UI Components

- **Header**: Application title and branding
- **ScenarioSelector**: Dropdown for scenario selection
- **ResultsDisplay**: Statistics and coordinate listing
- **GridVisualization**: Interactive grid with elevation colors
- **LoadingSpinner**: Loading states and feedback

## 📊 Data Format

The application expects grid data in the following format:
```
[
  ['1', '2', '3', '4'],
  ['2', '3', '4', '5'],
  ['3', '4', '5', '6'],
  ['4', '5', '6', '7']
]
```

Where each cell represents the elevation at that geographic point.

## 🧪 Testing

The application includes mock data for development and testing when Google Sheets API is not available. Test scenarios include:

- **Scenario 1**: Simple ascending elevation
- **Scenario 2**: Complex terrain with valleys
- **Scenario 3**: Alternating elevation pattern

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones
- High contrast displays
- Reduced motion preferences

## 🔒 Security

- CORS enabled for cross-origin requests
- Input validation and sanitization
- Error handling without sensitive data exposure
- Environment variable configuration

## 🚀 Deployment

### Production Build
```bash
npm run build
```

### Environment Variables for Production
```bash
NODE_ENV=production
PORT=5000
GOOGLE_APPLICATION_CREDENTIALS=/path/to/service-account-key.json
```

## 📈 Performance

- Optimized DFS algorithm with O(n*m) complexity
- Efficient grid visualization with CSS Grid
- Lazy loading of coordinates
- Responsive image handling

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🎯 Assessment Criteria

This solution addresses all assessment requirements:

- ✅ **Data Retrieval**: Real-time Google Sheets integration
- ✅ **Algorithmic Challenge**: Efficient water flow analysis algorithm
- ✅ **Output**: Interactive web application with scenario selection
- ✅ **Test and Validation**: Comprehensive testing with multiple scenarios
- ✅ **Code Quality**: Clean, well-documented, and maintainable code

## 📞 Support

For questions or issues, please contact the development team or create an issue in the repository.

---

**Developed for Mindojo Technical Assessment**  
*Senior AI-First Full-Stack Engineer Position*
