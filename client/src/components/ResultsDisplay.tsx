import React from 'react';
import styled from 'styled-components';

const ResultsContainer = styled.div`
  background: #f8f9fa;
  border-radius: 16px;
  padding: 30px;
  margin-bottom: 30px;
  border: 1px solid #e9ecef;
`;

const ResultsHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 25px;
  flex-wrap: wrap;
  gap: 15px;
`;

const ResultsTitle = styled.h2`
  margin: 0;
  color: #333;
  font-size: 1.8rem;
  font-weight: 700;
`;

const ScenarioBadge = styled.span`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  font-weight: 600;
`;

const StatsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 20px;
  margin-bottom: 25px;
`;

const StatCard = styled.div`
  background: white;
  padding: 20px;
  border-radius: 12px;
  text-align: center;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
  border: 1px solid #e9ecef;
`;

const StatValue = styled.div`
  font-size: 2.5rem;
  font-weight: 700;
  color: #667eea;
  margin-bottom: 5px;
`;

const StatLabel = styled.div`
  color: #666;
  font-size: 0.9rem;
  font-weight: 500;
  text-transform: uppercase;
  letter-spacing: 0.5px;
`;

const CoordinatesSection = styled.div`
  margin-top: 25px;
`;

const CoordinatesTitle = styled.h3`
  margin: 0 0 15px 0;
  color: #333;
  font-size: 1.3rem;
  font-weight: 600;
`;

const CoordinatesList = styled.div`
  max-height: 300px;
  overflow-y: auto;
  background: white;
  border-radius: 8px;
  border: 1px solid #e9ecef;
  padding: 15px;
`;

const CoordinateItem = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 8px 12px;
  margin-bottom: 5px;
  background: #f8f9fa;
  border-radius: 6px;
  font-family: 'Courier New', monospace;
  font-size: 0.9rem;
  
  &:last-child {
    margin-bottom: 0;
  }
`;

const CoordinateInfo = styled.span`
  color: #333;
`;

const ElevationInfo = styled.span`
  color: #667eea;
  font-weight: 600;
`;

const Timestamp = styled.div`
  color: #999;
  font-size: 0.8rem;
  margin-top: 15px;
  text-align: right;
`;

interface AnalysisResult {
  scenario: string;
  count: number;
  coordinates: Array<{ row: number; col: number; elevation: number }>;
  gridSize: { rows: number; cols: number };
  totalCells: number;
  timestamp: string;
}

interface ResultsDisplayProps {
  result: AnalysisResult;
}

const ResultsDisplay: React.FC<ResultsDisplayProps> = ({ result }) => {
  const percentage = result.totalCells > 0 ? ((result.count / result.totalCells) * 100).toFixed(1) : '0.0';

  return (
    <ResultsContainer>
      <ResultsHeader>
        <ResultsTitle>Analysis Results</ResultsTitle>
        <ScenarioBadge>{result.scenario}</ScenarioBadge>
      </ResultsHeader>

      <StatsGrid>
        <StatCard>
          <StatValue>{result.count}</StatValue>
          <StatLabel>Qualifying Cells</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{result.totalCells}</StatValue>
          <StatLabel>Total Cells</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{percentage}%</StatValue>
          <StatLabel>Coverage</StatLabel>
        </StatCard>
        <StatCard>
          <StatValue>{result.gridSize.rows}×{result.gridSize.cols}</StatValue>
          <StatLabel>Grid Size</StatLabel>
        </StatCard>
      </StatsGrid>

      <CoordinatesSection>
        <CoordinatesTitle>
          Cell Coordinates ({result.count} cells)
        </CoordinatesTitle>
        <CoordinatesList>
          {result.coordinates.map((coord, index) => (
            <CoordinateItem key={index}>
              <CoordinateInfo>
                Row: {coord.row}, Col: {coord.col}
              </CoordinateInfo>
              <ElevationInfo>
                Elevation: {coord.elevation}
              </ElevationInfo>
            </CoordinateItem>
          ))}
        </CoordinatesList>
      </CoordinatesSection>

      <Timestamp>
        Analysis completed: {new Date(result.timestamp).toLocaleString()}
      </Timestamp>
    </ResultsContainer>
  );
};

export default ResultsDisplay;

