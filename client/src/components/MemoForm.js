import React, { useState } from 'react';
import styled from 'styled-components';
import { FaPaperPlane } from 'react-icons/fa';

const Form = styled.form`
  background: #2f3136;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid #42454a;
`;

const FormGroup = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.label`
  display: block;
  margin-bottom: 0.5rem;
  color: #b9bbbe;
  font-size: 0.9rem;
  font-weight: 600;
`;

const TextArea = styled.textarea`
  width: 100%;
  min-height: 100px;
  padding: 0.75rem;
  background: #36393f;
  border: 1px solid #42454a;
  border-radius: 4px;
  color: #dcddde;
  font-size: 1rem;
  font-family: inherit;
  resize: vertical;
  
  &:focus {
    outline: none;
    border-color: #7289da;
  }
  
  &::placeholder {
    color: #72767d;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 0.75rem;
  background: #36393f;
  border: 1px solid #42454a;
  border-radius: 4px;
  color: #dcddde;
  font-size: 1rem;
  
  &:focus {
    outline: none;
    border-color: #7289da;
  }
`;

const CategoryGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 0.5rem;
  
  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`;

const CategoryButton = styled.button`
  padding: 0.75rem;
  background: ${props => props.selected ? props.color : '#36393f'};
  border: 1px solid ${props => props.selected ? props.color : '#42454a'};
  border-radius: 4px;
  color: ${props => props.selected ? 'white' : '#b9bbbe'};
  cursor: pointer;
  font-size: 0.9rem;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: ${props => props.selected ? props.color : '#42454a'};
  }
  
  &:active {
    transform: scale(0.98);
  }
  
  svg {
    font-size: 1rem;
  }
`;

const SubmitButton = styled.button`
  width: 100%;
  padding: 0.875rem;
  background: linear-gradient(90deg, #7289da, #5865f2);
  border: none;
  border-radius: 4px;
  color: white;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  transition: all 0.2s;
  
  &:hover {
    background: linear-gradient(90deg, #677bc4, #4752c4);
    transform: translateY(-1px);
  }
  
  &:active {
    transform: translateY(0);
  }
  
  &:disabled {
    opacity: 0.5;
    cursor: not-allowed;
    transform: none;
  }
`;

const categories = [
  { id: 'school', label: '學校', color: '#43b581', icon: '🏫' },
  { id: 'homework', label: '功課', color: '#faa61a', icon: '📚' },
  { id: 'life', label: '生活', color: '#eb459e', icon: '❤️' },
  { id: 'other', label: '其他', color: '#7289da', icon: '📝' }
];

function MemoForm({ onSubmit }) {
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('school');
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!content.trim()) {
      alert('請輸入備忘錄內容');
      return;
    }
    
    if (!category) {
      alert('請選擇分類');
      return;
    }
    
    setSubmitting(true);
    
    try {
      await onSubmit({
        content: content.trim(),
        category,
        date
      });
      
      // Reset form
      setContent('');
      setCategory('school');
      setDate(new Date().toISOString().split('T')[0]);
    } catch (error) {
      console.error('Error submitting memo:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Form onSubmit={handleSubmit}>
      <FormGroup>
        <Label>內容</Label>
        <TextArea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="輸入班級備忘錄內容..."
          maxLength={500}
          required
        />
        <div style={{ 
          textAlign: 'right', 
          fontSize: '0.8rem', 
          color: '#72767d',
          marginTop: '0.25rem'
        }}>
          {content.length}/500
        </div>
      </FormGroup>
      
      <FormGroup>
        <Label>分類</Label>
        <CategoryGrid>
          {categories.map((cat) => (
            <CategoryButton
              key={cat.id}
              type="button"
              selected={category === cat.id}
              color={cat.color}
              onClick={() => setCategory(cat.id)}
            >
              <span>{cat.icon}</span>
              <span>{cat.label}</span>
            </CategoryButton>
          ))}
        </CategoryGrid>
      </FormGroup>
      
      <FormGroup>
        <Label>日期</Label>
        <Input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          required
        />
      </FormGroup>
      
      <SubmitButton type="submit" disabled={submitting}>
        <FaPaperPlane />
        {submitting ? '提交中...' : '匿名提交'}
      </SubmitButton>
      
      <div style={{ 
        fontSize: '0.8rem', 
        color: '#72767d',
        textAlign: 'center',
        marginTop: '0.75rem'
      }}>
        所有提交都是匿名的
      </div>
    </Form>
  );
}

export default MemoForm;