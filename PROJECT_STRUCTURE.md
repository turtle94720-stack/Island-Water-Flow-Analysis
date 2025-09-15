# Project Structure

```
island-water-flow-analysis/
├── 📁 client/                          # React Frontend
│   ├── 📁 public/                      # Static assets
│   ├── 📁 src/                         # Source code
│   │   ├── 📁 components/              # React components
│   │   │   ├── 📄 Header.tsx           # Application header
│   │   │   ├── 📄 ScenarioSelector.tsx # Scenario selection dropdown
│   │   │   ├── 📄 ResultsDisplay.tsx   # Results and statistics display
│   │   │   ├── 📄 GridVisualization.tsx # Interactive grid visualization
│   │   │   └── 📄 LoadingSpinner.tsx   # Loading states
│   │   ├── 📄 App.tsx                  # Main application component
│   │   ├── 📄 App.css                  # Additional styles
│   │   ├── 📄 index.tsx                # Application entry point
│   │   └── 📄 index.css                # Global styles
│   ├── 📄 package.json                 # Frontend dependencies
│   └── 📄 env.example                  # Frontend environment template
├── 📁 server/                          # Node.js Backend
│   └── 📄 index.js                     # Main server file with API endpoints
├── 📄 package.json                     # Backend dependencies and scripts
├── 📄 server/index.js                  # Express server with Google Sheets API
├── 📄 env.example                      # Environment variables template
├── 📄 setup.js                         # Automated setup script
├── 📄 test-app.js                      # Application testing script
├── 📄 start-dev.bat                    # Windows development startup script
├── 📄 start-dev.sh                     # Unix development startup script
├── 📄 README.md                        # Comprehensive documentation
└── 📄 PROJECT_STRUCTURE.md             # This file
```

## Key Features

### 🎯 Core Algorithm
- **Water Flow Analysis**: DFS-based algorithm to find cells reachable from both oceans
- **Real-time Processing**: Dynamic analysis based on user selection
- **Efficient Implementation**: O(n*m) complexity with optimized pathfinding

### 🌐 API Endpoints
- `GET /api/scenarios` - List available scenarios
- `GET /api/analyze/:scenario` - Analyze specific scenario
- `GET /api/health` - Health check

### 🎨 Frontend Components
- **Header**: Branding and application title
- **ScenarioSelector**: Interactive scenario selection
- **ResultsDisplay**: Statistics and coordinate listing
- **GridVisualization**: Interactive terrain visualization
- **LoadingSpinner**: User feedback during processing

### 🔧 Configuration
- **Environment Variables**: Flexible configuration for different environments
- **Google Sheets Integration**: Real-time data fetching with fallback
- **Mock Data**: Development and testing scenarios

### 📱 Responsive Design
- **Mobile-First**: Optimized for all screen sizes
- **Accessibility**: High contrast and reduced motion support
- **Modern UI**: Beautiful gradients and smooth animations

## Quick Start Commands

```bash
# Setup (first time only)
node setup.js

# Development mode
npm run dev

# Or start separately
npm start                    # Backend
cd client && npm start       # Frontend

# Test the application
node test-app.js

# Production build
npm run build
```

## Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express**: Web framework
- **Google Sheets API**: Data integration
- **CORS**: Cross-origin resource sharing

### Frontend
- **React**: UI library
- **TypeScript**: Type safety
- **Styled Components**: CSS-in-JS styling
- **Axios**: HTTP client

### Development
- **Concurrently**: Parallel script execution
- **Nodemon**: Development server
- **ESLint**: Code linting
- **Prettier**: Code formatting

## File Descriptions

### Backend Files
- `server/index.js`: Main server with Google Sheets integration and water flow algorithm
- `package.json`: Backend dependencies and npm scripts
- `env.example`: Environment variables template

### Frontend Files
- `client/src/App.tsx`: Main application component with state management
- `client/src/components/`: Reusable React components
- `client/src/index.css`: Global styles and responsive design
- `client/package.json`: Frontend dependencies

### Utility Files
- `setup.js`: Automated project setup
- `test-app.js`: Application testing and validation
- `start-dev.*`: Development startup scripts
- `README.md`: Comprehensive documentation

## Development Workflow

1. **Setup**: Run `node setup.js` for initial configuration
2. **Development**: Use `npm run dev` for parallel development
3. **Testing**: Run `node test-app.js` to validate functionality
4. **Production**: Use `npm run build` for optimized build

## Deployment Considerations

- **Environment Variables**: Configure production settings
- **Google Sheets API**: Set up service account credentials
- **CORS**: Configure for production domains
- **Static Assets**: Serve built React app from Express
- **Error Handling**: Implement comprehensive error logging

