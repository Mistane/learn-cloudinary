const cloudinary = require("cloudinary").v2;
const streamifier = require("streamifier");

const uploadToCloudinary = (file) => {
  return new Promise((resolve, reject) => {
    let stream = cloudinary.uploader.upload_stream((error, result) => {
      if (result) {
        console.log("chay lan 2");
        console.log(stream);
        resolve(result);
      } else {
        reject(error);
      }
    });
    console.log(stream);
    streamifier
      .createReadStream(file.buffer)
      .pipe(stream)
      .on("data", () => {
        console.log("Dang truyen");
      })
      .on("finish", () => {
        console.log("xong");
      });
    console.log("chay lan 1");
  });
};

module.exports = uploadToCloudinary;
