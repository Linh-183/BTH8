const express = require("express");
const multer = require("multer");
const path = require("path");
const app = express();

// 1. Cấu hình nơi lưu trữ và quy tắc đặt tên file [cite: 481-484]
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "uploads"); // Lưu vào thư mục uploads
    },
    filename: (req, file, cb) => {
        // Đặt tên file bằng: Thời gian hiện tại - tên gốc của file
        cb(null, Date.now() + "-" + file.originalname);
    }
});

// 2. Cấu hình Multer để upload NHIỀU file (tối đa 17 file) [cite: 516-517]
// "many-files" phải trùng với thuộc tính name trong file HTML
const uploadManyFiles = multer({ storage: storage }).array("many-files", 17);

// 3. Route GET: Trả về giao diện master.html [cite: 486]
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "views/master.html"));
});

// 4. Route POST: Xử lý lưu file [cite: 495-500, 518-519]
app.post("/upload", (req, res) => {
    uploadManyFiles(req, res, (err) => {
        if (err) {
            // Lỗi nếu upload quá 17 file hoặc lỗi khác
            return res.send("Lỗi upload: " + err.message);
        }
        // Thông báo kết quả theo yêu cầu [cite: 521]
        res.send("Upload nhiều file thành công.");
    });
});

// 5. Khởi chạy server tại cổng 8017 [cite: 501-502]
app.listen(8017, () => {
    console.log("Server chạy tại http://localhost:8017");
});