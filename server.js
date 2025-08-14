const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");

const app = express();
const port = process.env.PORT || 3000;

// پوشه ذخیره‌سازی فایل‌ها
const uploadFolder = path.join(__dirname, "uploads");
if (!fs.existsSync(uploadFolder)) {
  fs.mkdirSync(uploadFolder);
}

// تنظیمات multer برای ذخیره‌سازی فایل
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadFolder);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });

// مسیر آپلود
app.post("/upload", upload.single("file"), (req, res) => {
  res.json({
    message: "فایل با موفقیت آپلود شد ✅",
    file: req.file
  });
});

// تست سلامت سرور
app.get("/", (req, res) => {
  res.send("سرور ScoutMe روی Render فعال است 🚀");
});

app.listen(port, () => {
  console.log(`Server running on port ${port}`);
});
