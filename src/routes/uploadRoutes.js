const fs = require("fs");
const pdfParse = require("pdf-parse");
const express = require("express");
const router = express.Router();
const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, "uploads/"),
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname),
});

const upload = multer({ storage });

router.post("/upload", upload.single("pdf"), async (req, res) => {
  try {

    const filePath = req.file.path;

    const dataBuffer = fs.readFileSync(filePath);

    const data = await pdfParse(dataBuffer);

    res.json({
      message: "PDF text extracted",
      text: data.text
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({
      message: "Error processing PDF",
      error: error.message
    });
  }
});

module.exports = router;