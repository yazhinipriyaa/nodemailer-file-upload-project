const express = require("express");
const multer = require("multer");

const router = express.Router();
const { sendEmail } = require("../controllers/mailController");

const upload = multer({
  dest: "uploads/"
});

router.post("/send", upload.single("file"), sendEmail);

module.exports = router;