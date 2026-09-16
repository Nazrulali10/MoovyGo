const cloudinary = require("cloudinary").v2;

const connectCloudinary = async () => {
  try {
    console.log("cldnry is running")
    cloudinary.config({
      cloud_name: process.env.CLOUDINARY_NAME,
      api_key: process.env.CLOUDINARY_API_KEY,
      api_secret: process.env.CLOUDINARY_SECRET_KEY,
    });
    console.log("CLOUDINARY CONNECTED");
  } catch (error) {
    console.log(error.message);
  }
};
module.exports = connectCloudinary;
