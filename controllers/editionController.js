const ExcelJS = require('exceljs');

// controllers/edition.controller.js
class EditionController {
  constructor(model) {
    this.model = model;
  }

  async getInscriptions(req, res) {
    try {
      const data = await this.model.getValidInscriptions();
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async getEvaluations(req, res) {
    try {
      const data = await this.model.getEvaluations();
      console.log(data);
      
      res.json(data);
    } catch (err) {
      res.status(500).json({ message: err.message });
    }
  }

  async exportNotes(req, res) {
    try {
      const { classe, matiere, data } = req.body;

      if (!Array.isArray(data)) {
        return res.status(400).json({ error: "Données invalides" });
      }

      const workbook = new ExcelJS.Workbook();
      const worksheet = workbook.addWorksheet("Notes");

      // ===== TITRE =====
      worksheet.addRow(["Classe :", classe]);
      worksheet.addRow(["Matière :", matiere]);
      worksheet.addRow([]);

      // ===== EN-TÊTES =====
      worksheet.addRow([
        "Matricule",
        "Nom",
        "Prénom",
        "Classe",
        "Matière",
        "Moyenne /20",
        "Mention",
      ]);

      worksheet.getRow(4).font = { bold: true };

      // ===== DONNÉES =====
      data.forEach(item => {
        worksheet.addRow([
          item.matricule,
          item.nom,
          item.prenom,
          item.libelleCl,
          item.libelleMat,
          item.moyenne,
          item.mention,
        ]);
      });

      // Auto width
      worksheet.columns.forEach(col => {
        col.width = 20;
      });

      const fileName = `notes_${classe}_${matiere}.xlsx`;

      res.setHeader(
        "Content-Type",
        "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
      );
      res.setHeader(
        "Content-Disposition",
        `attachment; filename="${fileName}"`
      );

      await workbook.xlsx.write(res);
      res.end();
    } catch (error) {
      console.error(error);
      res.status(500).json({
        error: "Erreur lors de la génération du fichier Excel",
      });
    }
  }

  async printInscriptions(req, res) {
  const { annee, type, data } = req.body;

  const workbook = new ExcelJS.Workbook();
  const sheet = workbook.addWorksheet("Inscriptions");

  sheet.addRow([`Année : ${annee}`]);
  sheet.addRow([`Type : ${type}`]);
  sheet.addRow([]);

  sheet.addRow([
    "Matricule",
    "Nom",
    "Prénom",
    "Classe",
    "Date",
    "Email",
    "Email parent",
  ]);

  data.forEach(e => {
    sheet.addRow([
      e.matricule,
      e.nom,
      e.prenom,
      e.classe,
      e.dateIns,
      e.email,
      e.emailparent,
    ]);
  });

  res.setHeader(
    "Content-Type",
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
  );
  res.setHeader(
    "Content-Disposition",
    "attachment; filename=inscriptions.xlsx"
  );

  await workbook.xlsx.write(res);
  res.end();
}
}

module.exports = {EditionController};
