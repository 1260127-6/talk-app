import React, { useState, useEffect } from 'react';
import axios from 'axios';
import styled from 'styled-components';
import { format } from 'date-fns';
import { zhTW } from 'date-fns/locale';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { 
  FaSchool, 
  FaBook, 
  FaHeart, 
  FaEllipsisH, 
  FaThumbsUp, 
  FaCalendarAlt,
  FaPlus,
  FaFilter
} from 'react-icons/fa';

import MemoCard from './components/MemoCard';
import MemoForm from './components/MemoForm';
import CategoryFilter from './components/CategoryFilter';
import StatsPanel from './components/StatsPanel';

const AppContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #36393f 0%, #2f3136 100%);
  color: #dcddde;
  font-family: 'Segoe UI', 'Helvetica Neue', Arial, sans-serif;
`;

const Header = styled.header`
  background: #202225;
  padding: 1rem 2rem;
  border-bottom: 1px solid #42454a;
  display: flex;
  justify-content: space-between;
  align-items: center;
  flex-wrap: wrap;
  
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 1rem;
    padding: 1rem;
  }
`;

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  
  h1 {
    margin: 0;
    font-size: 1.8rem;
    background: linear-gradient(90deg, #7289da, #5865f2);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    font-weight: 700;
  }
`;

const MainContent = styled.main`
  display: grid;
  grid-template-columns: 1fr 350px;
  gap: 2rem;
  padding: 2rem;
  max-width: 1400px;
  margin: 0 auto;
  
  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
  }
  
  @media (max-width: 768px) {
    padding: 1rem;
    gap: 1rem;
  }
`;

const MemoSection = styled.section`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const Sidebar = styled.aside`
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
`;

const SectionTitle = styled.h2`
  font-size: 1.3rem;
  margin: 0 0 1rem 0;
  color: #fff;
  display: flex;
  align-items: center;
  gap: 0.5rem;
  
  svg {
    color: #7289da;
  }
`;

const MemoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
  max-height: 70vh;
  overflow-y: auto;
  padding-right: 0.5rem;
  
  &::-webkit-scrollbar {
    width: 8px;
  }
  
  &::-webkit-scrollbar-track {
    background: #2f3136;
    border-radius: 4px;
  }
  
  &::-webkit-scrollbar-thumb {
    background: #202225;
    border-radius: 4px;
    
    &:hover {
      background: #42454a;
    }
  }
`;

const CalendarContainer = styled.div`
  background: #2f3136;
  border-radius: 8px;
  padding: 1.5rem;
  border: 1px solid #42454a;
  
  .react-calendar {
    background: transparent;
    border: none;
    width: 100%;
    
    .react-calendar__tile {
      color: #dcddde;
      
      &:hover {
        background: #42454a;
      }
      
      &:disabled {
        color: #72767d;
      }
    }
    
    .react-calendar__tile--active {
      background: #7289da;
      color: white;
    }
    
    .react-calendar__navigation button {
      color: #dcddde;
      
      &:hover {
        background: #42454a;
      }
    }
    
    .react-calendar__month-view__weekdays {
      color: #b9bbbe;
    }
  }
`;

const CalendarEvents = styled.div`
  margin-top: 1rem;
  max-height: 200px;
  overflow-y: auto;
`;

const EventItem = styled.div`
  padding: 0.5rem;
  margin-bottom: 0.5rem;
  background: #36393f;
  border-radius: 4px;
  border-left: 3px solid ${props => {
    switch(props.category) {
      case 'school': return '#43b581';
      case 'homework': return '#faa61a';
      case 'life': return '#eb459e';
      default: return '#7289da';
    }
  }};
  
  .event-title {
    font-size: 0.9rem;
    margin-bottom: 0.25rem;
  }
  
  .event-date {
    font-size: 0.8rem;
    color: #b9bbbe;
  }
`;

const EmptyState = styled.div`
  text-align: center;
  padding: 3rem 1rem;
  color: #72767d;
  
  svg {
    font-size: 3rem;
    margin-bottom: 1rem;
    opacity: 0.5;
  }
  
  p {
    margin: 0.5rem 0;
  }
`;

function App() {
  const [memos, setMemos] = useState([]);
  const [calendarEvents, setCalendarEvents] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [stats, setStats] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchMemos = async (category = 'all') => {
    try {
      const url = category === 'all' 
        ? '/api/memos' 
        : `/api/memos?category=${category}`;
      
      const response = await axios.get(url);
      setMemos(response.data);
    } catch (error) {
      console.error('Error fetching memos:', error);
    }
  };

  const fetchCalendarEvents = async () => {
    try {
      const response = await axios.get('/api/calendar');
      setCalendarEvents(response.data);
    } catch (error) {
      console.error('Error fetching calendar events:', error);
    }
  };

  const fetchStats = async () => {
    try {
      const response = await axios.get('/api/stats');
      setStats(response.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      await Promise.all([
        fetchMemos(selectedCategory),
        fetchCalendarEvents(),
        fetchStats()
      ]);
      setLoading(false);
    };
    
    loadData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(loadData, 30000);
    return () => clearInterval(interval);
  }, [selectedCategory]);

  const handleSubmitMemo = async (memoData) => {
    try {
      await axios.post('/api/memos', memoData);
      await Promise.all([
        fetchMemos(selectedCategory),
        fetchCalendarEvents(),
        fetchStats()
      ]);
    } catch (error) {
      console.error('Error creating memo:', error);
      alert('提交失敗，請稍後再試');
    }
  };

  const handleUpvote = async (memoId) => {
    try {
      await axios.post(`/api/memos/${memoId}/upvote`);
      fetchMemos(selectedCategory);
      fetchStats();
    } catch (error) {
      console.error('Error upvoting memo:', error);
    }
  };

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  };

  const getEventsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    return calendarEvents.filter(event => event.date === dateStr);
  };

  const todayEvents = getEventsForDate(selectedDate);

  const categoryIcons = {
    school: <FaSchool />,
    homework: <FaBook />,
    life: <FaHeart />,
    other: <FaEllipsisH />
  };

  const categoryLabels = {
    school: '學校',
    homework: '功課',
    life: '生活',
    other: '其他'
  };

  return (
    <AppContainer>
      <Header>
        <Logo>
          <FaCalendarAlt size={28} color="#7289da" />
          <h1>班級備忘錄</h1>
        </Logo>
        
        <CategoryFilter
          selectedCategory={selectedCategory}
          onCategoryChange={handleCategoryChange}
        />
        
        <StatsPanel stats={stats} />
      </Header>

      <MainContent>
        <MemoSection>
          <div>
            <SectionTitle>
              <FaPlus /> 新增備忘錄
            </SectionTitle>
            <MemoForm onSubmit={handleSubmitMemo} />
          </div>

          <div>
            <SectionTitle>
              <FaFilter /> 最新消息
              <span style={{ marginLeft: 'auto', fontSize: '0.9rem', color: '#b9bbbe' }}>
                共 {memos.length} 條
              </span>
            </SectionTitle>
            
            {loading ? (
              <EmptyState>
                <p>載入中...</p>
              </EmptyState>
            ) : memos.length === 0 ? (
              <EmptyState>
                <FaBook size={48} />
                <p>還沒有任何備忘錄</p>
                <p>快來新增第一條吧！</p>
              </EmptyState>
            ) : (
              <MemoList>
                {memos.map(memo => (
                  <MemoCard
                    key={memo.id}
                    memo={memo}
                    onUpvote={handleUpvote}
                    categoryIcon={categoryIcons[memo.category]}
                    categoryLabel={categoryLabels[memo.category]}
                  />
                ))}
              </MemoList>
            )}
          </div>
        </MemoSection>

        <Sidebar>
          <CalendarContainer>
            <SectionTitle>
              <FaCalendarAlt /> 日曆
            </SectionTitle>
            
            <Calendar
              onChange={setSelectedDate}
              value={selectedDate}
              locale="zh-TW"
              tileContent={({ date, view }) => {
                if (view === 'month') {
                  const events = getEventsForDate(date);
                  if (events.length > 0) {
                    return (
                      <div style={{
                        height: '4px',
                        width: '4px',
                        backgroundColor: '#7289da',
                        borderRadius: '50%',
                        margin: '0 auto',
                        marginTop: '2px'
                      }} />
                    );
                  }
                }
                return null;
              }}
            />
            
            {todayEvents.length > 0 && (
              <>
                <SectionTitle style={{ marginTop: '1.5rem', fontSize: '1.1rem' }}>
                  今日事件 ({todayEvents.length})
                </SectionTitle>
                <CalendarEvents>
                  {todayEvents.map((event, index) => (
                    <EventItem key={index} category={event.category}>
                      <div className="event-title">{event.title}</div>
                      <div className="event-date">
                        {categoryLabels[event.category]} • {event.date}
                      </div>
                    </EventItem>
                  ))}
                </CalendarEvents>
              </>
            )}
          </CalendarContainer>
        </Sidebar>
      </MainContent>
    </AppContainer>
  );
}

export default App;