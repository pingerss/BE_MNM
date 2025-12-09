const express = require('express');
const cors = require('cors');
const mysql = require('mysql2'); // Thư viện kết nối MySQL
const app = express();
const PORT = 5000;

// 1. Cấu hình Middleware
app.use(cors()); 
app.use(express.json()); // QUAN TRỌNG: Giúp server đọc được dữ liệu JSON gửi lên từ FE (khi thêm sách)

require('dotenv').config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT || 4000, // TiDB dùng port 4000
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    // --- QUAN TRỌNG: BẮT BUỘC VỚI TIDB ---
    ssl: {
        minVersion: 'TLSv1.2',
        rejectUnauthorized: true
    }
    // --------------------------------------
});

// Kiểm tra kết nối thử (Optional)
db.getConnection((err, conn) => {
    if (err) {
        console.error('❌ Lỗi kết nối Database:', err.message);
    } else {
        console.log('✅ Đã kết nối thành công với MySQL!');
        conn.release();
    }
});

// ================= CÁC API =================

// API 1: Lấy danh sách tất cả sách (GET)
// Endpoint: http://localhost:5000/api/books
app.get('/api/books', (req, res) => {
    const query = 'SELECT * FROM books';
    
    db.query(query, (err, results) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        // Trả về danh sách sách lấy từ DB
        res.json(results);
    });
});

// API 2: Thêm một cuốn sách mới (POST)
// Endpoint: http://localhost:5000/api/books
// Dữ liệu nhận từ FE: { "title": "...", "author": "...", "price": ..., "published_year": ... }
app.post('/api/books', (req, res) => {
    const { title, author, price, published_year } = req.body;

    // Kiểm tra dữ liệu đầu vào đơn giản
    if (!title || !price) {
        return res.status(400).json({ message: 'Vui lòng nhập Tên sách và Giá tiền!' });
    }

    const query = 'INSERT INTO books (title, author, price, published_year) VALUES (?, ?, ?, ?)';
    
    db.query(query, [title, author, price, published_year], (err, result) => {
        if (err) {
            return res.status(500).json({ error: err.message });
        }
        // Trả về thông báo thành công và ID của sách mới tạo
        res.json({ 
            message: 'Thêm sách thành công!', 
            bookId: result.insertId,
            data: req.body 
        });
    });
});

// ===========================================

// Khởi chạy server
app.listen(PORT, () => {
    console.log(`🚀 Backend đang chạy tại: http://localhost:${PORT}`);
});