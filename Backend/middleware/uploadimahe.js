const multer = require("multer");

const StorageImage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "images");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const UploadImage = multer({ storage: StorageImage });

module.exports = UploadImage;
