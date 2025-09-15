import React from 'react';
import styled from 'styled-components';

const HeaderContainer = styled.header`
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  padding: 40px;
  text-align: center;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 2.5rem;
  font-weight: 700;
  text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
`;

const Subtitle = styled.p`
  margin: 10px 0 0 0;
  font-size: 1.2rem;
  opacity: 0.9;
  font-weight: 300;
`;

const Badge = styled.span`
  display: inline-block;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 20px;
  font-size: 0.9rem;
  margin-top: 15px;
  backdrop-filter: blur(10px);
`;

const Header: React.FC = () => {
  return (
    <HeaderContainer>
      <Title>Island Water Flow Analysis</Title>
      <Subtitle>Mindojo Technical Assessment</Subtitle>
      <Badge>Advanced Algorithmic Solution</Badge>
    </HeaderContainer>
  );
};

export default Header;

