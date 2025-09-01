const cloudinary = require("../config/cloudinary");

const uploadimage = async (filepath) => {
    try {
        const result = await cloudinary.uploader.upload(filepath);
        

        return {
            url: result.secure_url,
            publicId: result.public_id
        };
    } catch (err) {
     
        throw new Error("Cloudinary upload failed");
    }
};

module.exports = { uploadimage };
