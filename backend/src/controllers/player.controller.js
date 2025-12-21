const { Op } = require('sequelize');
const xlsx = require('@e965/xlsx');
const Player = require('../models/Player');

const getAllPlayers = async (req, res) => {
  try {
    const {
      page = 1,
      limit = 20,
      name,
      club,
      position,
      nationality,
      minOverall,
      maxOverall,
      fifaVersion,
      sortBy = 'overall',
      order = 'DESC',
    } = req.query;

    const offset = (page - 1) * limit;
    const where = {};

    if (name) {
      where.long_name = { [Op.like]: `%${name}%` };
    }
    if (club) {
      where.club_name = { [Op.like]: `%${club}%` };
    }
    if (position) {
      where.player_positions = { [Op.like]: `%${position}%` };
    }
    if (nationality) {
      where.nationality_name = { [Op.like]: `%${nationality}%` };
    }
    if (minOverall) {
      where.overall = { ...where.overall, [Op.gte]: parseInt(minOverall) };
    }
    if (maxOverall) {
      where.overall = { ...where.overall, [Op.lte]: parseInt(maxOverall) };
    }
    if (fifaVersion) {
      where.fifa_version = fifaVersion;
    }

    const { count, rows } = await Player.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: parseInt(offset),
      order: [[sortBy, order.toUpperCase()]],
    });

    res.json({
      data: rows,
      pagination: {
        total: count,
        page: parseInt(page),
        limit: parseInt(limit),
        totalPages: Math.ceil(count / limit),
      },
    });
  } catch (error) {
    console.error('Get players error:', error);
    res.status(500).json({ error: 'Failed to retrieve players' });
  }
};

const getPlayerById = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id);

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    res.json({ data: player });
  } catch (error) {
    console.error('Get player error:', error);
    res.status(500).json({ error: 'Failed to retrieve player' });
  }
};

const createPlayer = async (req, res) => {
  try {
    const player = await Player.create(req.body);
    res.status(201).json({
      message: 'Player created successfully',
      data: player,
    });
  } catch (error) {
    console.error('Create player error:', error);
    res.status(500).json({ error: 'Failed to create player' });
  }
};

const updatePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id);

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    await player.update(req.body);

    res.json({
      message: 'Player updated successfully',
      data: player,
    });
  } catch (error) {
    console.error('Update player error:', error);
    res.status(500).json({ error: 'Failed to update player' });
  }
};

const deletePlayer = async (req, res) => {
  try {
    const { id } = req.params;
    const player = await Player.findByPk(id);

    if (!player) {
      return res.status(404).json({ error: 'Player not found' });
    }

    await player.destroy();

    res.json({ message: 'Player deleted successfully' });
  } catch (error) {
    console.error('Delete player error:', error);
    res.status(500).json({ error: 'Failed to delete player' });
  }
};

const exportPlayersToCSV = async (req, res) => {
  try {
    const { name, club, position, nationality } = req.query;
    const where = {};

    if (name) where.short_name = { [Op.like]: `%${name}%` };
    if (club) where.club_name = { [Op.like]: `%${club}%` };
    if (position) where.player_positions = { [Op.like]: `%${position}%` };
    if (nationality) where.nationality_name = { [Op.like]: `%${nationality}%` };

    const players = await Player.findAll({ where });

    const worksheet = xlsx.utils.json_to_sheet(
      players.map(p => p.toJSON())
    );
    const workbook = xlsx.utils.book_new();
    xlsx.utils.book_append_sheet(workbook, worksheet, 'Players');

    const buffer = xlsx.write(workbook, {
      type: 'buffer',
      bookType: 'csv'
    });

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=players.csv');
    res.send(buffer);
  } catch (error) {
    console.error('Export error:', error);
    res.status(500).json({ error: 'Failed to export players' });
  }
};

module.exports = {
  getAllPlayers,
  getPlayerById,
  createPlayer,
  updatePlayer,
  deletePlayer,
  exportPlayersToCSV,
};