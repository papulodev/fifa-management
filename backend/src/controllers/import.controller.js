const csv = require('csv-parser');
const fs = require('fs');
const Player = require('../models/Player');

const importPlayersFromCSV = async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const results = [];
    const errors = [];
    let processedCount = 0;

    fs.createReadStream(req.file.path)
      .pipe(csv())
      .on('data', (data) => results.push(data))
      .on('end', async () => {
        for (const row of results) {
          try {
            // Map CSV columns to database fields
            const playerData = {
              fifa_version: row.fifa_version || '2023',
              fifa_update: row.fifa_update || '0',
              player_face_url: row.player_face_url || '',
              long_name: row.long_name,
              player_positions: row.player_positions,
              club_name: row.club_name,
              nationality_name: row.nationality_name,
              overall: parseInt(row.overall),
              potential: parseInt(row.potential),
              value_eur: parseInt(row.value_eur) || null,
              wage_eur: parseInt(row.wage_eur) || null,
              age: parseInt(row.age),
              height_cm: parseInt(row.height_cm) || null,
              weight_kg: parseInt(row.weight_kg) || null,
              preferred_foot: row.preferred_foot,
              weak_foot: parseInt(row.weak_foot) || null,
              skill_moves: parseInt(row.skill_moves) || null,
              international_reputation: parseInt(row.international_reputation) || null,
              work_rate: row.work_rate,
              body_type: row.body_type,
              player_traits: row.player_traits,
              pace: parseInt(row.pace) || null,
              shooting: parseInt(row.shooting) || null,
              passing: parseInt(row.passing) || null,
              dribbling: parseInt(row.dribbling) || null,
              defending: parseInt(row.defending) || null,
              physic: parseInt(row.physic) || null,
            };

            // Add detailed stats if available
            if (row.attacking_crossing) playerData.attacking_crossing = parseInt(row.attacking_crossing);
            if (row.attacking_finishing) playerData.attacking_finishing = parseInt(row.attacking_finishing);
            if (row.attacking_heading_accuracy) playerData.attacking_heading_accuracy = parseInt(row.attacking_heading_accuracy);
            if (row.attacking_short_passing) playerData.attacking_short_passing = parseInt(row.attacking_short_passing);
            if (row.attacking_volleys) playerData.attacking_volleys = parseInt(row.attacking_volleys);
            if (row.skill_dribbling) playerData.skill_dribbling = parseInt(row.skill_dribbling);
            if (row.skill_curve) playerData.skill_curve = parseInt(row.skill_curve);
            if (row.skill_fk_accuracy) playerData.skill_fk_accuracy = parseInt(row.skill_fk_accuracy);
            if (row.skill_long_passing) playerData.skill_long_passing = parseInt(row.skill_long_passing);
            if (row.skill_ball_control) playerData.skill_ball_control = parseInt(row.skill_ball_control);
            if (row.movement_acceleration) playerData.movement_acceleration = parseInt(row.movement_acceleration);
            if (row.movement_sprint_speed) playerData.movement_sprint_speed = parseInt(row.movement_sprint_speed);
            if (row.movement_agility) playerData.movement_agility = parseInt(row.movement_agility);
            if (row.movement_reactions) playerData.movement_reactions = parseInt(row.movement_reactions);
            if (row.movement_balance) playerData.movement_balance = parseInt(row.movement_balance);
            if (row.power_shot_power) playerData.power_shot_power = parseInt(row.power_shot_power);
            if (row.power_jumping) playerData.power_jumping = parseInt(row.power_jumping);
            if (row.power_stamina) playerData.power_stamina = parseInt(row.power_stamina);
            if (row.power_strength) playerData.power_strength = parseInt(row.power_strength);
            if (row.power_long_shots) playerData.power_long_shots = parseInt(row.power_long_shots);
            if (row.mentality_aggression) playerData.mentality_aggression = parseInt(row.mentality_aggression);
            if (row.mentality_interceptions) playerData.mentality_interceptions = parseInt(row.mentality_interceptions);
            if (row.mentality_positioning) playerData.mentality_positioning = parseInt(row.mentality_positioning);
            if (row.mentality_vision) playerData.mentality_vision = parseInt(row.mentality_vision);
            if (row.mentality_penalties) playerData.mentality_penalties = parseInt(row.mentality_penalties);
            if (row.mentality_composure) playerData.mentality_composure = parseInt(row.mentality_composure);
            if (row.defending_marking) playerData.defending_marking = parseInt(row.defending_marking);
            if (row.defending_standing_tackle) playerData.defending_standing_tackle = parseInt(row.defending_standing_tackle);
            if (row.defending_sliding_tackle) playerData.defending_sliding_tackle = parseInt(row.defending_sliding_tackle);
            if (row.goalkeeping_diving) playerData.goalkeeping_diving = parseInt(row.goalkeeping_diving);
            if (row.goalkeeping_handling) playerData.goalkeeping_handling = parseInt(row.goalkeeping_handling);
            if (row.goalkeeping_kicking) playerData.goalkeeping_kicking = parseInt(row.goalkeeping_kicking);
            if (row.goalkeeping_positioning) playerData.goalkeeping_positioning = parseInt(row.goalkeeping_positioning);
            if (row.goalkeeping_reflexes) playerData.goalkeeping_reflexes = parseInt(row.goalkeeping_reflexes);
            if (row.goalkeeping_speed) playerData.goalkeeping_speed = parseInt(row.goalkeeping_speed);

            await Player.create(playerData);
            processedCount++;
          } catch (error) {
            errors.push({
              row: row.long_name || 'Unknown',
              error: error.message,
            });
          }
        }

        // Delete uploaded file
        fs.unlinkSync(req.file.path);

        res.json({
          message: 'Import completed',
          imported: processedCount,
          total: results.length,
          errors: errors.length > 0 ? errors.slice(0, 10) : [],
        });
      })
      .on('error', (error) => {
        fs.unlinkSync(req.file.path);
        res.status(500).json({ error: 'Failed to process CSV file' });
      });
  } catch (error) {
    console.error('Import error:', error);
    if (req.file) fs.unlinkSync(req.file.path);
    res.status(500).json({ error: 'Import failed' });
  }
};

module.exports = { importPlayersFromCSV };