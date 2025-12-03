const express = require('express');
const cors = require('cors'); // Gói này giúp FE gọi được API mà không bị chặn
const app = express();
const PORT = 5000;

// 1. Cấu hình CORS: Cho phép mọi nguồn (FE) truy cập
app.use(cors()); 

// 2. API trả về dữ liệu (Endpoint)
// Khi FE gọi vào đường dẫn: http://localhost:5000/api/products
app.get('/api/products', (req, res) => {
    
    // Giả lập dữ liệu (Thực tế bạn sẽ lấy từ Database ở đây)
    const data = [
        { id: 1, name: 'iPhone 15', price: 25000000 },
        { id: 2, name: 'Samsung S24', price: 23000000 },
        { id: 3, name: 'Xiaomi 14', price: 15000000 }
    ];

    // Trả về dữ liệu dạng JSON
    res.json(data);
});

// Khởi chạy server
app.listen(PORT, () => {
    console.log(`Backend đang chạy tại: http://localhost:${PORT}`);
});


