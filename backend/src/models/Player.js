const { DataTypes, Model } = require('sequelize');
const { sequelize } = require('../config/database');

class Player extends Model { }

Player.init({
  id: {
    type: DataTypes.INTEGER,
    primaryKey: true,
    autoIncrement: true,
  },
  fifa_version: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  fifa_update: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  player_face_url: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  long_name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  player_positions: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },
  club_name: {
    type: DataTypes.STRING(255),
  },
  nationality_name: {
    type: DataTypes.STRING(255),
  },
  overall: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 0, max: 100 },
  },
  potential: {
    type: DataTypes.INTEGER,
    allowNull: false,
    validate: { min: 0, max: 100 },
  },
  value_eur: {
    type: DataTypes.INTEGER,
  },
  wage_eur: {
    type: DataTypes.INTEGER,
  },
  age: {
    type: DataTypes.INTEGER,
    allowNull: false,
  },
  height_cm: {
    type: DataTypes.INTEGER,
  },
  weight_kg: {
    type: DataTypes.INTEGER,
  },
  preferred_foot: {
    type: DataTypes.STRING(255),
  },
  weak_foot: {
    type: DataTypes.INTEGER,
    validate: { min: 1, max: 5 },
  },
  skill_moves: {
    type: DataTypes.INTEGER,
    validate: { min: 1, max: 5 },
  },
  international_reputation: {
    type: DataTypes.INTEGER,
    validate: { min: 1, max: 5 },
  },
  work_rate: {
    type: DataTypes.STRING(255),
  },
  body_type: {
    type: DataTypes.STRING(255),
  },
  player_traits: {
    type: DataTypes.STRING(255),
  },
  pace: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  shooting: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  passing: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  dribbling: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  defending: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  physic: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  attacking_crossing: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  attacking_finishing: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  attacking_heading_accuracy: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  attacking_short_passing: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  attacking_volleys: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  skill_dribbling: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  skill_curve: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  skill_fk_accuracy: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  skill_long_passing: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  skill_ball_control: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  movement_acceleration: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  movement_sprint_speed: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  movement_agility: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  movement_reactions: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  movement_balance: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  power_shot_power: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  power_jumping: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  power_stamina: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  power_strength: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  power_long_shots: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  mentality_aggression: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  mentality_interceptions: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  mentality_positioning: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  mentality_vision: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  mentality_penalties: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  mentality_composure: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  defending_marking: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  defending_standing_tackle: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  defending_sliding_tackle: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  goalkeeping_diving: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  goalkeeping_handling: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  goalkeeping_kicking: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  goalkeeping_positioning: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  goalkeeping_reflexes: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
  goalkeeping_speed: {
    type: DataTypes.INTEGER,
    validate: { min: 0, max: 100 },
  },
}, {
  sequelize,
  modelName: 'Player',
  tableName: 'players',
  timestamps: false,
  indexes: [
    { fields: ['long_name'] },
    { fields: ['club_name'] },
    { fields: ['player_positions'] },
    { fields: ['fifa_version'] },
    { fields: ['overall'] },
  ],
});

module.exports = Player;