import React from 'react';
import styled from 'styled-components';

const SelectorContainer = styled.div`
  margin-bottom: 30px;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 10px;
  font-weight: 600;
  color: #333;
  font-size: 1.1rem;
`;

const Select = styled.select`
  width: 100%;
  padding: 15px 20px;
  border: 2px solid #e1e5e9;
  border-radius: 12px;
  font-size: 1rem;
  background: white;
  transition: all 0.3s ease;
  cursor: pointer;
  
  &:focus {
    outline: none;
    border-color: #667eea;
    box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
  }
  
  &:hover {
    border-color: #667eea;
  }
  
  &:disabled {
    background: #f8f9fa;
    cursor: not-allowed;
    opacity: 0.6;
  }
`;

const LoadingText = styled.div`
  color: #666;
  font-style: italic;
  margin-top: 10px;
`;

interface Scenario {
  name: string;
}

interface ScenarioSelectorProps {
  scenarios: Scenario[];
  selectedScenario: string;
  onScenarioChange: (scenario: string) => void;
  loading: boolean;
}

const ScenarioSelector: React.FC<ScenarioSelectorProps> = ({
  scenarios,
  selectedScenario,
  onScenarioChange,
  loading
}) => {
  return (
    <SelectorContainer>
      <Label htmlFor="scenario-select">
        Select Scenario
      </Label>
      <Select
        id="scenario-select"
        value={selectedScenario}
        onChange={(e) => onScenarioChange(e.target.value)}
        disabled={loading}
      >
        {scenarios.map((scenario) => (
          <option key={scenario.name} value={scenario.name}>
            {scenario.name}
          </option>
        ))}
      </Select>
      {loading && (
        <LoadingText>Loading scenarios...</LoadingText>
      )}
    </SelectorContainer>
  );
};

export default ScenarioSelector;

