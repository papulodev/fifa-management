
const { sequelize } = require('../config/database');
const User = require('./User');
const Player = require('./Player');

// Initialize all models
const models = {
  User,
  Player,
  sequelize
};

// Setup associations if needed
// User.hasMany(Player);
// Player.belongsTo(User);

module.exports = models;