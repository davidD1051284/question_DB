// server.js
import express from 'express';
import cors from 'cors';
import mysql from 'mysql2/promise';

const app = express();
app.use(cors());
app.use(express.json()); // 解析 JSON body

// ✅ MySQL 連線池 (promise 版本)
const db = await mysql.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: 'root',      // ⭐ 你的 root 密碼
  database: 'question_db',
  port: 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// 測試連線
try {
  await db.query('SELECT 1');
  console.log('MySQL 連線成功');
} catch (err) {
  console.error('MySQL 連線失敗', err);
}

// --------------------
// 註冊 API
// --------------------
app.post('/register', async (req, res) => {
  const { account, password, type } = req.body;

  if (!account || !password) {
    return res.status(400).json({ message: '帳號密碼不能為空' });
  }

  let sql;
  if (type === 'user') {
    sql = 'INSERT INTO User (account_, password_, type_) VALUES (?, ?, ?)';
  } else if (type === 'manage') {
    sql = 'INSERT INTO Manager (account_, password_, type_) VALUES (?, ?, ?)';
  } else {
    return res.status(400).json({ message: 'type 錯誤' });
  }

  try {
    await db.query(sql, [account, password, type]);
    res.json({ message: '註冊成功' });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: '新增失敗，可能帳號已存在' });
  }
});

// --------------------
// 存取問卷 API
// --------------------
app.post('/questions', async (req, res) => {
  console.log('收到 body:', req.body); // ← 先看是不是有資料
  const { title, account, questions } = req.body;

  console.log('title:', title);
  console.log('questions:', questions);


  if (!title || !questions || !Array.isArray(questions)) {
    return res.status(400).json({ success: false, message: '資料格式錯誤' });
  }

  try {
    // 先插入問卷標題
    await db.query('INSERT INTO questions_title(title, account_) VALUES (?, ?)', [title, account]);

    // 逐一插入每題
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      if (!q.title) continue;

      if (q.type == 'text_ans') {
        await db.query(
          'INSERT INTO text_question(title, question, type_, index_) VALUES (?,?,?,?)',
          [title, q.title, q.type, i]
        );
      } else if (q.type == 'single_ans') {
        const choice = JSON.stringify(q.single_choice || []);
        await db.query(
          'INSERT INTO single_question(title, question, type_, choice, index_) VALUES (?,?,?,?,?)',
          [title, q.title, q.type, choice, i]
        );
      } else if (q.type == 'multi_ans') {
        const choice = JSON.stringify(q.multi_choice || []);
        await db.query(
          'INSERT INTO multi_question(title, question, type_, choice, index_) VALUES (?,?,?,?,?)',
          [title, q.title, q.type, choice, i]
        );
      }
    }

    res.json({ success: true, message: '問卷新增成功' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

//取得問卷
app.get('/questions_titles', async (req, res) => {
  try {
    const [rows] = await db.query('SELECT title, account_ FROM questions_title');
    res.json({ success: true, data: rows });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, message: err.message });
  }
});

// --------------------
// 查詢問卷 API
// --------------------
app.post('/search', async (req, res) => {
  const { title } = req.body;

  if (!title) {
    return res.status(400).json({ success: false, message: 'title 不可為空' });
  }

  try {
    const [rows] = await db.query(`
      SELECT title, question, type_, NULL AS choice, index_
      FROM text_question
      WHERE title = ?

      UNION ALL

      SELECT title, question, type_, choice, index_
      FROM single_question
      WHERE title = ?

      UNION ALL

      SELECT title, question, type_, choice, index_
      FROM multi_question
      WHERE title = ?

      ORDER BY index_
    `, [title, title, title]);

    // 轉成乾淨格式
    const formattedRows = rows.map(r => {
      let choices = r.choice;

      if (choices && typeof choices === 'string') {
        // 只有字串才 parse
        try {
          choices = JSON.parse(choices);
        } catch (e) {
          console.warn('JSON parse 錯誤，直接當 array', r.choice);
          choices = [];
        }
      } else if (!choices) {
        // text_question 沒有 choice
        choices = [];
      }

      return {
        title: r.title,
        question: r.question,
        type: r.type_,
        index: r.index_,
        choice: choices
      };
    });

    res.json({
      success: true,
      message: '查詢成功',
      data: formattedRows
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({
      success: false,
      message: '查詢失敗'
    });
  }
});

// --------------------
// 啟動 Server
// --------------------
app.listen(3000, () => {
  console.log('Server running at http://localhost:3000');
});
