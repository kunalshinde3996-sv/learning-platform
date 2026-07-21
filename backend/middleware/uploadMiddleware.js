const multer = require('multer');
const path = require('path');
const fs = require('fs');

const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    let folder = 'uploads/';
    if (file.mimetype.startsWith('video/')) {
      folder += 'videos/';
    } else if (file.mimetype === 'application/pdf') {
      folder += 'pdfs/';
    } else {
      folder += 'others/';
    }
    const fullPath = path.join(__dirname, '..', folder);
    if (!fs.existsSync(fullPath)) {
      fs.mkdirSync(fullPath, { recursive: true });
    }
    cb(null, fullPath);
  },
  filename: function (req, file, cb) {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    cb(null, uniqueSuffix + path.extname(file.originalname));
  },
});

const uploadMiddleware = multer({
  storage,
  limits: { fileSize: 150 * 1024 * 1024 },
});

module.exports = uploadMiddleware;