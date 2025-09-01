const multer = require("multer");

// Define storage strategy
const storage = multer.diskStorage({
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        const suffix = Date.now() + "-" + Math.round(Math.random() * 1E9);
        cb(null, file.fieldname + "-" + suffix);
    }
});

// Filter to allow only images
const checkfile = (req, file, cb) => {
    if (file.mimetype.startsWith('image')) {
        cb(null, true);
    } else {
        cb(new Error('Not an image! Please upload an image.'));
    }
};

// Export the configured multer middleware
module.exports = multer({
    storage: storage,
    fileFilter: checkfile,
    limits: {
        fileSize: 5 * 1024 * 1024 // 5MB limit
    }
});
