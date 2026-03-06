const db = require("../config/database");

class Collecte {
  static async getAll() {
    try {
      const [rows] = await db.query("SELECT * FROM collectes");
      return rows;
    } catch (error) {
      throw error;
    }
  }

  static async getById(id) {
    try {
      const [rows] = await db.query("SELECT * FROM collectes WHERE id = ?", [
        id,
      ]);
      return rows[0];
    } catch (error) {
      throw error;
    }
  }

  static async create(collecte) {
    try {
      const [result] = await db.query(
        "INSERT INTO collectes (zone, statut, typeDechet, capacite) VALUES (?, ?, ?, ?)",
        [
          collecte.zone,
          collecte.statut,
          collecte.typeDechet,
          collecte.capacite,
        ],
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async update(id, collecte) {
    try {
      const [result] = await db.query(
        "UPDATE collectes SET zone = ?, statut = ?, typeDechet = ?, capacite = ? WHERE id = ?",
        [
          collecte.zone,
          collecte.statut,
          collecte.typeDechet,
          collecte.capacite,
          id,
        ],
      );
      return result;
    } catch (error) {
      throw error;
    }
  }

  static async delete(id) {
    try {
      const [result] = await db.query("DELETE FROM collectes WHERE id = ?", [
        id,
      ]);
      return result;
    } catch (error) {
      throw error;
    }
  }
}

module.exports = Collecte;
