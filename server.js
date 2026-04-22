const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const helmet = require('helmet');
const morgan = require('morgan');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(helmet());
app.use(bodyParser.json());
app.use(morgan('dev'));

// Database setup
const db = new sqlite3.Database('./database.sqlite', (err) => {
  if (err) {
    console.error('Error opening database:', err.message);
  } else {
    console.log('Connected to SQLite database.');
    initializeDatabase();
  }
});

// Initialize database tables
function initializeDatabase() {
  db.run(`
    CREATE TABLE IF NOT EXISTS memos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      content TEXT NOT NULL,
      category TEXT NOT NULL CHECK(category IN ('school', 'homework', 'life', 'other')),
      date TEXT NOT NULL,
      upvotes INTEGER DEFAULT 0,
      created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )
  `, (err) => {
    if (err) {
      console.error('Error creating memos table:', err.message);
    } else {
      console.log('Memos table ready.');
    }
  });

  db.run(`
    CREATE TABLE IF NOT EXISTS calendar_events (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      memo_id INTEGER,
      date TEXT NOT NULL,
      title TEXT NOT NULL,
      FOREIGN KEY (memo_id) REFERENCES memos(id) ON DELETE CASCADE
    )
  `, (err) => {
    if (err) {
      console.error('Error creating calendar_events table:', err.message);
    } else {
      console.log('Calendar events table ready.');
    }
  });
}

// API Routes

// Get all memos (with optional category filter)
app.get('/api/memos', (req, res) => {
  const { category } = req.query;
  let query = 'SELECT * FROM memos ORDER BY created_at DESC';
  const params = [];

  if (category && category !== 'all') {
    query += ' WHERE category = ?';
    params.push(category);
  }

  db.all(query, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Create a new memo
app.post('/api/memos', (req, res) => {
  const { content, category, date } = req.body;
  
  if (!content || !category || !date) {
    return res.status(400).json({ error: 'Missing required fields' });
  }

  const validCategories = ['school', 'homework', 'life', 'other'];
  if (!validCategories.includes(category)) {
    return res.status(400).json({ error: 'Invalid category' });
  }

  db.run(
    'INSERT INTO memos (content, category, date, upvotes) VALUES (?, ?, ?, 0)',
    [content, category, date],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      // Create calendar event
      const memoId = this.lastID;
      const title = content.length > 30 ? content.substring(0, 30) + '...' : content;
      
      db.run(
        'INSERT INTO calendar_events (memo_id, date, title) VALUES (?, ?, ?)',
        [memoId, date, title],
        (err) => {
          if (err) {
            console.error('Error creating calendar event:', err.message);
          }
        }
      );

      res.status(201).json({
        id: memoId,
        content,
        category,
        date,
        upvotes: 0,
        created_at: new Date().toISOString()
      });
    }
  );
});

// Upvote a memo (+1)
app.post('/api/memos/:id/upvote', (req, res) => {
  const { id } = req.params;

  db.run(
    'UPDATE memos SET upvotes = upvotes + 1 WHERE id = ?',
    [id],
    function(err) {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }

      if (this.changes === 0) {
        return res.status(404).json({ error: 'Memo not found' });
      }

      db.get('SELECT upvotes FROM memos WHERE id = ?', [id], (err, row) => {
        if (err) {
          res.status(500).json({ error: err.message });
          return;
        }
        res.json({ upvotes: row.upvotes });
      });
    }
  );
});

// Get calendar events
app.get('/api/calendar', (req, res) => {
  db.all(
    'SELECT ce.date, ce.title, m.category FROM calendar_events ce JOIN memos m ON ce.memo_id = m.id ORDER BY ce.date',
    [],
    (err, rows) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json(rows);
    }
  );
});

// Get memo statistics
app.get('/api/stats', (req, res) => {
  db.all(`
    SELECT 
      category,
      COUNT(*) as count,
      SUM(upvotes) as total_upvotes
    FROM memos 
    GROUP BY category
  `, [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Serve static files in production
if (process.env.NODE_ENV === 'production') {
  app.use(express.static(path.join(__dirname, 'client/build')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'client/build', 'index.html'));
  });
}

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

// Handle graceful shutdown
process.on('SIGINT', () => {
  db.close((err) => {
    if (err) {
      console.error('Error closing database:', err.message);
    } else {
      console.log('Database connection closed.');
    }
    process.exit(0);
  });
});

module.exports = app;