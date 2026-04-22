import React from 'react';
import styled from 'styled-components';
import { format } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import { FaThumbsUp, FaClock } from 'react-icons/fa';

const Card = styled.div`
  background: #2f3136;
  border-radius: 8px;
  padding: 1.25rem;
  border-left: 4px solid ${props => {
    switch(props.category) {
      case 'school': return '#43b581';
      case 'homework': return '#faa61a';
      case 'life': return '#eb459e';
      default: return '#7289da';
    }
  }};
  transition: transform 0.2s, box-shadow 0.2s;
  
  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.3);
  }
`;

const CardHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  margin-bottom: 0.75rem;
`;

const CategoryBadge = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.25rem 0.75rem;
  background: ${props => {
    switch(props.category) {
      case 'school': return 'rgba(67, 181, 129, 0.2)';
      case 'homework': return 'rgba(250, 166, 26, 0.2)';
      case 'life': return 'rgba(235, 69, 158, 0.2)';
      default: return 'rgba(114, 137, 218, 0.2)';
    }
  }};
  border-radius: 20px;
  font-size: 0.85rem;
  color: ${props => {
    switch(props.category) {
      case 'school': return '#43b581';
      case 'homework': return '#faa61a';
      case 'life': return '#eb459e';
      default: return '#7289da';
    }
  }};
  
  svg {
    font-size: 0.9rem;
  }
`;

const DateInfo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-size: 0.85rem;
  color: #b9bbbe;
  
  svg {
    font-size: 0.8rem;
  }
`;

const Content = styled.p`
  margin: 0 0 1rem 0;
  line-height: 1.5;
  color: #dcddde;
  font-size: 1rem;
`;

const CardFooter = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding-top: 0.75rem;
  border-top: 1px solid #42454a;
`;

const UpvoteButton = styled.button`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0.5rem 1rem;
  background: ${props => props.hasUpvoted ? '#43b581' : '#36393f'};
  color: ${props => props.hasUpvoted ? 'white' : '#b9bbbe'};
  border: 1px solid ${props => props.hasUpvoted ? '#43b581' : '#42454a'};
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.hasUpvoted ? '#3ca374' : '#42454a'};
    border-color: ${props => props.hasUpvoted ? '#3ca374' : '#72767d'};
  }
  
  &:active {
    transform: scale(0.98);
  }
  
  svg {
    font-size: 0.9rem;
  }
`;

const UpvoteCount = styled.span`
  font-weight: 600;
  color: ${props => props.count > 0 ? '#43b581' : '#b9bbbe'};
`;

const TimeAgo = styled.div`
  font-size: 0.8rem;
  color: #72767d;
`;

function MemoCard({ memo, onUpvote, categoryIcon, categoryLabel }) {
  const [hasUpvoted, setHasUpvoted] = React.useState(false);
  const [upvoteCount, setUpvoteCount] = React.useState(memo.upvotes);

  const handleUpvote = () => {
    if (!hasUpvoted) {
      setHasUpvoted(true);
      setUpvoteCount(upvoteCount + 1);
      onUpvote(memo.id);
    }
  };

  const formatTimeAgo = (dateString) => {
    const date = new Date(dateString);
    const now = new Date();
    const diffInMinutes = Math.floor((now - date) / (1000 * 60));
    
    if (diffInMinutes < 1) return '剛剛';
    if (diffInMinutes < 60) return `${diffInMinutes} 分鐘前`;
    
    const diffInHours = Math.floor(diffInMinutes / 60);
    if (diffInHours < 24) return `${diffInHours} 小時前`;
    
    const diffInDays = Math.floor(diffInHours / 24);
    if (diffInDays < 7) return `${diffInDays} 天前`;
    
    return format(date, 'yyyy/MM/dd', { locale: zhTW });
  };

  return (
    <Card category={memo.category}>
      <CardHeader>
        <CategoryBadge category={memo.category}>
          {categoryIcon}
          <span>{categoryLabel}</span>
        </CategoryBadge>
        
        <DateInfo>
          <FaClock />
          <span>{memo.date}</span>
        </DateInfo>
      </CardHeader>
      
      <Content>{memo.content}</Content>
      
      <CardFooter>
        <UpvoteButton 
          onClick={handleUpvote} 
          hasUpvoted={hasUpvoted}
          disabled={hasUpvoted}
        >
          <FaThumbsUp />
          <span>+1</span>
          <UpvoteCount count={upvoteCount}>
            {upvoteCount > 0 ? ` ${upvoteCount}` : ''}
          </UpvoteCount>
        </UpvoteButton>
        
        <TimeAgo>
          {formatTimeAgo(memo.created_at)}
        </TimeAgo>
      </CardFooter>
    </Card>
  );
}

export default MemoCard;