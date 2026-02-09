const express = require("express");
const multer = require("multer");
require("dotenv").config();

const upload = multer({
  storage: multer.memoryStorage(),
});
const app = express();

app.use(express.urlencoded({extended: true}));
app.use(express.json());

app.get("/", (req, res) => {
  res.json({msg: "HELLO"});
});

const uploadToCloudinary = require("./cloudinary");
app.post("/upload", upload.single("file"), async (req, res, next) => {
  if (!req.file) {
    return res.status(400).json({error: "No file uploaded"});
  }
  try {
    const result = await uploadToCloudinary(req.file);
    res.json(result);
  } catch (err) {
    res.status(500).json({msg: err});
  }
});
app.listen(3000, () => {
  console.log("listening at port 3000");
});
