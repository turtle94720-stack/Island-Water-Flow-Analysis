import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import axios from 'axios';
import ScenarioSelector from './components/ScenarioSelector';
import ResultsDisplay from './components/ResultsDisplay';
import GridVisualization from './components/GridVisualization';
import Header from './components/Header';
import LoadingSpinner from './components/LoadingSpinner';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
`;

const MainContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  background: white;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  overflow: hidden;
`;

const ContentWrapper = styled.div`
  padding: 40px;
`;

interface AnalysisResult {
  scenario: string;
  count: number;
  coordinates: Array<{ row: number; col: number; elevation: number }>;
  gridSize: { rows: number; cols: number };
  totalCells: number;
  timestamp: string;
}

interface Scenario {
  name: string;
  data?: any[][];
}

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [scenarios, setScenarios] = useState<Scenario[]>([]);
  const [selectedScenario, setSelectedScenario] = useState<string>('');
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Fetch available scenarios
  useEffect(() => {
    const fetchScenarios = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`${API_BASE_URL}/scenarios`);
        const scenarioList = response.data.map((name: string) => ({ name }));
        setScenarios(scenarioList);
        if (scenarioList.length > 0) {
          setSelectedScenario(scenarioList[0].name);
        }
      } catch (err) {
        console.error('Error fetching scenarios:', err);
        setError('Failed to load scenarios. Please check if the server is running.');
      } finally {
        setLoading(false);
      }
    };

    fetchScenarios();
  }, []);

  // Analyze selected scenario
  useEffect(() => {
    if (selectedScenario) {
      analyzeScenario(selectedScenario);
    }
  }, [selectedScenario]);

  const analyzeScenario = async (scenarioName: string) => {
    try {
      setLoading(true);
      setError(null);
      const response = await axios.get(`${API_BASE_URL}/analyze/${encodeURIComponent(scenarioName)}`);
      setAnalysisResult(response.data);
    } catch (err) {
      console.error('Error analyzing scenario:', err);
      setError(`Failed to analyze scenario: ${scenarioName}`);
    } finally {
      setLoading(false);
    }
  };

  const handleScenarioChange = (scenario: string) => {
    setSelectedScenario(scenario);
  };

  return (
    <AppContainer>
      <MainContent>
        <Header />
        <ContentWrapper>
          <ScenarioSelector
            scenarios={scenarios}
            selectedScenario={selectedScenario}
            onScenarioChange={handleScenarioChange}
            loading={loading}
          />
          
          {error && (
            <div style={{ 
              background: '#fee', 
              color: '#c33', 
              padding: '15px', 
              borderRadius: '8px', 
              margin: '20px 0',
              border: '1px solid #fcc'
            }}>
              {error}
            </div>
          )}

          {loading && <LoadingSpinner />}

          {analysisResult && !loading && (
            <>
              <ResultsDisplay result={analysisResult} />
              <GridVisualization 
                result={analysisResult}
                gridSize={analysisResult.gridSize}
              />
            </>
          )}
        </ContentWrapper>
      </MainContent>
    </AppContainer>
  );
}

export default App;