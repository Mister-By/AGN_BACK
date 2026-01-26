class NoteController {
  constructor(noteModel) {
    this.noteModel = noteModel;
  }

  // ===============================
  // GET ALL
  // ===============================
  async getAll(req, res) {
    try {
      const data = await this.noteModel.getAll();
      res.status(200).json(data);
      console.log(data);
      
      return;
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur récupération notes" });
    }
  }

  // ===============================
  // ADD OR UPDATE
  // ===============================
  async addOrUpdate(req, res) {
    try {
      const { codeMat, numIns, codeper, note, libNote } = req.body;

      if (!codeMat || !numIns || !codeper || note === undefined || !libNote) {
        return res.status(400).json({ message: "Champs manquants" });
      }

      // professeur connecté
      const matriculeEns = req.user.matriculeEns;

      await this.noteModel.addOrUpdate({
        matriculeEns,
        codeMat,
        numIns,
        codeper,
        note,
        libNote,
      });

      // renvoyer la structure complète (comme frontend attend)
      const data = await this.noteModel.getAll();
      res.status(200).json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur enregistrement note" });
    }
  }

  // ===============================
  // DELETE
  // ===============================
  async deleteOne(req, res) {
    try {
      const { codeMat, numIns, codeper } = req.body;
      const matriculeEns = req.user.matriculeEns;

      await this.noteModel.deleteOne({
        matriculeEns,
        codeMat,
        numIns,
        codeper,
      });

      const data = await this.noteModel.getAll();
      res.status(200).json(data);
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Erreur suppression note" });
    }
  }
}

module.exports = { NoteController };
