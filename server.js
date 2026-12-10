const express = require('express');
const sqlite3 = require('sqlite3').verbose();

const app = express();
const PORT = 3000;

app.use(express.static('public'));
app.use(express.json());

// Подключаем базу данных
const db = new sqlite3.Database('./blog.db', (err) => {
    if (err) {
        console.error('Ошибка подключения к базе данных:', err.message);
    } else {
        console.log('Успешное подключение к базе данных SQLite (blog.db).');
    }
});
// Создаём таблицу, если её ещё нет
db.serialize(() => {

    db.run(`CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        title TEXT NOT NULL,
        date TEXT NOT NULL,
        isoDate TEXT NOT NULL,
        text TEXT NOT NULL,
        tags TEXT DEFAULT '#физика',
        likes INTEGER DEFAULT 0
    )`);

    // Проверяем, пустая ли таблица
    db.get('SELECT COUNT(*) AS count FROM posts', (err, row) => {

        if (err) {
            console.error('Ошибка проверки таблицы:', err.message);
            return;
        }

        if (row.count === 0) {

            const insert = `
                INSERT INTO posts (title, date, isoDate, text, tags)
                VALUES (?, ?, ?, ?, ?)
            `;

            db.run(insert, [
                'Второй закон Ньютона',
                '11 декабря 2026',
                '2026-12-11',
                'Сила, действующая на тело, равна произведению массы тела на его ускорение: F = ma.',
                '#механика #динамика #ЕГЭ'
            ]);

            db.run(insert, [
                'Закон сохранения энергии',
                '10 декабря 2026',
                '2026-12-10',
                'Полная механическая энергия замкнутой системы сохраняется, если действуют только консервативные силы.',
                '#энергия #механика #ЕГЭ'
            ]);

            console.log('Стартовые статьи добавлены в базу данных.');
        }
    });
});
// GET: получить все статьи из базы данных
app.get('/api/posts', (req, res) => {

    const sql = 'SELECT * FROM posts ORDER BY id DESC';

    db.all(sql, [], (err, rows) => {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.json(rows);
    });
});

// POST: добавить статью в базу данных
app.post('/api/posts', (req, res) => {

    const { title, date, isoDate, text, tags } = req.body;

    // Проверяем обязательные поля
    if (!title || !text) {
        return res.status(400).json({
            error: 'Заголовок и текст статьи обязательны!'
        });
    }

    const today = new Date();

    const formattedDate = today.toLocaleDateString('ru-RU', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    });

    const todayIso = today.toISOString().split('T')[0];

    const articleDate = date || formattedDate;
    const articleIsoDate = isoDate || todayIso;
    const articleTags = tags || '#физика';

    const sql = `
        INSERT INTO posts (title, date, isoDate, text, tags)
        VALUES (?, ?, ?, ?, ?)
    `;

    const params = [
        title,
        articleDate,
        articleIsoDate,
        text,
        articleTags
    ];

    db.run(sql, params, function(err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        res.status(201).json({
            id: this.lastID,
            title,
            date: articleDate,
            isoDate: articleIsoDate,
            text,
            tags: articleTags,
            likes: 0
        });
    });
});
// PATCH: увеличить количество лайков
app.patch('/api/posts/:id/like', (req, res) => {

    const postId = req.params.id;

    const sql = 'UPDATE posts SET likes = likes + 1 WHERE id = ?';

    db.run(sql, [postId], function(err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                error: 'Статья не найдена!'
            });
        }

        res.json({
            message: 'Лайк засчитан',
            changes: this.changes
        });
    });
});

// DELETE: удалить статью из базы данных
app.delete('/api/posts/:id', (req, res) => {

    const id = req.params.id;

    const sql = 'DELETE FROM posts WHERE id = ?';

    db.run(sql, [id], function(err) {

        if (err) {
            return res.status(500).json({ error: err.message });
        }

        if (this.changes === 0) {
            return res.status(404).json({
                error: 'Статья не найдена!'
            });
        }

        res.status(200).json({
            message: 'Статья успешно удалена!'
        });
    });
});
// Запускаем сервер
app.listen(PORT, () => {
    console.log(`Сервер и API запущены: http://localhost:${PORT}`);
});