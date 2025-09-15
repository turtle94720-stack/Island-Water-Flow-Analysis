import React, { useState } from 'react';
import styled from 'styled-components';

const VisualizationContainer = styled.div`
  background: white;
  border-radius: 16px;
  padding: 30px;
  border: 1px solid #e9ecef;
`;

const VisualizationHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 20px;
  flex-wrap: wrap;
  gap: 15px;
`;

const VisualizationTitle = styled.h3`
  margin: 0;
  color: #333;
  font-size: 1.3rem;
  font-weight: 600;
`;

const Controls = styled.div`
  display: flex;
  gap: 15px;
  align-items: center;
  flex-wrap: wrap;
`;

const ToggleButton = styled.button<{ active: boolean }>`
  padding: 8px 16px;
  border: 2px solid ${props => props.active ? '#667eea' : '#e1e5e9'};
  background: ${props => props.active ? '#667eea' : 'white'};
  color: ${props => props.active ? 'white' : '#333'};
  border-radius: 8px;
  cursor: pointer;
  font-size: 0.9rem;
  font-weight: 500;
  transition: all 0.3s ease;
  
  &:hover {
    border-color: #667eea;
    background: ${props => props.active ? '#5a6fd8' : '#f8f9fa'};
  }
`;

const GridContainer = styled.div<{ maxWidth: number }>`
  max-width: ${props => props.maxWidth}px;
  margin: 0 auto;
  overflow: auto;
  border: 2px solid #e1e5e9;
  border-radius: 8px;
  background: #f8f9fa;
`;

const Grid = styled.div<{ cols: number }>`
  display: grid;
  grid-template-columns: repeat(${props => props.cols}, 1fr);
  gap: 1px;
  background: #e1e5e9;
  padding: 1px;
`;

const GridCell = styled.div<{ 
  isQualifying: boolean; 
  elevation: number;
  maxElevation: number;
  minElevation: number;
}>`
  aspect-ratio: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.7rem;
  font-weight: 600;
  color: white;
  text-shadow: 0 1px 2px rgba(0, 0, 0, 0.5);
  position: relative;
  min-width: 30px;
  min-height: 30px;
  
  background: ${props => {
    if (props.isQualifying) {
      return 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
    }
    
    // Color based on elevation
    const normalizedElevation = (props.elevation - props.minElevation) / (props.maxElevation - props.minElevation);
    const intensity = Math.floor(normalizedElevation * 255);
    return `rgb(${intensity}, ${255 - intensity}, 100)`;
  }};
  
  &:hover {
    transform: scale(1.1);
    z-index: 10;
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
`;

const Legend = styled.div`
  display: flex;
  gap: 20px;
  margin-top: 20px;
  flex-wrap: wrap;
  justify-content: center;
`;

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 0.9rem;
`;

const LegendColor = styled.div<{ color: string }>`
  width: 20px;
  height: 20px;
  border-radius: 4px;
  background: ${props => props.color};
  border: 1px solid #ddd;
`;

const LegendText = styled.span`
  color: #666;
  font-weight: 500;
`;

interface AnalysisResult {
  coordinates: Array<{ row: number; col: number; elevation: number }>;
  gridSize: { rows: number; cols: number };
}

interface GridVisualizationProps {
  result: AnalysisResult;
  gridSize: { rows: number; cols: number };
}

const GridVisualization: React.FC<GridVisualizationProps> = ({ result, gridSize }) => {
  const [showElevations, setShowElevations] = useState(true);
  const [showQualifyingOnly, setShowQualifyingOnly] = useState(false);

  // Create a map of qualifying cells for quick lookup
  const qualifyingCells = new Set(
    result.coordinates.map(coord => `${coord.row}-${coord.col}`)
  );

  // Calculate elevation range for color mapping
  const allElevations = result.coordinates.map(coord => coord.elevation);
  const maxElevation = Math.max(...allElevations);
  const minElevation = Math.min(...allElevations);

  // Create grid data
  const gridData = [];
  for (let row = 0; row < gridSize.rows; row++) {
    for (let col = 0; col < gridSize.cols; col++) {
      const isQualifying = qualifyingCells.has(`${row}-${col}`);
      const elevation = isQualifying ? 
        result.coordinates.find(c => c.row === row && c.col === col)?.elevation || 0 : 
        Math.floor(Math.random() * (maxElevation - minElevation + 1)) + minElevation;
      
      gridData.push({
        row,
        col,
        elevation,
        isQualifying
      });
    }
  }

  const maxWidth = Math.min(800, gridSize.cols * 35);

  return (
    <VisualizationContainer>
      <VisualizationHeader>
        <VisualizationTitle>Grid Visualization</VisualizationTitle>
        <Controls>
          <ToggleButton
            active={showElevations}
            onClick={() => setShowElevations(!showElevations)}
          >
            {showElevations ? 'Hide' : 'Show'} Elevations
          </ToggleButton>
          <ToggleButton
            active={showQualifyingOnly}
            onClick={() => setShowQualifyingOnly(!showQualifyingOnly)}
          >
            {showQualifyingOnly ? 'Show All' : 'Qualifying Only'}
          </ToggleButton>
        </Controls>
      </VisualizationHeader>

      <GridContainer maxWidth={maxWidth}>
        <Grid cols={gridSize.cols}>
          {gridData
            .filter(cell => !showQualifyingOnly || cell.isQualifying)
            .map((cell, index) => (
              <GridCell
                key={`${cell.row}-${cell.col}`}
                isQualifying={cell.isQualifying}
                elevation={cell.elevation}
                maxElevation={maxElevation}
                minElevation={minElevation}
                title={`Row: ${cell.row}, Col: ${cell.col}, Elevation: ${cell.elevation}${cell.isQualifying ? ' (Qualifying)' : ''}`}
              >
                {showElevations ? cell.elevation : (cell.isQualifying ? '✓' : '')}
              </GridCell>
            ))}
        </Grid>
      </GridContainer>

      <Legend>
        <LegendItem>
          <LegendColor color="linear-gradient(135deg, #667eea 0%, #764ba2 100%)" />
          <LegendText>Qualifying Cells (Flow to Both Oceans)</LegendText>
        </LegendItem>
        <LegendItem>
          <LegendColor color="rgb(100, 200, 100)" />
          <LegendText>Low Elevation</LegendText>
        </LegendItem>
        <LegendItem>
          <LegendColor color="rgb(200, 100, 100)" />
          <LegendText>High Elevation</LegendText>
        </LegendItem>
      </Legend>
    </VisualizationContainer>
  );
};

export default GridVisualization;

