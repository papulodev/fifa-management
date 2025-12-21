const express = require('express');
const multer = require('multer');
const { importPlayersFromCSV } = require('../controllers/import.controller');
const authMiddleware = require('../middlewares/auth.middleware');

const router = express.Router();

// Configure multer for file uploads
const upload = multer({
  dest: 'uploads/',
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'text/csv' || file.originalname.endsWith('.csv')) {
      cb(null, true);
    } else {
      cb(new Error('Only CSV files are allowed'));
    }
  },
  limits: {
    fileSize: 50 * 1024 * 1024, // 50MB
  },
});

/**
 * @swagger
 * /api/import/csv:
 *   post:
 *     summary: Import players from CSV file
 *     tags: [Import]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         multipart/form-data:
 *           schema:
 *             type: object
 *             properties:
 *               file:
 *                 type: string
 *                 format: binary
 *     responses:
 *       200:
 *         description: Import completed
 */
router.post('/csv', authMiddleware, upload.single('file'), importPlayersFromCSV);

module.exports = router;