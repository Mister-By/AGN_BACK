const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Vérifie que le dossier existe
const uploadDir = path.join(__dirname, "../public/photos/etudiants");
fs.mkdirSync(uploadDir, { recursive: true });

const storagePhotoEt = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, uploadDir);
  },
  filename: function (req, file, cb) {
    const ext = path.extname(file.originalname);
    const fn = `etudiant-${Date.now()}-${Math.round(Math.random() * 1E9)}${ext}`;
    req.photo = fn;
    cb(null, `${fn}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowed = ["image/jpeg", "image/png", "image/webp"];
  if (allowed.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error("Type de fichier non autorisé"), false);
  }
};

const uploadPhotoEt = multer({ storage: storagePhotoEt, fileFilter });

module.exports = { uploadPhotoEt };
