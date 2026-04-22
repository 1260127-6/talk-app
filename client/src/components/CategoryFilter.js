import React from 'react';
import styled from 'styled-components';
import { FaSchool, FaBook, FaHeart, FaEllipsisH, FaFilter } from 'react-icons/fa';

const FilterContainer = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  background: #2f3136;
  border-radius: 8px;
  padding: 0.5rem;
  border: 1px solid #42454a;
`;

const FilterLabel = styled.span`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  color: #b9bbbe;
  font-size: 0.9rem;
  padding: 0 0.5rem;
  
  svg {
    color: #7289da;
  }
`;

const FilterButton = styled.button`
  padding: 0.5rem 1rem;
  background: ${props => props.active ? props.color : 'transparent'};
  border: 1px solid ${props => props.active ? props.color : '#42454a'};
  border-radius: 4px;
  color: ${props => props.active ? 'white' : '#b9bbbe'};
  cursor: pointer;
  font-size: 0.85rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.active ? props.color : '#42454a'};
  }
  
  &:active {
    transform: scale(0.98);
  }
  
  svg {
    font-size: 0.9rem;
  }
`;

const filters = [
  { id: 'all', label: '全部', color: '#7289da', icon: <FaFilter /> },
  { id: 'school', label: '學校', color: '#43b581', icon: <FaSchool /> },
  { id: 'homework', label: '功課', color: '#faa61a', icon: <FaBook /> },
  { id: 'life', label: '生活', color: '#eb459e', icon: <FaHeart /> },
  { id: 'other', label: '其他', color: '#7289da', icon: <FaEllipsisH /> }
];

function CategoryFilter({ selectedCategory, onCategoryChange }) {
  return (
    <FilterContainer>
      <FilterLabel>
        <FaFilter />
        篩選:
      </FilterLabel>
      
      {filters.map((filter) => (
        <FilterButton
          key={filter.id}
          active={selectedCategory === filter.id}
          color={filter.color}
          onClick={() => onCategoryChange(filter.id)}
        >
          {filter.icon}
          <span>{filter.label}</span>
        </FilterButton>
      ))}
    </FilterContainer>
  );
}

export default CategoryFilter;