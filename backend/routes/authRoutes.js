const express = require('express');
const { registerUser, loginUser, getUserProfile } = require('../controllers/authController');
const { protect } = require('../middlewares/authMiddleware');
const upload = require('../middlewares/uploadMiddleware'); 
const router = express.Router();

// auth routes yaha se
router.post("/register", registerUser);
router.post("/login", loginUser);
router.get("/profile",protect, getUserProfile);
// yaha pr agar aap protect lagate ho to fir vo aap ke profile pic ko upload nhi hone dega 
// Upload image route
router.post("/upload-image", upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    // Fixed: Removed duplicate host and fixed the URL
    const imageUrl = `${req.protocol}://${req.get('host')}/uploads/${req.file.filename}`;
    res.status(200).json({ 
      message: 'Image uploaded successfully',
      imageUrl: imageUrl 
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;