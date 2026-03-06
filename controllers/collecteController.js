const Collecte = require("../models/collecte");

const collecteController = {
  async getAllCollectes(req, res) {
    try {
      const collectes = await Collecte.getAll();
      res.json(collectes);
    } catch (error) {
      console.error("Erreur getAllCollectes:", error);
      res.status(500).json({
        message: "Erreur lors de la récupération des collectes",
        error: error.message,
      });
    }
  },

  async getCollecte(req, res) {
    try {
      const collecte = await Collecte.getById(req.params.id);
      if (!collecte) {
        return res.status(404).json({ message: "Collecte non trouvée" });
      }
      res.json(collecte);
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  async createCollecte(req, res) {
    try {
      // Validation des données
      const { zone, statut, typeDechet, capacite } = req.body;
      if (!zone || !statut || !typeDechet || !capacite) {
        return res.status(400).json({
          message: "Tous les champs sont obligatoires",
        });
      }

      const result = await Collecte.create(req.body);
      res.status(201).json({
        message: "Collecte créée avec succès",
        data: { id: result.insertId, ...req.body },
      });
    } catch (error) {
      console.error("Erreur createCollecte:", error);
      res.status(500).json({
        message: "Erreur lors de la création de la collecte",
        error: error.message,
      });
    }
  },

  async updateCollecte(req, res) {
    try {
      const result = await Collecte.update(req.params.id, req.body);
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Collecte non trouvée" });
      }
      res.json({ id: req.params.id, ...req.body });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },

  async deleteCollecte(req, res) {
    try {
      const result = await Collecte.delete(req.params.id);
      if (result.affectedRows === 0) {
        return res.status(404).json({ message: "Collecte non trouvée" });
      }
      res.json({ message: "Collecte supprimée avec succès" });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  },
};

module.exports = collecteController;
