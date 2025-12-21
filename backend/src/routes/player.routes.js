const express = require('express');
const { body, param, query } = require('express-validator');
const {
  getAllPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
  exportPlayersToCSV,
} = require('../controllers/player.controller');
const authMiddleware = require('../middlewares/auth.middleware');
const { validate } = require('../middlewares/validate.middleware');

const router = express.Router();

// All routes require authentication
router.use(authMiddleware);

/**
 * @swagger
 * /api/players:
 *   get:
 *     summary: Get all players with pagination and filters
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *       - in: query
 *         name: name
 *         schema:
 *           type: string
 *       - in: query
 *         name: club
 *         schema:
 *           type: string
 *       - in: query
 *         name: position
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: List of players
 */
router.get('/', getAllPlayers);

/**
 * @swagger
 * /api/players/export:
 *   get:
 *     summary: Export players to CSV
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: CSV file
 */
router.get('/export', exportPlayersToCSV);

/**
 * @swagger
 * /api/players/{id}:
 *   get:
 *     summary: Get player by ID
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Player details
 */
router.get(
  '/:id',
  [param('id').isInt().withMessage('Valid player ID is required'), validate],
  getPlayerById
);

/**
 * @swagger
 * /api/players:
 *   post:
 *     summary: Create a new player
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               short_name:
 *                 type: string
 *               sofifa_id:
 *                 type: integer
 *               fifa_version:
 *                 type: string
 *     responses:
 *       201:
 *         description: Player created
 */
router.post(
  '/',
  [
    body('long_name').trim().notEmpty().withMessage('Player name is required'),
    body('fifa_version').trim().notEmpty().withMessage('FIFA version is required'),
    body('fifa_update').trim().notEmpty().withMessage('FIFA update is required'),
    body('player_face_url').trim().notEmpty().withMessage('Player face URL is required'),
    body('player_positions').trim().notEmpty().withMessage('Player positions are required'),
    body('overall').isInt({ min: 0, max: 100 }).withMessage('Overall must be between 0 and 100'),
    body('potential').isInt({ min: 0, max: 100 }).withMessage('Potential must be between 0 and 100'),
    body('age').isInt({ min: 15, max: 50 }).withMessage('Age must be between 15 and 50'),
    validate,
  ],
  createPlayer
);

/**
 * @swagger
 * /api/players/{id}:
 *   put:
 *     summary: Update player
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Player updated
 */
router.put(
  '/:id',
  [
    param('id').isInt().withMessage('Valid player ID is required'),
    body('long_name').optional().trim().notEmpty(),
    body('overall').optional().isInt({ min: 0, max: 100 }),
    body('potential').optional().isInt({ min: 0, max: 100 }),
    validate,
  ],
  updatePlayer
);

/**
 * @swagger
 * /api/players/{id}:
 *   delete:
 *     summary: Delete player
 *     tags: [Players]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Player deleted
 */
router.delete(
  '/:id',
  [param('id').isInt().withMessage('Valid player ID is required'), validate],
  deletePlayer
);

module.exports = router;