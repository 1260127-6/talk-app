import React from 'react';
import styled from 'styled-components';
import { FaChartBar, FaThumbsUp } from 'react-icons/fa';

const StatsContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  background: #2f3136;
  border-radius: 8px;
  padding: 0.75rem 1rem;
  border: 1px solid #42454a;
  
  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
  }
`;

const StatItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  background: #36393f;
  border-radius: 4px;
  border-left: 3px solid ${props => props.color};
`;

const StatIcon = styled.div`
  color: ${props => props.color};
  font-size: 0.9rem;
  display: flex;
  align-items: center;
`;

const StatContent = styled.div`
  display: flex;
  flex-direction: column;
`;

const StatLabel = styled.span`
  font-size: 0.75rem;
  color: #b9bbbe;
`;

const StatValue = styled.span`
  font-size: 1rem;
  font-weight: 600;
  color: #dcddde;
`;

const TotalStats = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  background: linear-gradient(90deg, #7289da, #5865f2);
  border-radius: 4px;
  color: white;
  
  svg {
    font-size: 0.9rem;
  }
`;

const categoryColors = {
  school: '#43b581',
  homework: '#faa61a',
  life: '#eb459e',
  other: '#7289da'
};

const categoryLabels = {
  school: '學校',
  homework: '功課',
  life: '生活',
  other: '其他'
};

function StatsPanel({ stats }) {
  const totalMemos = stats.reduce((sum, stat) => sum + stat.count, 0);
  const totalUpvotes = stats.reduce((sum, stat) => sum + stat.total_upvotes, 0);

  return (
    <StatsContainer>
      <TotalStats>
        <FaChartBar />
        <StatContent>
          <StatLabel>總計</StatLabel>
          <StatValue>{totalMemos} 條</StatValue>
        </StatContent>
      </TotalStats>
      
      <TotalStats style={{ background: 'linear-gradient(90deg, #43b581, #3ca374)' }}>
        <FaThumbsUp />
        <StatContent>
          <StatLabel>+1 總數</StatLabel>
          <StatValue>{totalUpvotes}</StatValue>
        </StatContent>
      </TotalStats>
      
      {stats.map((stat) => (
        <StatItem key={stat.category} color={categoryColors[stat.category]}>
          <StatIcon color={categoryColors[stat.category]}>
            {stat.category === 'school' && '🏫'}
            {stat.category === 'homework' && '📚'}
            {stat.category === 'life' && '❤️'}
            {stat.category === 'other' && '📝'}
          </StatIcon>
          <StatContent>
            <StatLabel>{categoryLabels[stat.category]}</StatLabel>
            <StatValue>{stat.count}</StatValue>
          </StatContent>
        </StatItem>
      ))}
    </StatsContainer>
  );
}

export default StatsPanel;